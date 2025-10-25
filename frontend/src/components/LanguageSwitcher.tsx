import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import './LanguageSwitcher.css';

const LanguageSwitcher: React.FC = () => {
  const { currentLanguage, changeLanguage, t } = useLanguage();

  const handleLanguageChange = (language: string) => {
    changeLanguage(language);
  };

  return (
    <div className="language-switcher">
      <button
        className={`language-button ${currentLanguage === 'en' ? 'active' : ''}`}
        onClick={() => handleLanguageChange('en')}
        aria-label={t('language.english')}
      >
        🇺🇸 EN
      </button>
      <button
        className={`language-button ${currentLanguage === 'ar' ? 'active' : ''}`}
        onClick={() => handleLanguageChange('ar')}
        aria-label={t('language.arabic')}
      >
        🇸🇦 ع
      </button>
    </div>
  );
};

export default LanguageSwitcher;
