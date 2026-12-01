. /data/adb/agh/settings.conf
. /data/adb/agh/scripts/base.sh

iptables_w="iptables -w 64"
ip6tables_w="ip6tables -w 64"

# 热点共享 dnsmasq 的固定 UID（AID_DNS_TETHER）
TETHER_UID=1052

# 升级时旧 settings.conf 不会自动补键
ignore_uid_list="${ignore_uid_list:-}"
bypass_tether_dns="${bypass_tether_dns:-false}"

# 输出需要绕过的 UID 列表；$1 为 true 时表示当前是 IPv6 链，
# 此时按 bypass_tether_dns 决定是否放行热点 dnsmasq
bypass_uid_list() {
  if [ -n "${ignore_uid_list:-}" ]; then
    printf '%s\n' "$ignore_uid_list"
  fi
  if [ "${1:-false}" = true ] && [ "$bypass_tether_dns" = true ]; then
    printf '%s\n' "$TETHER_UID"
  fi
}

# 按 UID 放行 DNS（幂等）：必须插在 REDIRECT / REJECT 之前才会命中
add_uid_bypass() {
  local iptables_cmd=$1
  local table=$2
  local chain_name=$3
  local position=$4
  local include_tether=${5:-false}
  local uid

  # 配置来自 root 可编辑的文件，这里禁用通配符展开，避免把 * 当成文件名
  set -f
  for uid in $(bypass_uid_list "$include_tether"); do
    case "$uid" in
      "" | *[!A-Za-z0-9_-]* | [!A-Za-z0-9_]*)
        log "Warning: invalid uid '$uid' in ignore_uid_list" "警告：ignore_uid_list 中的 '$uid' 不是合法的 UID 或用户名"
        continue
        ;;
    esac

    if $iptables_cmd -t "$table" -C "$chain_name" -m owner --uid-owner "$uid" -j RETURN >/dev/null 2>&1; then
      continue
    fi

    if ! $iptables_cmd -t "$table" -I "$chain_name" "$position" -m owner --uid-owner "$uid" -j RETURN >/dev/null 2>&1; then
      log "Warning: failed to add DNS bypass for uid $uid in $chain_name" "警告：无法在 $chain_name 中为 UID $uid 添加 DNS 放行规则"
    fi
  done
  set +f
}

# 放行 AdGuardHome 自身，避免它自己的上游查询被 IPv6 阻断规则拒绝
add_adg_bypass() {
  local iptables_cmd=$1
  local table=$2
  local chain_name=$3
  local position=$4

  if $iptables_cmd -t "$table" -C "$chain_name" -m owner --uid-owner "$adg_user" --gid-owner "$adg_group" -j RETURN >/dev/null 2>&1; then
    return 0
  fi

  $iptables_cmd -t "$table" -I "$chain_name" "$position" -m owner --uid-owner "$adg_user" --gid-owner "$adg_group" -j RETURN >/dev/null 2>&1
}

check_ipv6_nat_support() {
  if ! $ip6tables_w -t nat -L >/dev/null 2>&1; then
    # IPv6 NAT is not supported, we cannot use REDIRECT target
    return 1
  fi

  local redirect_ok=false
  if $ip6tables_w -t nat -A PREROUTING -p tcp --dport 65534 -j REDIRECT --to-port 65534 >/dev/null 2>&1; then
    redirect_ok=true
    $ip6tables_w -t nat -D PREROUTING -p tcp --dport 65534 -j REDIRECT --to-port 65534 >/dev/null 2>&1
  fi

  if $redirect_ok; then
    # IPv6 NAT is supported, we can use REDIRECT target
    return 0
  else
    # IPv6 NAT is not supported, we cannot use REDIRECT target
    return 1
  fi
}

enable_iptables_chain() {
  local iptables_cmd=$1
  local chain_name=$2
  local include_tether=${3:-false}

  if $iptables_cmd -t nat -L $chain_name >/dev/null 2>&1; then
    log "$chain_name chain already exists" "$chain_name 链已经存在"
    if ! $iptables_cmd -t nat -C OUTPUT -j $chain_name >/dev/null 2>&1; then
      $iptables_cmd -t nat -I OUTPUT -j $chain_name
    fi
    # 链可能是上次异常退出遗留的，补齐新增的放行规则
    add_uid_bypass "$iptables_cmd" nat "$chain_name" 1 "$include_tether"
    return 0
  fi

  log "Creating $chain_name chain and adding rules" "创建 $chain_name 链并添加规则"
  $iptables_cmd -t nat -N $chain_name || return 1
  $iptables_cmd -t nat -A $chain_name -m owner --uid-owner $adg_user --gid-owner $adg_group -j RETURN || return 1
  add_uid_bypass "$iptables_cmd" nat "$chain_name" 1 "$include_tether"

  for subnet in $ignore_dest_list; do
    if ! $iptables_cmd -t nat -A $chain_name -d $subnet -j RETURN >/dev/null 2>&1; then
      log "Warning: Failed to add bypass for $subnet (DNS resolution likely failed)" "警告：无法为 $subnet 添加绕过规则（可能由于 DNS 解析失败）"
    fi
  done

  for subnet in $ignore_src_list; do
    if ! $iptables_cmd -t nat -A $chain_name -s $subnet -j RETURN >/dev/null 2>&1; then
      log "Warning: Failed to add bypass for source $subnet" "警告：无法为源 $subnet 添加绕过规则"
    fi
  done

  $iptables_cmd -t nat -A $chain_name -p udp --dport 53 -j REDIRECT --to-ports $redir_port || return 1
  $iptables_cmd -t nat -A $chain_name -p tcp --dport 53 -j REDIRECT --to-ports $redir_port || return 1
  $iptables_cmd -t nat -I OUTPUT -j $chain_name || return 1

  log "Applied iptables rules successfully" "成功应用 iptables 规则"
}

