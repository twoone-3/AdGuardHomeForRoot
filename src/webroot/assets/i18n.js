const LOCALES = window.AGH_LOCALES || { en: {} };

class I18n {
    constructor() {
        this.lang = this.detectLang();
        this.translations = LOCALES[this.lang] || LOCALES.en;
    }

    detectLang() {
        const savedLang = localStorage.getItem("agh_lang");

        if (savedLang && LOCALES[savedLang]) return savedLang;

        const browserLang = (navigator.language || "en").toLowerCase().replace(/_/g, "-");

        if (browserLang.startsWith("zh") || browserLang.includes("cn")) {
            return "zh";
        }

        if (browserLang.startsWith("pt-pt")) {
            return "pt-PT";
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
