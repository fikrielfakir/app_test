import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { setItem, getItem, STORAGE_KEYS } from '../utils/storage.utils';

type Language = 'en' | 'es' | 'fr' | 'de' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  en: {
    welcome: 'Welcome',
    signIn: 'Sign In',
    signUp: 'Sign Up',
  },
  es: {
    welcome: 'Bienvenido',
    signIn: 'Iniciar sesión',
    signUp: 'Registrarse',
  },
  fr: {
    welcome: 'Bienvenue',
    signIn: 'Se connecter',
    signUp: 'S\'inscrire',
  },
  de: {
    welcome: 'Willkommen',
    signIn: 'Anmelden',
    signUp: 'Registrieren',
  },
  ar: {
    welcome: 'مرحبا',
    signIn: 'تسجيل الدخول',
    signUp: 'التسجيل',
  },
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLang] = useState<Language>('en');

  useEffect(() => {
    loadLanguage();
  }, []);

  const loadLanguage = async () => {
    const savedLanguage = await getItem<Language>(STORAGE_KEYS.LANGUAGE);
    if (savedLanguage) {
      setLang(savedLanguage);
    }
  };

  const setLanguage = async (lang: Language) => {
    setLang(lang);
    await setItem(STORAGE_KEYS.LANGUAGE, lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguageContext = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguageContext must be used within LanguageProvider');
  }
  return context;
};
