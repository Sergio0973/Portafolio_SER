import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { translations, Language, Translation } from './i18n';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  /** Acceso por clave con puntos, p. ej. t('hero.name'). Devuelve la clave si no existe. */
  t: (key: string) => string;
  /** Contenido tipado del idioma activo (útil para listas y estructuras). */
  content: Translation;
}

const STORAGE_KEY = 'portfolio-language';

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const getInitialLanguage = (): Language => {
  if (typeof window === 'undefined') return 'es';
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'es' || stored === 'en') return stored;
  } catch {
    /* localStorage no disponible (modo privado, etc.) */
  }
  return 'es';
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      /* ignorar */
    }
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(prev => (prev === 'es' ? 'en' : 'es'));
  };

  const content = translations[language];

  const t = (key: string): string => {
    let value: any = content;
    for (const k of key.split('.')) {
      value = value?.[k];
    }
    return typeof value === 'string' ? value : key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t, content }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
