## 更新内容

- 自动检测 IPv6 NAT：支持时将 IPv6 DNS 与热点 IPv6 查询转发到 AdGuardHome，不支持时阻断 IPv6 DNS 并自动放行热点 dnsmasq（UID 1052）
- AdGuardHome 默认监听 `[::1]:5591`，启动时为旧配置自动补充 `::1`
- 移除 `block_ipv6_dns` 与 `bypass_tether_dns` 配置项及对应 WebUI 开关
- 打包目录改为 `build/`，仅保留 `pack.sh`，移除 `pack.ps1`
- 默认 DoH 上游改为阿里/腾讯域名地址
- 移除 PID 文件依赖，WebUI 状态改为直接扫描 `/proc`，兼容缺少旧配置项的 `settings.conf`

## What's Changed

- Auto-detect IPv6 NAT: forward IPv6 DNS and hotspot IPv6 queries to AdGuardHome when supported; otherwise block IPv6 DNS and automatically allow the tethering dnsmasq (UID 1052)
- Listen on `[::1]:5591` by default and add `::1` to older configurations on startup
- Remove the `block_ipv6_dns` and `bypass_tether_dns` settings and their web UI toggles
- Use `build/` for packaging output and keep only `pack.sh` (remove `pack.ps1`)
- Use Alibaba/Tencent DoH domain upstreams by default
- Remove the PID file dependency; WebUI status scans `/proc` directly and works with `settings.conf` missing old keys
