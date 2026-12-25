import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getClinicalData } from './clinicalData';
import { GLOBAL_LANGUAGES, STORAGE_KEY, UI_TEXT } from './ui';

const VALID_LANGUAGES = new Set(GLOBAL_LANGUAGES.map((l) => l.id));

function readStoredLanguage() {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && VALID_LANGUAGES.has(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access restriction and fall back cleanly to English.
  }
  return 'en';
}

const LanguageContext = createContext(null);

export function LanguageProvider({ activePage = 'home', children }) {
  const [language, setLanguageState] = useState(readStoredLanguage);

  const setLanguage = useCallback((nextLang) => {
    const resolved = VALID_LANGUAGES.has(nextLang) ? nextLang : 'en';
    setLanguageState(resolved);
    try {
      window.localStorage.setItem(STORAGE_KEY, resolved);
    } catch {
      // Ignore storage write restriction.
    }
  }, []);

  const t = UI_TEXT[language] || UI_TEXT.en;
  const data = useMemo(() => getClinicalData(language), [language]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title =
      activePage === 'rate-list' ? t.meta.rateListTitle : t.meta.homeTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', t.meta.description);
    }
  }, [activePage, language, t]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      languages: GLOBAL_LANGUAGES,
      t,
      data,
    }),
    [language, setLanguage, t, data]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
