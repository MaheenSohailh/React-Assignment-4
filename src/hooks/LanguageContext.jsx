import { createContext, useState } from "react";
import flagEn from "../assets/flag/flag3.png";

export const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [selectedLang, setSelectedLang] = useState({
    name: "English",
    flag: flagEn,
  });

  return (
    <LanguageContext.Provider value={{ selectedLang, setSelectedLang }}>
      {children}
    </LanguageContext.Provider>
  );
};