import React from 'react';

type LanguageSwitcherProps = {
  language: 'ru-RU' | 'en-US';
  setLanguage: React.Dispatch<React.SetStateAction<'ru-RU' | 'en-US'>>;
};

export default function LanguageSwitcher({ language, setLanguage }: LanguageSwitcherProps) {
  return (
    <button onClick={() => setLanguage(language === 'ru-RU' ? 'en-US' : 'ru-RU')}>
      {language === 'ru-RU' ? 'Сменить язык' : 'Change language'}
    </button>
  );
}
