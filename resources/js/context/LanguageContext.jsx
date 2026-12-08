import { createContext, useContext, useState } from 'react';

const LanguageContext = createContext({
  lang: 'en',
  setLang: () => {},
  isTamil: false,
});

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en');

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        isTamil: lang === 'ta',
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
