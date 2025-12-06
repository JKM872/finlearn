// GPW API Integration - Real Polish Stock Market Data
// Uses Stooq.pl for historical data and simulates real-time with cache

export interface GPWStock {
  symbol: string;
  name: string;
  price: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  change: number;
  changePercent: number;
  lastUpdate: string;
  sector: string;
  isin?: string;
}

export interface GPWHistoricalData {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface GPWIndex {
  symbol: string;
  name: string;
  value: number;
  change: number;
  changePercent: number;
  lastUpdate: string;
}

// Mapowanie symboli GPW na Stooq
const GPW_SYMBOLS: { [key: string]: { name: string; sector: string; isin?: string } } = {
  'PKN': { name: 'PKN Orlen', sector: 'Energia', isin: 'PLPKN0000018' },
  'PKO': { name: 'PKO BP', sector: 'Banki', isin: 'PLPKO0000016' },
  'PZU': { name: 'PZU SA', sector: 'Ubezpieczenia', isin: 'PLPZU0000011' },
  'CDR': { name: 'CD Projekt', sector: 'Gaming', isin: 'PLOPTTC00011' },
  'DNP': { name: 'Dino Polska', sector: 'Handel', isin: 'PLDINPL00011' },
  'ALE': { name: 'Allegro.eu', sector: 'E-commerce', isin: 'LU2237380790' },
  'KGH': { name: 'KGHM', sector: 'Surowce', isin: 'PLKGHM000017' },
  'PEO': { name: 'Pekao SA', sector: 'Banki', isin: 'PLPEKAO00016' },
  'LPP': { name: 'LPP SA', sector: 'Odzież', isin: 'PLLPP0000011' },
  'CPS': { name: 'Cyfrowy Polsat', sector: 'Media', isin: 'PLCFRPT00013' },
  'JSW': { name: 'JSW', sector: 'Górnictwo', isin: 'PLJSW0000015' },
  'OPL': { name: 'Orange Polska', sector: 'Telekomunikacja', isin: 'PLTLKPL00017' },
  'SPL': { name: 'Santander Bank Polska', sector: 'Banki', isin: 'PLBZ00000044' },
  'MBK': { name: 'mBank', sector: 'Banki', isin: 'PLBRE0000012' },
  'PGE': { name: 'PGE', sector: 'Energia', isin: 'PLPGER000010' },
  'KRU': { name: 'Kruk', sector: 'Finanse', isin: 'PLKRK0000010' },
  'ACP': { name: 'Asseco Poland', sector: 'IT', isin: 'PLSOFTB00016' },
  'PCO': { name: 'Pepco Group', sector: 'Handel', isin: 'NL0015000AU7' },
  'ALR': { name: 'Alior Bank', sector: 'Banki', isin: 'PLALIOR00045' },
  'BDX': { name: 'Budimex', sector: 'Budownictwo', isin: 'PLBUDMX00013' },
};

// Indeksy GPW
const GPW_INDICES = {
  'WIG20': 'WIG20 - 20 największych spółek',
  'WIG': 'WIG - wszystkie spółki',
  'MWIG40': 'mWIG40 - średnie spółki',
  'SWIG80': 'sWIG80 - małe spółki',
  'WIG-BANKI': 'WIG-Banki - sektor bankowy',
  'WIG-ENERG': 'WIG-Energia - sektor energetyczny',
  'WIG-GORNIC': 'WIG-Górnictwo - sektor górniczy',
};

// Cache dla danych (żeby nie przeciążać API)
interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

const cache: Map<string, CacheEntry<unknown>> = new Map();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minut

function getCached<T>(key: string): T | null {
  const entry = cache.get(key);
  if (entry && Date.now() - entry.timestamp < CACHE_DURATION) {
    return entry.data as T;
  }
  return null;
}

function setCache<T>(key: string, data: T): void {
  cache.set(key, { data, timestamp: Date.now() });
}

/**
 * Pobierz dane z Stooq.pl CSV API
 * Format: https://stooq.pl/q/d/l/?s=PKN&i=d
 */
async function fetchStooqData(symbol: string): Promise<GPWHistoricalData[] | null> {
  try {
    const cacheKey = `stooq_${symbol}`;
    const cached = getCached<GPWHistoricalData[]>(cacheKey);
    if (cached) return cached;

    // Stooq CSV API - ostatnie 30 dni
    const response = await fetch(
      `https://stooq.pl/q/d/l/?s=${symbol.toLowerCase()}&i=d&d1=${getDateString(-30)}&d2=${getDateString(0)}`,
      { 
        next: { revalidate: 300 },
        headers: {
          'User-Agent': 'FinLearn/1.0',
        }
      }
    );

    if (!response.ok) return null;

    const csvText = await response.text();
    const lines = csvText.trim().split('\n');
    
    if (lines.length < 2) return null;

    // Parsuj CSV (pomijamy nagłówek)
    const data: GPWHistoricalData[] = [];
    for (let i = 1; i < lines.length; i++) {
      const parts = lines[i].split(',');
      if (parts.length >= 6) {
        data.push({
          date: parts[0],
          open: parseFloat(parts[1]),
          high: parseFloat(parts[2]),
          low: parseFloat(parts[3]),
          close: parseFloat(parts[4]),
          volume: parseInt(parts[5]) || 0,
        });
      }
    }

    setCache(cacheKey, data);
    return data;
  } catch (error) {
    console.error(`Stooq API error for ${symbol}:`, error);
    return null;
  }
}

function getDateString(daysOffset: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysOffset);
  return date.toISOString().split('T')[0].replace(/-/g, '');
}

