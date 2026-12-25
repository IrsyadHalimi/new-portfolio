import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { CONTENT } from '../data/content';
import type { Content, Language } from '../types/portfolio';
import { crossFade } from '../utils/crossFade';

interface LanguageValue {
  language: Language;
  content: Content;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageValue | null>(null);
const STORAGE_KEY = 'language';

function readStoredLanguage(): Language {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'ID' ? 'ID' : 'EN';
  } catch {
    return 'EN';
  }
}

const toggle = (current: Language): Language => (current === 'EN' ? 'ID' : 'EN');

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState(readStoredLanguage);

  useEffect(() => {
    const { meta } = CONTENT[language];
    document.documentElement.lang = language.toLowerCase();
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Storage can be blocked; the choice then lasts for this visit only.
    }
  }, [language]);

  const value = useMemo<LanguageValue>(
    () => ({
      language,
      content: CONTENT[language],
      toggleLanguage: () => crossFade(() => setLanguage(toggle)),
    }),
    [language],
  );

  return <LanguageContext value={value}>{children}</LanguageContext>;
}

export function useLanguage(): LanguageValue {
  const value = useContext(LanguageContext);
  if (!value) throw new Error('useLanguage must be used inside LanguageProvider');
  return value;
}
