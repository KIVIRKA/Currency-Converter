import type { ConverterData } from '../Hooks/useConverter';

const BASE_URL = 'https://v6.exchangerate-api.com/v6/';
const API_KEY = 'a03bb687614bfc3e2a37ae30';
const COINGECKO_URL = 'https://api.coingecko.com/api/v3/simple/price';

type URLParams = {
  base_code: string;
};

const buildUrl = (params: URLParams): string => {
  const baseCode = params.base_code;
  return `${BASE_URL}${API_KEY}/latest/${baseCode}`;
};

const fetchConverter = async (params: URLParams): Promise<ConverterData> => {
  const url = buildUrl(params);
  const response = await fetch(url);

  if (!response.ok) {
    console.error(`Fetch error for ${response.status} ${response.statusText}`);
    throw new Error(response.statusText);
  }

  const data = await response.json();
  //
  // 🔁 Преобразуем фиат: из "сколько валюты за 1 USD" в "сколько USD за 1 валюту"
  const invertedFiatRates: Record<string, number> = {};
  Object.entries(data.conversion_rates).forEach(([code, value]) => {
    if (code === 'USD') {
      invertedFiatRates[code] = 1; // 1 USD = 1 USD
    } else {
      invertedFiatRates[code] = value ? 0 : 1 / value;
    }
  });
  //
  return {
    result: data.result,
    base_code: 'USD',
    conversion_fiat: invertedFiatRates,
    conversion_crypto: {},
  };
};

const fetchCryptoRates = async (): Promise<ConverterData> => {
  const url = `${COINGECKO_URL}?ids=bitcoin,ethereum,tether&vs_currencies=usd`;
  const response = await fetch(url);

  if (!response.ok) {
    console.error(`Fetch error for ${response.status} ${response.statusText}`);
    throw new Error(response.statusText);
  }

  const data = await response.json();

  const conversion_rates: Record<string, number> = {
    BTC: data.bitcoin.usd || 0,
    ETH: data.ethereum.usd || 0,
    USDT: data.tether.usd || 0,
  };

  return {
    result: 'success',
    base_code: 'USD',
    conversion_fiat: {},
    conversion_crypto: conversion_rates,
  } as ConverterData;
};

export const fetchConverterData = async (base_code: string): Promise<ConverterData> => {
  const [fiatData, cryptoData] = await Promise.all([
    fetchConverter({ base_code }),
    fetchCryptoRates(),
  ]);

  return {
    result: fiatData.result,
    base_code: 'USD',
    conversion_fiat: fiatData.conversion_fiat,
    conversion_crypto: cryptoData.conversion_crypto,
  };
};
