import React from 'react';
import { formatCurrency } from '../Utils/formatCurrency';
import type { FormatMode } from '../Utils/formatCurrency';

type Props = {
  value: number;
  onChange: (val: number) => void;
  currencyCode: string;
  locale?: string;
  formatMode?: FormatMode;
};

export const CurrencyInput = ({
  value,
  onChange,
  currencyCode,
  locale = 'ru-RU',
  formatMode = 'auto',
}: Props) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;

    // Разрешаем вводить пустую строку, чтобы пользователь мог стирать поле
    if (!inputValue) {
      onChange(0);
      return;
    }

    // Убираем лишние нули слева (например "000123" -> "123")
    // и пробуем конвертировать в число
    const normalized = inputValue.replace(/^0+(?=\d)/, '');
    const newValue = Number(normalized);

    if (!isNaN(newValue)) {
      onChange(newValue);
    }
  };

  return (
    <div style={{ width: '100%' }}>
      <input
        className="number-input"
        style={{
          backgroundColor: 'white',
          marginTop: 20,
          height: 40,
          color: 'black',
          borderRadius: 15,
          textAlign: 'center',
          fontWeight: 'bold',
          width: '100%',
        }}
        type="number"
        value={value === 0 ? '' : value}
        onChange={handleChange}
      />
      <div
        style={{
          marginTop: 6,
          textAlign: 'center',
          color: '#666',
          fontSize: 14,
          userSelect: 'none',
        }}
      >
        {formatCurrency(value, currencyCode, locale, formatMode)}
      </div>
    </div>
  );
};
