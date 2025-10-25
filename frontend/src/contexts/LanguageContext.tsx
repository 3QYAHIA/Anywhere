import React, { createContext, useContext, useState, useEffect } from 'react';
import { t, getCurrentLanguage, setCurrentLanguage, isRTL } from '../i18n';

interface LanguageContextType {
  currentLanguage: string;
  changeLanguage: (language: string) => void;
  isRTL: boolean;
  t: (key: string, options?: any) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

interface LanguageProviderProps {
  children: React.ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [currentLanguage, setCurrentLanguageState] = useState(getCurrentLanguage());
  const [rtl, setRTL] = useState(isRTL());

  useEffect(() => {
    // Initialize language on mount
    const language = getCurrentLanguage();
    setCurrentLanguage(language);
    setCurrentLanguageState(language);
    setRTL(isRTL());
  }, []);

  const changeLanguage = (language: string) => {
    setCurrentLanguage(language);
    setCurrentLanguageState(language);
    setRTL(isRTL());
  };

  const value: LanguageContextType = {
    currentLanguage,
    changeLanguage,
    isRTL: rtl,
    t,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
