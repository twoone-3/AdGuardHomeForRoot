# Changelog

- WebUI 改版：采用 AdGuard Home v1.0 的扁平风格，新增固定底栏（基本设置 / 查看日志 / 密码计算），页面标题与语言切换置顶，维护功能并入“查看日志”
- Web UI redesign: adopt the AdGuard Home v1.0 flat style with a fixed bottom bar (Settings / Logs / Password), page title and language switcher on top, and maintenance actions moved into Logs
- 启动 / 停止合并为单个按钮，并在按钮下方显示命令输出；首次加载使用中性状态，避免颜色闪烁
- Merge start/stop into one toggle and show the command output below it; use a neutral initial state to avoid colour flashes
- 性能优化：不再启动 AdGuardHome 查询版本号，首帧渲染后再刷新状态，轮询只读 PID，页面隐藏时暂停，bcrypt.js 按需加载
- Performance: drop the AdGuardHome --version probe, refresh after the first paint, poll only the PID, pause polling while hidden, and lazy-load bcrypt.js
- 语言包全部内联，改为同步渲染，消除切页或返回时的英文闪现；打包 Rubik 字体
- Inline all locales and render synchronously to remove the English flash when switching tabs or returning; bundle the Rubik font
- 同步 AdGuardHome v1.0.1
- Sync AdGuardHome v1.0.1
