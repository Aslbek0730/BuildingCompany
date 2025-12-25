import { useLanguage } from "../context/LanguageContext.jsx";

const LanguageSwitcher = () => {
  const { language, setLanguage, t } = useLanguage();

  const handleSelect = (nextLanguage, event) => {
    event.preventDefault();
    setLanguage(nextLanguage);
    const details = event.currentTarget.closest("details");
    if (details) {
      details.removeAttribute("open");
    }
  };

  return (
    <details className="lang-switch">
      <summary>{t("language.toggle")}</summary>
      <div className="lang-menu">
        <button
          className="lang-option"
          type="button"
          onClick={(event) => handleSelect("en", event)}
          aria-pressed={language === "en"}
        >
          {t("language.english")}
        </button>
        <button
          className="lang-option"
          type="button"
          onClick={(event) => handleSelect("uz", event)}
          aria-pressed={language === "uz"}
        >
          {t("language.uzbek")}
        </button>
      </div>
    </details>
  );
};

export default LanguageSwitcher;
