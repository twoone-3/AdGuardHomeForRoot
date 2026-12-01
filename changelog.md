# Changelog

- 新增 `ignore_uid_list` 与 `bypass_tether_dns`：可按 UID / 用户名放行 DNS，缓解热点共享（`dns_tether`，UID 1052）在 IPv6 下无法解析的问题；`ADGUARD_BLOCK_DNS` 同时放行 AdGuardHome 自身，Web UI 可图形化配置 (#87)
- Add `ignore_uid_list` and `bypass_tether_dns` to bypass DNS by UID or username and fix IPv6 resolution for tethered clients (`dns_tether`, UID 1052); `ADGUARD_BLOCK_DNS` now also bypasses AdGuardHome itself, and both options are configurable in the web UI (#87)
- 更新内置广告过滤规则至 AWAvenue Ads Rule 1.7.9（2026-11-23）
- Update the bundled ad filter list to AWAvenue Ads Rule 1.7.9 (2026-11-23)
