const LOCALES = {
    "en": {
        "app.title": "AdGuardHome Config",
        "status.checking": "Checking...",
        "status.running": "Running",
        "status.stopped": "Stopped",
        "button.start": "Start Core",
        "button.stop": "Stop Core",
        "button.starting": "Starting...",
        "button.stopping": "Stopping...",
        "action.no_output": "The command produced no output",
        "action.exit_code": "Exit code",
        "action.failed": "Action failed",
        "button.panel": "Open AdGuardHome Panel",
        "button.save": "Save & Apply Configuration",
        "tab.settings": "Settings",
        "tab.logs": "Logs",
        "settings.title": "Traffic Redirection",
        "settings.enable_iptables": "Enable iptables",
        "settings.enable_iptables_desc": "Automatically redirect DNS traffic at system level",
        "settings.block_ipv6": "Block IPv6 DNS",
        "settings.block_ipv6_desc": "Prevent DNS bypass via IPv6",
        "settings.redir_port": "DNS Redirect Port",
        "settings.user": "Runtime User (UID)",
        "settings.group": "Runtime Group (GID)",
        "settings.ignore_uid_list": "Bypass UIDs",
        "settings.ignore_uid_list_desc": "Processes that reach DNS directly, using UIDs or usernames separated by spaces",
        "settings.bypass_tether_dns": "Allow Tethering DNS",
        "settings.bypass_tether_dns_desc": "Let the hotspot resolver reach IPv6 DNS directly; hotspot IPv6 queries are no longer filtered",
        "logs.core": "Core Log",
        "logs.history": "History",
        "logs.refresh": "Refresh",
        "logs.waiting": "Waiting for logs...",
        "tools.generate_debug": "Generate Debug Log",
        "tools.open_debug": "Open Debug Log",
        "toast.starting": "Starting...",
        "toast.stopping": "Stopping...",
        "toast.saved": "Configuration saved!",
        "toast.loading": "Loading...",
        "toast.no_logs": "No logs available",
        "toast.generating": "Generating...",
        "toast.generated": "Generated:",
        "toast.opening_file": "Opening with system application...",
        "toast.open_manager": "Please open from KernelSU/APatch Manager",
        "tab.password": "Password",
        "password.title": "AdGuardHome Password",
        "password.desc": "Generate the bcrypt hash for the users[].password field of AdGuardHome.yaml.",
        "password.user": "Username",
        "password.plain": "New Password",
        "password.plain_ph": "Enter the new password",
        "password.confirm": "Confirm Password",
        "password.confirm_ph": "Type the new password again",
        "password.cost": "Cost Factor (4-16)",
        "password.generate": "Generate Hash",
        "password.clear": "Clear",
        "password.result": "bcrypt Hash",
        "password.copy": "Copy",
        "password.apply": "Write to Config",
        "password.hint": "The hash is computed locally in this page. Writing it into AdGuardHome.yaml backs up the old file as .bak, and the core must be restarted to take effect. A higher cost is safer but slower.",
        "toast.pw_empty": "Please enter the new password",
        "toast.pw_mismatch": "The two passwords do not match",
        "toast.pw_cost": "Cost must be an integer between",
        "toast.pw_computing": "Computing",
        "toast.pw_done": "Hash generated",
        "toast.pw_fail": "Failed to compute the hash",
        "toast.pw_too_long": "Password is too long (72 bytes at most)",
        "toast.pw_no_lib": "bcrypt.js is not loaded",
        "toast.pw_copied": "Hash copied",
        "toast.pw_copy_fail": "Copy failed, please select the text manually",
        "toast.pw_user": "Please enter the username",
        "toast.pw_yaml_read": "Cannot read AdGuardHome.yaml",
        "toast.pw_user_missing": "This user does not exist in the users section",
        "toast.pw_no_field": "No password field for this user, please edit the file manually",
        "toast.pw_confirm": "Tap \"Write to Config\" again to confirm",
        "toast.pw_applied": "Password hash written to AdGuardHome.yaml",
        "toast.pw_restart": "restart the core to take effect",
        "toast.pw_apply_fail": "Failed to write AdGuardHome.yaml"
    },
    "zh": {
        "app.title": "AdGuardHome 配置",
        "status.checking": "检测中...",
        "status.running": "运行中",
        "status.stopped": "已停止",
        "button.start": "启动核心",
        "button.stop": "停止核心",
        "button.starting": "正在启动...",
        "button.stopping": "正在停止...",
        "action.no_output": "命令没有输出",
        "action.exit_code": "退出码",
        "action.failed": "操作失败",
        "button.panel": "进入 AdGuardHome 管理面板",
        "button.save": "保存并应用配置",
        "tab.settings": "基本设置",
        "tab.logs": "查看日志",
        "settings.title": "流量重定向",
        "settings.enable_iptables": "启用 iptables",
        "settings.enable_iptables_desc": "自动在系统层面重定向 DNS 流量",
        "settings.block_ipv6": "拦截 IPv6 DNS",
        "settings.block_ipv6_desc": "防止 DNS 请求通过 IPv6 绕过过滤",
        "settings.redir_port": "DNS 重定向端口",
        "settings.user": "运行用户 (UID)",
        "settings.group": "运行用户组 (GID)",
        "settings.ignore_uid_list": "跳过劫持的 UID",
        "settings.ignore_uid_list_desc": "需要直连 DNS 的进程，支持 UID 或用户名，用空格分隔",
        "settings.bypass_tether_dns": "放行热点 DNS（IPv6）",
        "settings.bypass_tether_dns_desc": "让热点共享的 dnsmasq 直连 IPv6 DNS；开启后热点客户端的 IPv6 查询不再经过过滤",
        "logs.core": "核心日志",
        "logs.history": "运行历史",
        "logs.refresh": "刷新",
        "logs.waiting": "等待加载中...",
        "tools.generate_debug": "生成调试日志",
        "tools.open_debug": "本地打开日志",
        "toast.starting": "正在启动...",
        "toast.stopping": "正在停止...",
        "toast.saved": "配置已保存!",
        "toast.loading": "读取中...",
        "toast.no_logs": "暂无日志",
        "toast.generating": "正在生成...",
        "toast.generated": "已生成至:",
        "toast.opening_file": "尝试调用系统程序打开...",
        "toast.open_manager": "请从模块管理器打开",
        "tab.password": "密码计算",
        "password.title": "AdGuardHome 密码",
        "password.desc": "生成 AdGuardHome.yaml 中 users[].password 字段所需的 bcrypt 哈希。",
        "password.user": "用户名",
        "password.plain": "新密码",
        "password.plain_ph": "请输入新密码",
        "password.confirm": "确认密码",
        "password.confirm_ph": "请再次输入新密码",
        "password.cost": "计算强度 cost (4-16)",
        "password.generate": "计算哈希",
        "password.clear": "清空",
        "password.result": "bcrypt 哈希",
        "password.copy": "复制",
        "password.apply": "写入配置",
        "password.hint": "哈希在本页本地计算，不会上传。写入配置前会自动备份为 .bak，写入后需重启核心才会生效；cost 越大越安全，计算也越慢。",
        "toast.pw_empty": "请输入新密码",
        "toast.pw_mismatch": "两次输入的密码不一致",
        "toast.pw_cost": "cost 取值需在",
        "toast.pw_computing": "计算中",
        "toast.pw_done": "哈希已生成",
        "toast.pw_fail": "哈希计算失败",
        "toast.pw_too_long": "密码过长（最多 72 字节）",
        "toast.pw_no_lib": "bcrypt.js 未加载",
        "toast.pw_copied": "已复制到剪贴板",
        "toast.pw_copy_fail": "复制失败，请手动选择文本",
        "toast.pw_user": "请输入用户名",
        "toast.pw_yaml_read": "无法读取 AdGuardHome.yaml",
        "toast.pw_user_missing": "users 段中未找到该用户",
        "toast.pw_no_field": "该用户没有 password 字段，请手动编辑配置文件",
        "toast.pw_confirm": "请再次点击「写入配置」以确认",
        "toast.pw_applied": "密码哈希已写入 AdGuardHome.yaml",
        "toast.pw_restart": "重启核心后生效",
        "toast.pw_apply_fail": "写入 AdGuardHome.yaml 失败"
    },
    "pt-BR": {
        "app.title": "Configuração do AdGuardHome",
        "status.checking": "Verificando...",
        "status.running": "Em execução",
        "status.stopped": "Parado",
        "button.start": "Iniciar núcleo",
        "button.stop": "Parar núcleo",
        "button.starting": "Iniciando...",
        "button.stopping": "Parando...",
        "action.no_output": "O comando não produziu saída",
        "action.exit_code": "Código de saída",
        "action.failed": "Falha na ação",
        "button.panel": "Abrir painel do AdGuardHome",
        "button.save": "Salvar e aplicar configuração",
        "tab.settings": "Configurações",
        "tab.logs": "Registros",
        "settings.title": "Redirecionamento de tráfego",
        "settings.enable_iptables": "Ativar iptables",
        "settings.enable_iptables_desc": "Redireciona automaticamente o tráfego DNS no nível do sistema",
        "settings.block_ipv6": "Bloquear DNS via IPv6",
        "settings.block_ipv6_desc": "Impede o desvio de DNS via IPv6",
        "settings.redir_port": "Porta de redirecionamento DNS",
        "settings.user": "Usuário de execução (UID)",
        "settings.group": "Grupo de execução (GID)",
        "settings.ignore_uid_list": "UIDs ignorados",
        "settings.ignore_uid_list_desc": "Processos que acessam o DNS diretamente, usando UIDs ou nomes de usuário separados por espaços",
        "settings.bypass_tether_dns": "Permitir DNS do hotspot",
        "settings.bypass_tether_dns_desc": "Permite que o resolvedor do hotspot acesse o DNS IPv6 diretamente; as consultas IPv6 dos clientes do hotspot deixam de ser filtradas",
        "logs.core": "Log do núcleo",
        "logs.history": "Histórico",
        "logs.refresh": "Atualizar",
        "logs.waiting": "Aguardando registros...",
        "tools.generate_debug": "Gerar registro de depuração",
        "tools.open_debug": "Abrir registro de depuração",
        "toast.starting": "Iniciando...",
        "toast.stopping": "Parando...",
        "toast.saved": "Configuração salva!",
        "toast.loading": "Carregando...",
        "toast.no_logs": "Nenhum registro disponível",
        "toast.generating": "Gerando...",
        "toast.generated": "Gerado:",
        "toast.opening_file": "Abrindo com o aplicativo do sistema...",
        "toast.open_manager": "Abra pelo gerenciador KernelSU/APatch",
        "tab.password": "Senha",
        "password.title": "Senha do AdGuardHome",
        "password.desc": "Gere o hash bcrypt para o campo users[].password do AdGuardHome.yaml.",
        "password.user": "Nome de usuário",
        "password.plain": "Nova senha",
        "password.plain_ph": "Digite a nova senha",
        "password.confirm": "Confirmar senha",
        "password.confirm_ph": "Digite a nova senha novamente",
        "password.cost": "Fator de custo (4-16)",
        "password.generate": "Gerar hash",
        "password.clear": "Limpar",
        "password.result": "Hash bcrypt",
        "password.copy": "Copiar",
        "password.apply": "Gravar na configuração",
        "password.hint": "O hash é calculado localmente nesta página. Ao gravá-lo no AdGuardHome.yaml, o arquivo antigo é salvo como backup com a extensão .bak, e o núcleo precisa ser reiniciado para que tenha efeito. Um custo maior é mais seguro, porém mais lento.",
        "toast.pw_empty": "Digite a nova senha",
        "toast.pw_mismatch": "As duas senhas não coincidem",
        "toast.pw_cost": "O custo deve ser um número inteiro entre",
        "toast.pw_computing": "Calculando",
        "toast.pw_done": "Hash gerado",
        "toast.pw_fail": "Falha ao calcular o hash",
        "toast.pw_too_long": "A senha é longa demais (no máximo 72 bytes)",
        "toast.pw_no_lib": "O bcrypt.js não está carregado",
        "toast.pw_copied": "Hash copiado",
        "toast.pw_copy_fail": "Falha ao copiar, selecione o texto manualmente",
        "toast.pw_user": "Digite o nome de usuário",
        "toast.pw_yaml_read": "Não é possível ler o AdGuardHome.yaml",
        "toast.pw_user_missing": "Este usuário não existe na seção users",
        "toast.pw_no_field": "Não há campo de senha para este usuário, edite o arquivo manualmente",
        "toast.pw_confirm": "Toque em \"Gravar na configuração\" novamente para confirmar",
        "toast.pw_applied": "Hash da senha gravado no AdGuardHome.yaml",
        "toast.pw_restart": "reinicie o núcleo para que tenha efeito",
        "toast.pw_apply_fail": "Falha ao gravar o AdGuardHome.yaml"
    },
    "pt-PT": {
        "app.title": "Configuração do AdGuardHome",
        "status.checking": "A verificar...",
        "status.running": "Em execução",
        "status.stopped": "Parado",
        "button.start": "Iniciar núcleo",
        "button.stop": "Parar núcleo",
        "button.starting": "A iniciar...",
        "button.stopping": "A parar...",
        "action.no_output": "O comando não produziu saída",
        "action.exit_code": "Código de saída",
        "action.failed": "Falha na ação",
        "button.panel": "Abrir painel do AdGuardHome",
        "button.save": "Guardar e aplicar configuração",
        "tab.settings": "Definições",
        "tab.logs": "Registos",
        "settings.title": "Redirecionamento de tráfego",
        "settings.enable_iptables": "Ativar iptables",
        "settings.enable_iptables_desc": "Redireciona automaticamente o tráfego DNS ao nível do sistema",
        "settings.block_ipv6": "Bloquear DNS via IPv6",
        "settings.block_ipv6_desc": "Impede o desvio de DNS via IPv6",
        "settings.redir_port": "Porta de redirecionamento DNS",
        "settings.user": "Utilizador de execução (UID)",
        "settings.group": "Grupo de execução (GID)",
        "settings.ignore_uid_list": "UIDs ignorados",
        "settings.ignore_uid_list_desc": "Processos que acedem ao DNS diretamente, utilizando UIDs ou nomes de utilizador separados por espaços",
        "settings.bypass_tether_dns": "Permitir DNS do hotspot",
        "settings.bypass_tether_dns_desc": "Permite que o resolvedor do hotspot aceda ao DNS IPv6 diretamente; as consultas IPv6 dos clientes do hotspot deixam de ser filtradas",
        "logs.core": "Registo do núcleo",
        "logs.history": "Histórico",
        "logs.refresh": "Atualizar",
        "logs.waiting": "A aguardar registos...",
        "tools.generate_debug": "Gerar registo de depuração",
        "tools.open_debug": "Abrir registo de depuração",
        "toast.starting": "A iniciar...",
        "toast.stopping": "A parar...",
        "toast.saved": "Configuração guardada!",
        "toast.loading": "A carregar...",
        "toast.no_logs": "Nenhum registo disponível",
        "toast.generating": "A gerar...",
        "toast.generated": "Gerado:",
        "toast.opening_file": "A abrir com a aplicação do sistema...",
        "toast.open_manager": "Abra pelo gestor KernelSU/APatch",
        "tab.password": "Palavra-passe",
        "password.title": "Palavra-passe do AdGuardHome",
        "password.desc": "Gere o hash bcrypt para o campo users[].password do AdGuardHome.yaml.",
        "password.user": "Nome de utilizador",
        "password.plain": "Nova palavra-passe",
        "password.plain_ph": "Introduza a nova palavra-passe",
        "password.confirm": "Confirmar palavra-passe",
        "password.confirm_ph": "Introduza novamente a nova palavra-passe",
        "password.cost": "Fator de custo (4-16)",
        "password.generate": "Gerar hash",
        "password.clear": "Limpar",
        "password.result": "Hash bcrypt",
        "password.copy": "Copiar",
        "password.apply": "Escrever na configuração",
        "password.hint": "O hash é calculado localmente nesta página. Ao escrevê-lo no AdGuardHome.yaml, o ficheiro antigo é guardado como cópia de segurança com a extensão .bak, e o núcleo tem de ser reiniciado para que tenha efeito. Um custo maior é mais seguro, mas mais lento.",
        "toast.pw_empty": "Introduza a nova palavra-passe",
        "toast.pw_mismatch": "As duas palavras-passe não coincidem",
        "toast.pw_cost": "O custo deve ser um número inteiro entre",
        "toast.pw_computing": "A calcular",
        "toast.pw_done": "Hash gerado",
        "toast.pw_fail": "Falha ao calcular o hash",
        "toast.pw_too_long": "A palavra-passe é demasiado longa (no máximo 72 bytes)",
        "toast.pw_no_lib": "O bcrypt.js não está carregado",
        "toast.pw_copied": "Hash copiado",
        "toast.pw_copy_fail": "Falha ao copiar, selecione o texto manualmente",
        "toast.pw_user": "Introduza o nome de utilizador",
        "toast.pw_yaml_read": "Não é possível ler o AdGuardHome.yaml",
        "toast.pw_user_missing": "Este utilizador não existe na secção users",
        "toast.pw_no_field": "Não existe campo de palavra-passe para este utilizador, edite o ficheiro manualmente",
        "toast.pw_confirm": "Toque novamente em \"Escrever na configuração\" para confirmar",
        "toast.pw_applied": "Hash da palavra-passe escrito no AdGuardHome.yaml",
        "toast.pw_restart": "reinicie o núcleo para que tenha efeito",
        "toast.pw_apply_fail": "Falha ao escrever o AdGuardHome.yaml"
    }
};