disable_iptables_chain() {
  local iptables_cmd=$1
  local chain_name=$2

  log "Deleting $chain_name chain and rules" "删除 $chain_name 链及规则"
  $iptables_cmd -t nat -D OUTPUT -j $chain_name >/dev/null 2>&1
  $iptables_cmd -t nat -F $chain_name >/dev/null 2>&1
  $iptables_cmd -t nat -X $chain_name >/dev/null 2>&1
  return 0
}

add_block_ipv6_dns() {
  if $ip6tables_w -t filter -L ADGUARD_BLOCK_DNS >/dev/null 2>&1; then
    log "ADGUARD_BLOCK_DNS chain already exists" "ADGUARD_BLOCK_DNS 链已经存在"
    if ! $ip6tables_w -t filter -C OUTPUT -j ADGUARD_BLOCK_DNS >/dev/null 2>&1; then
      $ip6tables_w -t filter -I OUTPUT -j ADGUARD_BLOCK_DNS
    fi
    add_adg_bypass "$ip6tables_w" filter ADGUARD_BLOCK_DNS 1 || return 1
    add_uid_bypass "$ip6tables_w" filter ADGUARD_BLOCK_DNS 1 true
    return 0
  fi

  log "Creating ADGUARD_BLOCK_DNS chain and adding rules" "创建 ADGUARD_BLOCK_DNS 链并添加规则"
  $ip6tables_w -t filter -N ADGUARD_BLOCK_DNS || return 1
  add_adg_bypass "$ip6tables_w" filter ADGUARD_BLOCK_DNS 1 || return 1
  add_uid_bypass "$ip6tables_w" filter ADGUARD_BLOCK_DNS 1 true

  # Reject rather than drop. A silently dropped query leaves the client waiting
  # out its full timeout before retrying over IPv4, which surfaces as random
  # "connected, no internet" stalls on IPv6-native carriers (issue #71). An
  # explicit refusal makes the resolver fall back to IPv4 straight away.
  if ! $ip6tables_w -t filter -A ADGUARD_BLOCK_DNS -p udp --dport 53 -j REJECT --reject-with icmp6-port-unreachable 2>/dev/null; then
    log "REJECT unavailable, falling back to DROP for udp" "REJECT 不可用，udp 回退到 DROP"
    $ip6tables_w -t filter -A ADGUARD_BLOCK_DNS -p udp --dport 53 -j DROP || return 1
  fi
  if ! $ip6tables_w -t filter -A ADGUARD_BLOCK_DNS -p tcp --dport 53 -j REJECT --reject-with tcp-reset 2>/dev/null; then
    log "REJECT unavailable, falling back to DROP for tcp" "REJECT 不可用，tcp 回退到 DROP"
    $ip6tables_w -t filter -A ADGUARD_BLOCK_DNS -p tcp --dport 53 -j DROP || return 1
  fi

  $ip6tables_w -t filter -I OUTPUT -j ADGUARD_BLOCK_DNS || return 1

  log "Applied ipv6 iptables rules successfully" "成功应用 ipv6 iptables 规则"
}

del_block_ipv6_dns() {
  log "Deleting ADGUARD_BLOCK_DNS chain and rules" "删除 ADGUARD_BLOCK_DNS 链及规则"
  $ip6tables_w -t filter -D OUTPUT -j ADGUARD_BLOCK_DNS >/dev/null 2>&1
  $ip6tables_w -t filter -F ADGUARD_BLOCK_DNS >/dev/null 2>&1
  $ip6tables_w -t filter -X ADGUARD_BLOCK_DNS >/dev/null 2>&1
  return 0
}

enable_ipv6_iptables() {
  if ! check_ipv6_nat_support; then
    log "IPv6 NAT is not supported, skipping IPv6 DNS hijack" "IPv6 NAT 不支持，跳过 IPv6 DNS 劫持"
    return 0
  fi

  enable_iptables_chain "$ip6tables_w" "ADGUARD_REDIRECT_DNS6" true
}

disable_ipv6_iptables() {
  if ! check_ipv6_nat_support; then
    log "IPv6 NAT is not supported, skipping IPv6 DNS hijack cleanup" "IPv6 NAT 不支持，跳过 IPv6 DNS 劫持清理"
    return 0
  fi

  disable_iptables_chain "$ip6tables_w" "ADGUARD_REDIRECT_DNS6"
}

case "$1" in
enable)
  log "Enabling iptables and ipv6 DNS blocking if configured" "启用 iptables 和 ipv6 DNS 阻断（如果已配置）"
  enable_iptables_chain "$iptables_w" "ADGUARD_REDIRECT_DNS" || exit 1

  if [ "$block_ipv6_dns" = true ]; then
    log "IPv6 DNS mode: block (REJECT IPv6 DNS traffic)" "IPv6 DNS 模式: block (拒绝 IPv6 DNS 流量)"
    add_block_ipv6_dns || exit 1
  else
    log "IPv6 DNS mode: hijack (NAT REDIRECT to AdGuard Home)" "IPv6 DNS 模式: hijack (劫持 IPv6 到 AdGuard Home)"
    enable_ipv6_iptables || exit 1
  fi
  ;;
disable)
  log "Disabling iptables and ipv6 DNS blocking" "禁用 iptables 和 ipv6 DNS 阻断"
  disable_iptables_chain "$iptables_w" "ADGUARD_REDIRECT_DNS" || exit 1

  del_block_ipv6_dns || exit 1
  disable_ipv6_iptables || exit 1
  ;;
*)
  echo "Usage: $0 {enable|disable}"
  exit 1
  ;;
esac