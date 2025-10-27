import { useState, useMemo } from 'react';
import { CurrencySelect } from './Components/CurrencySelect';
import { CurrencyInput } from './Components/CurrencyInput';
import { useConverter } from './Hooks/useConverter';
import { useConversionLogic } from './Hooks/useConversionLogic';
import type { StylesConfig } from 'react-select';
import type { CurrencyOption } from './Types';
import { getCurrencyOptions } from './Utils/currencyOptions';
import { filterOption } from './Utils/filterOption';
import LanguageSwitcher from './Components/LanguageSwitcher';
import './App.css';

export const App = () => {
  const { converterData, loading, error } = useConverter();
  const [selectedCurrencyFirst, setSelectedCurrencyFirst] = useState<string>('USD');
  const [selectedCurrencySecond, setSelectedCurrencySecond] = useState<string>('RUB');
  const [language, setLanguage] = useState<'ru-RU' | 'en-US'>('ru-RU');

  const { inputFirst, inputSecond, setInputFirst, setInputSecond } = useConversionLogic(
    converterData,
    selectedCurrencyFirst,
    selectedCurrencySecond,
  );

  const options = useMemo(() => getCurrencyOptions(language), [language]);

  const customStyles: StylesConfig<CurrencyOption, false> = {
    control: (provider: any) => ({
      ...provider,
      minWidth: '300px',
      width: '500px',
      borderRadius: '15px',
      marginTop: '10px',
    }),
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '50px' }}>
      {error && <span>{error}</span>}
      {loading && <p>Loading...</p>}

      {!loading && converterData && (
        <>
          <div style={{ display: 'flex', alignItems: 'center', gap: '50px' }}>
            <label>
              {language === 'ru-RU' ? 'Валюта из' : 'Currency from'}
              <CurrencySelect
                value={selectedCurrencyFirst}
                onChange={setSelectedCurrencyFirst}
                options={options}
                customStyles={customStyles}
                filterOption={filterOption}
              />
              <CurrencyInput
                value={inputFirst}
                onChange={setInputFirst}
                currencyCode={selectedCurrencyFirst}
                locale="ru-RU"
                formatMode="auto"
              />
            </label>

            <span
              style={{
                fontWeight: 'bold',
                fontSize: '40px',
              }}
            >
              =
            </span>

            <label>
              {language === 'ru-RU' ? 'Валюта в' : 'Currency in'}
              <CurrencySelect
                value={selectedCurrencySecond}
                onChange={setSelectedCurrencySecond}
                options={options}
                customStyles={customStyles}
                filterOption={filterOption}
              />
              <CurrencyInput
                value={inputSecond}
                onChange={setInputSecond}
                currencyCode={selectedCurrencySecond}
                locale="ru-RU"
                formatMode="auto"
              />
            </label>
          </div>

          <LanguageSwitcher language={language} setLanguage={setLanguage} />
        </>
      )}
    </div>
  );
};

export default App;