class I18n {
    constructor() {
        this.lang = this.detectLang();
        this.translations = LOCALES[this.lang] || LOCALES.en;
    }

    detectLang() {
        const savedLang = localStorage.getItem("agh_lang");

        if (savedLang && LOCALES[savedLang]) return savedLang;

        const browserLang = (navigator.language || "en").toLowerCase();

        if (browserLang.startsWith("zh") || browserLang.includes("cn")) {
            return "zh";
        }

        if (browserLang.startsWith("pt")) {
            return "pt-BR";
        }

        return "en";
    }

    init() {
        this.render();

        const selector = document.getElementById("lang-switch");

        if (selector) {
            selector.value = this.lang;
            selector.addEventListener("change", (e) => {
                this.setLanguage(e.target.value);
            });
        }
    }

    setLanguage(lang) {
        if (!LOCALES[lang]) return;

        this.lang = lang;
        this.translations = LOCALES[lang];
        localStorage.setItem("agh_lang", lang);
        this.render();
    }

    render() {
        this.translatePage();
        document.documentElement.lang = this.lang;

        document.dispatchEvent(
            new CustomEvent("languageChanged", {
                detail: {
                    lang: this.lang
                }
            })
        );
    }

    t(key) {
        return (
            this.translations[key] ||
            key
        );
    }

    translatePage() {
        document
            .querySelectorAll("[data-i18n]")
            .forEach((element) => {

                const key =
                    element.dataset.i18n;

                const text =
                    this.t(key);

                element.textContent =
                    text;
            });

        document
            .querySelectorAll("[data-i18n-placeholder]")
            .forEach((element) => {

                const key =
                    element.dataset
                        .i18nPlaceholder;

                element.placeholder =
                    this.t(key);
            });

        document.title =
            this.t("app.title");
    }
}

window.i18n = new I18n();
window.i18n.init();

window.t = function (key) {
    return window.i18n.t(key);
};
