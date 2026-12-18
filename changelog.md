# Changelog

- 恢复纯 shell 控制逻辑（`aghctl` 管理流程回退），继续保留标准 AdGuardHome 模块
- Restore the pure shell runtime control flow (revert the `aghctl` management path) while keeping the standard AdGuardHome module
- WebUI 语言包拆分为独立文件，并支持 `pt-PT` 自动识别
- Split WebUI locales into per-language files and add automatic `pt-PT` detection
- 日志高亮前先转义 HTML，避免日志内容注入页面
- Escape log lines before highlighting to prevent log content from injecting HTML
- 增加 armv7 专用更新源与安装时架构校验
- Add the armv7-specific update feed and reject mismatched architectures during installation
- 更新 AWAvenue 广告规则
- Update the AWAvenue ad filtering rule list
