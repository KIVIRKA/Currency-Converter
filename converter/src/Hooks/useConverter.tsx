import { fetchConverterData } from '../API/exchangeApi.tsx';
import { useState, useEffect } from 'react';

export type ConverterData = {
  result: string;
  base_code: string;
  conversion_fiat: Record<string, number>;
  conversion_crypto: Record<string, number>;
};

export function useConverter() {
  const [converterData, setConverterData] = useState<ConverterData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      console.log('Fetching converter data...');
      setLoading(true);
      setError(null);

      const fetchPromise = fetchConverterData('USD');

      fetchPromise
        .then((data) => setConverterData(data))
        .catch((err) => {
          console.error(err);
          setError('Не удалось загрузить данные.');
        })
        .finally(() => setLoading(false));
    };
    fetchData();

    const intervalId = setInterval(fetchData, 3600000);

    return () => clearInterval(intervalId);
  }, []);

  return { converterData, loading, error };
}
