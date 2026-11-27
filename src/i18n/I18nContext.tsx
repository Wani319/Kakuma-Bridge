import React, { createContext, useContext, useEffect, useState } from 'react';

export type Language = 'en' | 'sw' | 'ar';

const LANG_STORAGE_KEY = 'kakuma_bridge_lang_v1';

interface I18nContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  isRtl: boolean;
}

const I18nContext = createContext<I18nContextValue>({
  lang: 'en',
  setLang: () => {},
  isRtl: false,
});

function loadInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'sw' || saved === 'ar') return saved;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(loadInitialLanguage);

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  return (
    <I18nContext.Provider value={{ lang, setLang, isRtl: lang === 'ar' }}>
      {children}
    </I18nContext.Provider>
  );
};

export function useI18n() {
  return useContext(I18nContext);
}