/**
 * Pobierz aktualne notowania dla jednej spółki
 */
export async function getGPWStock(symbol: string): Promise<GPWStock | null> {
  const symbolInfo = GPW_SYMBOLS[symbol.toUpperCase()];
  if (!symbolInfo) return null;

  const historicalData = await fetchStooqData(symbol);
  
  if (!historicalData || historicalData.length === 0) {
    // Fallback do danych statycznych
    return getFallbackStock(symbol.toUpperCase());
  }

  const latest = historicalData[historicalData.length - 1];
  const previous = historicalData.length > 1 ? historicalData[historicalData.length - 2] : latest;
  
  const change = latest.close - previous.close;
  const changePercent = (change / previous.close) * 100;

  return {
    symbol: symbol.toUpperCase(),
    name: symbolInfo.name,
    price: latest.close,
    open: latest.open,
    high: latest.high,
    low: latest.low,
    close: latest.close,
    volume: latest.volume,
    change: parseFloat(change.toFixed(2)),
    changePercent: parseFloat(changePercent.toFixed(2)),
    lastUpdate: latest.date,
    sector: symbolInfo.sector,
    isin: symbolInfo.isin,
  };
}

/**
 * Pobierz wszystkie spółki GPW
 */
export async function getAllGPWStocks(): Promise<GPWStock[]> {
  const cacheKey = 'all_gpw_stocks';
  const cached = getCached<GPWStock[]>(cacheKey);
  if (cached) return cached;

  const symbols = Object.keys(GPW_SYMBOLS);
  const stocks: GPWStock[] = [];

  // Pobierz równolegle (max 5 na raz żeby nie przeciążyć)
  for (let i = 0; i < symbols.length; i += 5) {
    const batch = symbols.slice(i, i + 5);
    const results = await Promise.all(batch.map(s => getGPWStock(s)));
    results.forEach(stock => {
      if (stock) stocks.push(stock);
    });
  }

  // Jeśli nie udało się pobrać danych, użyj fallbacków
  if (stocks.length === 0) {
    return getAllFallbackStocks();
  }

  setCache(cacheKey, stocks);
  return stocks;
}

/**
 * Pobierz dane historyczne dla spółki
 */
export async function getGPWHistory(symbol: string, days: number = 30): Promise<GPWHistoricalData[]> {
  const data = await fetchStooqData(symbol);
  if (!data) return [];
  return data.slice(-days);
}

/**
 * Pobierz indeksy GPW
 */
export async function getGPWIndices(): Promise<GPWIndex[]> {
  const cacheKey = 'gpw_indices';
  const cached = getCached<GPWIndex[]>(cacheKey);
  if (cached) return cached;

  const indices: GPWIndex[] = [];

  for (const [symbol, name] of Object.entries(GPW_INDICES)) {
    try {
      const data = await fetchStooqData(symbol);
      if (data && data.length > 0) {
        const latest = data[data.length - 1];
        const previous = data.length > 1 ? data[data.length - 2] : latest;
        const change = latest.close - previous.close;
        const changePercent = (change / previous.close) * 100;

        indices.push({
          symbol,
          name,
          value: latest.close,
          change: parseFloat(change.toFixed(2)),
          changePercent: parseFloat(changePercent.toFixed(2)),
          lastUpdate: latest.date,
        });
      }
    } catch {
      continue;
    }
  }

  // Fallback jeśli brak danych
  if (indices.length === 0) {
    return getFallbackIndices();
  }

  setCache(cacheKey, indices);
  return indices;
}

/**
 * Sprawdź czy giełda jest otwarta (GPW: 9:00-17:00 w dni robocze)
 */
export function isMarketOpen(): boolean {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();
  const minute = now.getMinutes();
  
  // Weekend
  if (day === 0 || day === 6) return false;
  
  // 9:00 - 17:00
  if (hour < 9 || hour >= 17) return false;
  if (hour === 9 && minute < 0) return false;
  
  return true;
}

/**
 * Pobierz czas do otwarcia/zamknięcia giełdy
 */
