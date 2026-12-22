SKIPUNZIP=1

# most of the users are Chinese, so set default language to Chinese
language="zh"

# try to get the system language
locale=$(getprop persist.sys.locale || getprop ro.product.locale || getprop persist.sys.language)

# if the system language is English, set language to English
if echo "$locale" | grep -qi "en"; then
  language="en"
fi

function info() {
  [ "$language" = "en" ] && ui_print "$1" || ui_print "$2"
}

function error() {
  [ "$language" = "en" ] && abort "$1" || abort "$2"
}

info "- 🚀 Installing AdGuardHome for $ARCH" "- 🚀 开始安装 AdGuardHome for $ARCH"

AGH_DIR="/data/adb/agh"
BIN_DIR="$AGH_DIR/bin"
SCRIPT_DIR="$AGH_DIR/scripts"

# Reject an architecture-mismatched zip before touching the installed files.
check_arch() {
  local packed want
  packed="$(unzip -p "$ZIPFILE" "arch" 2>/dev/null | tr -d '\r\n')"
  [ -n "$packed" ] || return 0

  case "$ARCH" in
    arm64|aarch64) want=arm64 ;;
    arm|armv7)     want=armv7 ;;
    *)             return 0 ;;
  esac

  if [ "$packed" != "$want" ]; then
    error "- ❌ Wrong architecture: this zip is $packed, device is $want. Install the $want package." \
          "- ❌ 架构不匹配：压缩包是 $packed，设备是 $want。请安装 $want 包。"
  fi
}

check_arch

info "- 📦 Extracting module basic files..." "- 📦 解压模块基本文件..."
unzip -o "$ZIPFILE" "action.sh" -d "$MODPATH" >/dev/null 2>&1 
unzip -o "$ZIPFILE" "module.prop" -d "$MODPATH" >/dev/null 2>&1
unzip -o "$ZIPFILE" "service.sh" -d "$MODPATH" >/dev/null 2>&1
unzip -o "$ZIPFILE" "uninstall.sh" -d "$MODPATH" >/dev/null 2>&1
unzip -o "$ZIPFILE" "webroot/*" -d "$MODPATH" >/dev/null 2>&1

migrate_adg_group() {
  local cfg="$AGH_DIR/settings.conf" tmp="$AGH_DIR/settings.conf.tmp"
  [ -f "$cfg" ] || return 0
  sed -e 's/^adg_group=net_raw$/adg_group=65000/' \
      -e 's/^adg_group="net_raw"$/adg_group=65000/' \
      -e "s/^adg_group='net_raw'$/adg_group=65000/" "$cfg" >"$tmp" || {
    rm -f "$tmp"
    return 0
  }
  if cmp -s "$cfg" "$tmp"; then
    rm -f "$tmp"
    return 0
  fi
  mv -f "$tmp" "$cfg"
  chmod 0644 "$cfg" 2>/dev/null || true
  info "- 🔄 Migrated adg_group from net_raw to dedicated GID 65000" \
       "- 🔄 已将 adg_group 从 net_raw 迁移为专用 GID 65000"
}

extract_keep_config() {
  info "- 🌈 Keeping old configuration files..." "- 🌈 保留原来的配置文件..."
  info "- 📜 Extracting script files..." "- 📜 正在解压脚本文件..."
  unzip -o "$ZIPFILE" "scripts/*" -d $AGH_DIR >/dev/null 2>&1 || {
    error "- ❌ Failed to extract scripts!" "- ❌ 解压脚本文件失败！"
  }
  info "- 🛠️ Extracting binary files except configuration..." "- 🛠️ 正在解压二进制文件（不包括配置文件）..."
  unzip -o "$ZIPFILE" "bin/*" -x "bin/AdGuardHome.yaml" -d $AGH_DIR >/dev/null 2>&1 || {
    error "- ❌ Failed to extract binary files!" "- ❌ 解压二进制文件失败！"
  }
  info "- 🚫 Skipping configuration file extraction..." "- 🚫 跳过解压配置文件..."
  migrate_adg_group
}

extract_no_config() {
  info "- 💾 Backing up old configuration files with .bak extension..." "- 💾 使用 .bak 扩展名备份旧配置文件..."
  [ -f "$AGH_DIR/settings.conf" ] && mv "$AGH_DIR/settings.conf" "$AGH_DIR/settings.conf.bak"
  [ -f "$AGH_DIR/bin/AdGuardHome.yaml" ] && mv "$AGH_DIR/bin/AdGuardHome.yaml" "$AGH_DIR/bin/AdGuardHome.yaml.bak"
  extract_all
}

