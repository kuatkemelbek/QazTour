import React, { useContext } from "react";
import { LanguageContext } from './Provider';

const Language = () => {
  const { language, changeLanguage, t } = useContext(LanguageContext);

  return (
    <div>
      <p style={{ fontStyle: "italic", color: "#555" }}>
        {t.greeting}
      </p>
      <select value={language} onChange={(e) => changeLanguage(e.target.value)}>
        <option value="kk">Қазақша</option>
        <option value="ru">Русский</option>
        <option value="en">English</option>
      </select>
    </div>
  );
};

export default Language;
