import React, { createContext, useContext, useEffect, useState } from 'react';

export type Lang = 'en' | 'fr' | 'pt' | 'es';

export interface LangOption {
  code: Lang;
  short: string;
  label: string;
}

export const LANG_OPTIONS: LangOption[] = [
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'fr', short: 'FR', label: 'Français' },
  { code: 'pt', short: 'PT', label: 'Português' },
  { code: 'es', short: 'ES', label: 'Español' },
];

interface LanguageContextValue {
  lang: Lang;
  setLang: (next: Lang) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => {},
});

const STORAGE_KEY = 'something-about-lang';

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    if (typeof window === 'undefined') return 'en';
    const saved = window.localStorage.getItem(STORAGE_KEY) as Lang | null;
    if (saved === 'en' || saved === 'fr' || saved === 'pt' || saved === 'es') {
      return saved;
    }
    // Default strictly to English as requested
    return 'en';
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem(STORAGE_KEY, lang);
  }, [lang]);

  const setLang = (next: Lang) => {
    setLangState(next);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