extract_all() {
  info "- 🌟 Extracting script files..." "- 🌟 正在解压脚本文件..."
  unzip -o "$ZIPFILE" "scripts/*" -d $AGH_DIR >/dev/null 2>&1 || {
    error "- ❌ Failed to extract scripts" "- ❌ 解压脚本文件失败"
  }
  info "- 🛠️ Extracting binary files..." "- 🛠️ 正在解压二进制文件..."
  unzip -o "$ZIPFILE" "bin/*" -d $AGH_DIR >/dev/null 2>&1 || {
    error "- ❌ Failed to extract binary files" "- ❌ 解压二进制文件失败"
  }
  info "- 📜 Extracting configuration files..." "- 📜 正在解压配置文件..."
  unzip -o "$ZIPFILE" "settings.conf" -d $AGH_DIR >/dev/null 2>&1 || {
    error "- ❌ Failed to extract configuration files" "- ❌ 解压配置文件失败"
  }
}

# Print the PIDs of running AdGuardHome processes. Must not fork per process:
# `$(cat /proc/<pid>/comm)` over a device with a thousand processes takes
# seconds, while the read builtin needs none.
agh_pids() {
  local p comm
  for p in /proc/[0-9]*; do
    comm=""
    read -r comm <"$p/comm" 2>/dev/null
    [ "$comm" = "AdGuardHome" ] || continue
    echo "${p#/proc/}"
  done
}

stop_processes() {
  local p
  for p in $(agh_pids); do
    kill "$p" 2>/dev/null
  done
  # Give it a moment to shut down cleanly before replacing its binary.
  waited=0
  while [ -n "$(agh_pids)" ] && [ "$waited" -lt 5 ]; do
    sleep 1
    waited=$((waited + 1))
  done
  for p in $(agh_pids); do
    kill -9 "$p" 2>/dev/null
  done
}

# Clean up rules left by the old version so DNS does not point at a dead core.
if [ -x "$SCRIPT_DIR/iptables.sh" ]; then
  info "- ⏹️ Found old version, stopping AdGuardHome and clearing iptables..." "- ⏹️ 发现旧版本，正在停止 AdGuardHome 并清理 iptables..."
  "$SCRIPT_DIR/iptables.sh" disable >/dev/null 2>&1
fi
if [ -n "$(agh_pids)" ]; then
  stop_processes
fi

if [ -d "$AGH_DIR" ]; then
  info "- 🔄 Do you want to keep the old configuration? (If not, it will be automatically backed up)" "- 🔄 是否保留原来的配置文件？（若不保留则自动备份）"
  info "- 🔊 (Volume Up = Yes, Volume Down = No, 30s no input = Yes)" "- 🔊 （音量上键 = 是, 音量下键 = 否，30秒无操作 = 是）"
  START_TIME=$(date +%s)
  while true; do
    NOW_TIME=$(date +%s)
    timeout 1 getevent -lc 1 2>&1 | grep KEY_VOLUME >"$TMPDIR/events"
    if [ $((NOW_TIME - START_TIME)) -gt 29 ]; then
      info "- ⏰ No input detected after 30 seconds, defaulting to keep old configuration." "- ⏰ 30秒无输入，默认保留原配置。"
      extract_keep_config
      break
    elif $(cat $TMPDIR/events | grep -q KEY_VOLUMEUP); then
      extract_keep_config
      break
    elif $(cat $TMPDIR/events | grep -q KEY_VOLUMEDOWN); then
      extract_no_config
      break
    fi
  done
else
  info "- 📦 First time installation, extracting files..." "- 📦 第一次安装，正在解压文件..."
  mkdir -p "$AGH_DIR" "$BIN_DIR" "$SCRIPT_DIR"
  extract_all
fi

info "- 🔐 Setting permissions..." "- 🔐 设置权限..."

chmod +x "$BIN_DIR/AdGuardHome"

chmod +x "$SCRIPT_DIR"/*.sh "$MODPATH"/*.sh

info "- 🎉 Installation completed, please reboot." "- 🎉 安装完成，请重启设备。"
