import { currencies } from '../Сonstants/currencies';
import type { CurrencyOption } from '../Types';

export const getCurrencyOptions = (language: 'ru-RU' | 'en-US'): CurrencyOption[] => [
  ...currencies.fiat.map((cur) => ({
    value: cur.code,
    label: (
      <div style={{ display: 'flex', alignItems: 'center', color: 'black' }}>
        <img src={cur.icon} alt={cur.code} style={{ width: 20, height: 20, marginRight: 8 }} />
        {cur.code} — {language === 'ru-RU' ? cur.nameRU : cur.nameEN}
      </div>
    ),
    searchText: `${cur.code} ${language === 'ru-RU' ? cur.nameRU : cur.nameEN}`.toLowerCase(),
  })),
  ...currencies.crypto.map((cur) => ({
    value: cur.code,
    label: (
      <div style={{ display: 'flex', alignItems: 'center', color: 'black' }}>
        <img src={cur.icon} alt={cur.code} style={{ width: 20, height: 20, marginRight: 8 }} />
        {cur.code} — {language === 'ru-RU' ? cur.nameRU : cur.nameEN}
      </div>
    ),
    searchText: `${cur.code} ${language === 'ru-RU' ? cur.nameRU : cur.nameEN}`.toLowerCase(),
  })),
];
