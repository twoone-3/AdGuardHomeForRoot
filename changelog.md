## 更新内容

- 更新内置 AdGuardHome 至 v1.0.3
- 使用专用数字 GID `65000` 替代共享的 `net_raw` 组，用于识别 AdGuardHome 自身的 iptables 流量；升级保留旧配置时自动迁移
- 重新启用重定向或 IPv6 阻断时重建已有 iptables 链，清理过期的 owner/绕过规则
- 模块升级前自动清理旧版 iptables 规则并停止残留的 AdGuardHome 进程

## What's Changed

- Update bundled AdGuardHome to v1.0.3
- Replace the shared `net_raw` group with a dedicated numeric GID (`65000`) for identifying AdGuardHome's own iptables traffic; migrate the old setting automatically when keeping configuration on upgrade
- Rebuild existing iptables chains when re-enabling redirection or IPv6 blocking so stale owner/bypass rules are cleared
- Clear old iptables rules and stop leftover AdGuardHome processes before module upgrade