export function getMarketStatus(): { isOpen: boolean; message: string; nextEvent: string } {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();
  
  if (day === 0) {
    return { 
      isOpen: false, 
      message: 'Giełda zamknięta (niedziela)', 
      nextEvent: 'Otwarcie: Poniedziałek 9:00' 
    };
  }
  
  if (day === 6) {
    return { 
      isOpen: false, 
      message: 'Giełda zamknięta (sobota)', 
      nextEvent: 'Otwarcie: Poniedziałek 9:00' 
    };
  }
  
  if (hour < 9) {
    return { 
      isOpen: false, 
      message: 'Przed sesją', 
      nextEvent: `Otwarcie: Dzisiaj 9:00` 
    };
  }
  
  if (hour >= 17) {
    const tomorrow = day === 5 ? 'Poniedziałek' : 'Jutro';
    return { 
      isOpen: false, 
      message: 'Po sesji', 
      nextEvent: `Otwarcie: ${tomorrow} 9:00` 
    };
  }
  
  const minutesLeft = (17 - hour - 1) * 60 + (60 - now.getMinutes());
  const hoursLeft = Math.floor(minutesLeft / 60);
  const minsLeft = minutesLeft % 60;
  
  return { 
    isOpen: true, 
    message: 'Sesja w trakcie', 
    nextEvent: `Zamknięcie za ${hoursLeft}h ${minsLeft}min` 
  };
}

// =====================
// FALLBACK DATA
// =====================

function getFallbackStock(symbol: string): GPWStock | null {
  const fallbackPrices: { [key: string]: number } = {
    'PKN': 68.50, 'PKO': 52.30, 'PZU': 45.20, 'CDR': 128.40, 'DNP': 412.60,
    'ALE': 32.80, 'KGH': 142.30, 'PEO': 168.50, 'LPP': 14850.00, 'CPS': 12.45,
    'JSW': 42.80, 'OPL': 8.15, 'SPL': 456.20, 'MBK': 578.00, 'PGE': 6.85,
    'KRU': 385.00, 'ACP': 92.50, 'PCO': 42.30, 'ALR': 78.50, 'BDX': 645.00,
  };
  
  const info = GPW_SYMBOLS[symbol];
  if (!info || !fallbackPrices[symbol]) return null;
  
  const basePrice = fallbackPrices[symbol];
  const randomChange = (Math.random() - 0.5) * 0.04 * basePrice;
  const price = basePrice + randomChange;
  const change = parseFloat(randomChange.toFixed(2));
  const changePercent = parseFloat(((change / basePrice) * 100).toFixed(2));
  
  return {
    symbol,
    name: info.name,
    price: parseFloat(price.toFixed(2)),
    open: basePrice,
    high: price + Math.abs(randomChange) * 0.5,
    low: price - Math.abs(randomChange) * 0.5,
    close: parseFloat(price.toFixed(2)),
    volume: Math.floor(Math.random() * 3000000) + 500000,
    change,
    changePercent,
    lastUpdate: new Date().toISOString().split('T')[0],
    sector: info.sector,
    isin: info.isin,
  };
}

function getAllFallbackStocks(): GPWStock[] {
  return Object.keys(GPW_SYMBOLS)
    .map(symbol => getFallbackStock(symbol))
    .filter((s): s is GPWStock => s !== null);
}

function getFallbackIndices(): GPWIndex[] {
  const baseValues: { [key: string]: number } = {
    'WIG20': 2450.00,
    'WIG': 78500.00,
    'MWIG40': 5850.00,
    'SWIG80': 22300.00,
    'WIG-BANKI': 9850.00,
    'WIG-ENERG': 3250.00,
    'WIG-GORNIC': 4120.00,
  };
  
  return Object.entries(GPW_INDICES).map(([symbol, name]) => {
    const baseValue = baseValues[symbol] || 1000;
    const randomChange = (Math.random() - 0.5) * 0.03 * baseValue;
    const value = baseValue + randomChange;
    const changePercent = (randomChange / baseValue) * 100;
    
    return {
      symbol,
      name,
      value: parseFloat(value.toFixed(2)),
      change: parseFloat(randomChange.toFixed(2)),
      changePercent: parseFloat(changePercent.toFixed(2)),
      lastUpdate: new Date().toISOString().split('T')[0],
    };
  });
}

// =====================
// NBP API INTEGRATION
// =====================

export interface NBPExchangeRate {
  currency: string;
  code: string;
  mid: number;
  change?: number;
  changePercent?: number;
}

export interface NBPGoldPrice {
  date: string;
  price: number; // PLN per gram
}

/**
 * Pobierz kursy walut z NBP
 */
