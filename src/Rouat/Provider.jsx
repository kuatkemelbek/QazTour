
import React, { createContext, useState } from "react";

export const LanguageContext = createContext();

const translations = {
  kk: {
    greeting: "Сәлем!",
    chooseLanguage: "Тілді таңдаңыз",
  },
  ru: {
    greeting: "Привет!",
    chooseLanguage: "Выберите язык",
  },
  en: {
    greeting: "Hello!",
    chooseLanguage: "Choose language",
  },
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState("kk");

  const changeLanguage = (lang) => {
    setLanguage(lang);
  };

  const value = {
    language,
    changeLanguage,
    t: translations[language],
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};