import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import './LangaugeSwitcher.css'
 
const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
 
  const languages = [
    { code: 'en', label: 'English' },
    { code: 'hi', label: 'हिन्दी' },
    { code: 'ta', label: 'தமிழ்' },
    { code: 'te', label: 'తెలుగు' },
    { code: 'ml', label: 'മലയാളം' },
    { code: 'kn', label: 'ಕನ್ನಡ' },
    { code: 'or', label: 'ଓଡ଼ିଆ' },
    { code: 'bn', label: 'বাংলা' },
    { code: 'as', label: 'অসমীয়া' },
    { code: 'ks', label: 'کٲشُر' },
    { code: 'sd', label: 'سنڌي' },
    { code: 'mr', label: 'मराठी' },
    { code: 'ur', label: 'اردو' },
    { code: 'gu', label: 'ગુજરાતી' }
  ];
 
  const handleLanguageSelect = (code) => {
    i18n.changeLanguage(code);
    setIsOpen(false);
  };
 
  return (
    <div className="language-switcher" style={{ position: 'relative', display: 'inline-block' }}>
      <button className='languageButton' onClick={() => setIsOpen(!isOpen)} aria-haspopup="listbox" aria-expanded={isOpen}>
        🌐 {i18n.t('language')}
      </button>
 
      {isOpen && (
        <ul
          role="listbox"
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            backgroundColor: '#fff',
            border: '1px solid #ccc',
            padding: '8px',
            margin: 0,
            listStyle: 'none',
            zIndex: 1000,
          }}
        >
          {languages.map((lang) => (
            <li
              key={lang.code}
              role="option"
              aria-selected={i18n.language === lang.code}
              onClick={() => handleLanguageSelect(lang.code)}
              style={{
                padding: '4px 8px',
                cursor: 'pointer',
                backgroundColor: i18n.language === lang.code ? '#eee' : 'transparent',
              }}
            >
              {lang.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
 
export default LanguageSwitcher;