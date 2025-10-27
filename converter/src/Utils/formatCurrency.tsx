export type FormatMode = 'fiat' | 'crypto' | 'raw' | 'auto';

export const formatCurrency = (
  value: number,
  currency: string,
  locale: string = 'ru-RU',
  mode: FormatMode = 'auto',
): string => {
  const cryptoCurrencies = ['BTC', 'ETH', 'USDT'];
  const isCrypto = cryptoCurrencies.includes(currency.toUpperCase());
  const useCrypto = mode === 'crypto' || (mode === 'auto' && isCrypto);

  if (useCrypto) {
    // Форматируем число с 8 знаками, без знака $ (заменим $ на код крипты)
    return (
      new Intl.NumberFormat(locale, {
        minimumFractionDigits: 8,
        maximumFractionDigits: 8,
      }).format(value) +
      ' ' +
      currency.toUpperCase()
    );
  } else {
    // Для обычных валют просто форматируем валюту как есть
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      currencyDisplay: 'narrowSymbol',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  }
};
