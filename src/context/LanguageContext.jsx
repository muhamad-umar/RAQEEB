import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { updatePreferredLanguage } from '../services/complaintService';
import { STRINGS } from '../utils/i18n';

const LANG_KEY = 'raqeeb_preferred_language';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      return saved === 'ur' ? 'ur' : 'en';
    } catch {
      return 'en';
    }
  });
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem(LANG_KEY, language);
      document.documentElement.lang = language === 'ur' ? 'ur' : 'en';
      document.title = STRINGS[language === 'ur' ? 'ur' : 'en'].appTitle;
    } catch {
      // ignore
    }
  }, [language]);

  const setLanguage = useCallback(async (nextLang, syncBackend = true) => {
    const normalized = nextLang === 'ur' ? 'ur' : 'en';
    setLanguageState(normalized);
    if (syncBackend) {
      try {
        await updatePreferredLanguage(normalized);
      } catch {
        // local preference persists even if offline
      }
    }
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => {
      const next = prev === 'en' ? 'ur' : 'en';
      updatePreferredLanguage(next).catch(() => {});
      return next;
    });
  }, []);

  const isUrdu = language === 'ur';
  const t = STRINGS[isUrdu ? 'ur' : 'en'];

  return (
    <LanguageContext.Provider
      value={{
        language,
        isUrdu,
        t,
        setLanguage,
        toggleLanguage,
        unreadCount,
        setUnreadCount,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider');
  return ctx;
}
