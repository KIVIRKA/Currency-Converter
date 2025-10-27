import { useEffect, useState } from 'react';
import type { ConverterData } from '../Hooks/useConverter';
import { getRate } from '../Utils/currencyUtils';

export function useConversionLogic(
  converterData: ConverterData | null,
  selectedCurrencyFirst: string,
  selectedCurrencySecond: string,
) {
  const [inputFirst, setInputFirst] = useState<number>(0);
  const [inputSecond, setInputSecond] = useState<number>(0);
  const [activeField, setActiveField] = useState<'first' | 'second'>('first');

  useEffect(() => {
    if (!converterData) return;

    const rateFrom = getRate(converterData, selectedCurrencyFirst);
    const rateTo = getRate(converterData, selectedCurrencySecond);

    if (activeField === 'first') {
      const result = inputFirst * (rateFrom / rateTo);
      setInputSecond(Number.isFinite(result) ? result : 0);
    } else {
      const result = inputSecond * (rateTo / rateFrom);
      setInputFirst(Number.isFinite(result) ? result : 0);
    }
  }, [
    inputFirst,
    inputSecond,
    selectedCurrencyFirst,
    selectedCurrencySecond,
    activeField,
    converterData,
  ]);

  return {
    inputFirst,
    inputSecond,
    setInputFirst: (val: number) => {
      setInputFirst(val);
      setActiveField('first');
    },
    setInputSecond: (val: number) => {
      setInputSecond(val);
      setActiveField('second');
    },
  };
}
