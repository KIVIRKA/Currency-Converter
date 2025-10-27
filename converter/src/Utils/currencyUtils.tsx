import type { ConverterData } from '../Hooks/useConverter';

export const getRate = (converterData: ConverterData, currency: string): number => {
  const allRates = { ...converterData.conversion_fiat, ...converterData.conversion_crypto };
  return allRates[currency] ?? 1;
};
