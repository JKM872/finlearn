// NBP API client for currency exchange rates
// API documentation: https://api.nbp.pl/

export interface ExchangeRate {
  currency: string;
  code: string;
  mid: number;
}

export interface ExchangeRateTable {
  table: string;
  no: string;
  effectiveDate: string;
  rates: ExchangeRate[];
}

export interface CurrencyRateHistory {
  table: string;
  currency: string;
  code: string;
  rates: { effectiveDate: string; mid: number }[];
}

const NBP_API_BASE = "https://api.nbp.pl/api";

/**
 * Fetch current exchange rates from NBP API (Table A - main currencies)
 */
export async function getCurrentRates(): Promise<ExchangeRateTable> {
  const response = await fetch(`${NBP_API_BASE}/exchangerates/tables/A/?format=json`);
  if (!response.ok) {
    throw new Error("Failed to fetch exchange rates");
  }
  const data = await response.json();
  return data[0];
}

/**
 * Fetch exchange rate for specific currency
 */
export async function getCurrencyRate(code: string): Promise<ExchangeRate & { effectiveDate: string }> {
  const response = await fetch(
    `${NBP_API_BASE}/exchangerates/rates/A/${code}/?format=json`
  );
  if (!response.ok) {
    throw new Error(`Failed to fetch rate for ${code}`);
  }
  const data = await response.json();
  return {
    currency: data.currency,
    code: data.code,
    mid: data.rates[0].mid,
    effectiveDate: data.rates[0].effectiveDate,
  };
}

/**
 * Fetch historical rates for a currency
 */
export async function getCurrencyHistory(
  code: string,
  startDate: string,
  endDate: string
): Promise<CurrencyRateHistory> {
  const response = await fetch(
    `${NBP_API_BASE}/exchangerates/rates/A/${code}/${startDate}/${endDate}/?format=json`
  );
  if (!response.ok) {
    throw new Error(`Failed to fetch history for ${code}`);
  }
  return response.json();
}

/**
 * Fetch gold price from NBP
 */
export async function getGoldPrice(): Promise<{ date: string; price: number }> {
  const response = await fetch(`${NBP_API_BASE}/cenyzlota/?format=json`);
  if (!response.ok) {
    throw new Error("Failed to fetch gold price");
  }
  const data = await response.json();
  return {
    date: data[0].data,
    price: data[0].cena,
  };
}

/**
 * Convert currency amount
 */
export function convertCurrency(
  amount: number,
  fromRate: number,
  toRate: number
): number {
  // Convert to PLN first, then to target currency
  const inPLN = amount * fromRate;
  return inPLN / toRate;
}

/**
 * Popular currencies to display
 */
export const popularCurrencies = [
  { code: "EUR", name: "Euro", flag: "🇪🇺" },
  { code: "USD", name: "Dolar amerykański", flag: "🇺🇸" },
  { code: "GBP", name: "Funt brytyjski", flag: "🇬🇧" },
  { code: "CHF", name: "Frank szwajcarski", flag: "🇨🇭" },
  { code: "JPY", name: "Jen japoński", flag: "🇯🇵" },
  { code: "CZK", name: "Korona czeska", flag: "🇨🇿" },
  { code: "SEK", name: "Korona szwedzka", flag: "🇸🇪" },
  { code: "NOK", name: "Korona norweska", flag: "🇳🇴" },
  { code: "DKK", name: "Korona duńska", flag: "🇩🇰" },
  { code: "CAD", name: "Dolar kanadyjski", flag: "🇨🇦" },
  { code: "AUD", name: "Dolar australijski", flag: "🇦🇺" },
  { code: "CNY", name: "Yuan chiński", flag: "🇨🇳" },
];