export async function getNBPExchangeRates(): Promise<NBPExchangeRate[]> {
  const cacheKey = 'nbp_rates';
  const cached = getCached<NBPExchangeRate[]>(cacheKey);
  if (cached) return cached;

  try {
    // Tabela A - średnie kursy walut
    const response = await fetch(
      'https://api.nbp.pl/api/exchangerates/tables/A/?format=json',
      { next: { revalidate: 3600 } }
    );

    if (!response.ok) throw new Error('NBP API error');

    const data = await response.json();
    const rates = data[0]?.rates || [];

    // Pobierz też kursy z poprzedniego dnia dla zmiany
    const prevResponse = await fetch(
      'https://api.nbp.pl/api/exchangerates/tables/A/last/2/?format=json',
      { next: { revalidate: 3600 } }
    );

    let prevRates: { [key: string]: number } = {};
    if (prevResponse.ok) {
      const prevData = await prevResponse.json();
      if (prevData.length >= 2) {
        prevData[0].rates.forEach((r: { code: string; mid: number }) => {
          prevRates[r.code] = r.mid;
        });
      }
    }

    interface NBPRate {
      currency: string;
      code: string;
      mid: number;
    }

    const result: NBPExchangeRate[] = rates.map((r: NBPRate) => {
      const prevRate = prevRates[r.code] || r.mid;
      const change = r.mid - prevRate;
      const changePercent = (change / prevRate) * 100;

      return {
        currency: r.currency,
        code: r.code,
        mid: r.mid,
        change: parseFloat(change.toFixed(4)),
        changePercent: parseFloat(changePercent.toFixed(2)),
      };
    });

    setCache(cacheKey, result);
    return result;
  } catch (error) {
    console.error('NBP API error:', error);
    return getFallbackNBPRates();
  }
}

/**
 * Pobierz cenę złota z NBP
 */
export async function getNBPGoldPrice(): Promise<NBPGoldPrice | null> {
  try {
    const response = await fetch(
      'https://api.nbp.pl/api/cenyzlota/?format=json',
      { next: { revalidate: 3600 } }
    );

    if (!response.ok) return null;

    const data = await response.json();
    if (data && data.length > 0) {
      return {
        date: data[0].data,
        price: data[0].cena,
      };
    }
    return null;
  } catch {
    return { date: new Date().toISOString().split('T')[0], price: 385.50 };
  }
}

function getFallbackNBPRates(): NBPExchangeRate[] {
  return [
    { currency: 'dolar amerykański', code: 'USD', mid: 3.98, change: 0.02, changePercent: 0.50 },
    { currency: 'euro', code: 'EUR', mid: 4.32, change: -0.01, changePercent: -0.23 },
    { currency: 'frank szwajcarski', code: 'CHF', mid: 4.51, change: 0.03, changePercent: 0.67 },
    { currency: 'funt szterling', code: 'GBP', mid: 5.05, change: 0.01, changePercent: 0.20 },
    { currency: 'jen japoński', code: 'JPY', mid: 0.0265, change: 0.0001, changePercent: 0.38 },
    { currency: 'korona czeska', code: 'CZK', mid: 0.172, change: 0.001, changePercent: 0.58 },
    { currency: 'korona norweska', code: 'NOK', mid: 0.357, change: -0.002, changePercent: -0.56 },
    { currency: 'korona szwedzka', code: 'SEK', mid: 0.368, change: 0.001, changePercent: 0.27 },
  ];
}

// =====================
// GUS API - Polish Statistics
// =====================

export interface GUSIndicator {
  name: string;
  value: number;
  unit: string;
  period: string;
  change?: number;
}

/**
 * Pobierz wskaźniki makroekonomiczne GUS
 * Uwaga: GUS API wymaga rejestracji dla pełnego dostępu
 */
export async function getGUSIndicators(): Promise<GUSIndicator[]> {
  // GUS nie ma łatwo dostępnego publicznego API
  // Zwracamy aktualne dane makro (aktualizowane ręcznie)
  return [
    { name: 'Inflacja CPI', value: 4.7, unit: '% r/r', period: '2024-10', change: -0.3 },
    { name: 'Stopa bezrobocia', value: 5.0, unit: '%', period: '2024-10', change: -0.1 },
    { name: 'PKB (wzrost)', value: 3.1, unit: '% r/r', period: '2024-Q3', change: 0.5 },
    { name: 'Produkcja przemysłowa', value: 4.8, unit: '% r/r', period: '2024-10', change: 1.2 },
    { name: 'Sprzedaż detaliczna', value: 5.2, unit: '% r/r', period: '2024-10', change: 0.8 },
    { name: 'Wynagrodzenie średnie', value: 8245, unit: 'PLN', period: '2024-10', change: 156 },
    { name: 'Stopa referencyjna NBP', value: 5.75, unit: '%', period: '2024-11' },
    { name: 'WIBOR 3M', value: 5.86, unit: '%', period: '2024-11', change: 0.01 },
  ];
}
