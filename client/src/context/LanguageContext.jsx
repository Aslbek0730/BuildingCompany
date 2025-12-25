import { createContext, useContext, useMemo, useState } from "react";
import translations from "../i18n/translations.js";

const LanguageContext = createContext();

const getInitialLanguage = () => {
  if (typeof window === "undefined") return "en";
  const stored = window.localStorage.getItem("language");
  if (stored === "en" || stored === "uz") return stored;
  return "en";
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguageState] = useState(getInitialLanguage);

  const setLanguage = (nextLanguage) => {
    setLanguageState(nextLanguage);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("language", nextLanguage);
    }
  };

  const t = useMemo(() => {
    return (key) => {
      const value = key.split(".").reduce((acc, part) => (acc ? acc[part] : undefined), translations[language]);
      return value ?? key;
    };
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
