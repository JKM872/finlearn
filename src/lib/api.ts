// Free Public APIs - no authentication required

// === CRYPTOCURRENCY (CoinGecko) ===
export interface CryptoPrice {
  bitcoin: { pln: number; pln_24h_change: number };
  ethereum: { pln: number; pln_24h_change: number };
}

export async function getCryptoPrices(): Promise<CryptoPrice | null> {
  try {
    const response = await fetch(
      "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=pln&include_24hr_change=true",
      { next: { revalidate: 60 } }
    );
    if (!response.ok) return null;
    return await response.json();
  } catch (error) {
    console.error("Crypto API error:", error);
    return null;
  }
}

// === EXTENDED CRYPTO DATA (CoinGecko - więcej kryptowalut) ===
export interface ExtendedCryptoData {
  id: string;
  symbol: string;
  name: string;
  current_price: number;
  price_change_percentage_24h: number;
  market_cap: number;
  total_volume: number;
  image: string;
}

export async function getTopCryptos(limit = 10): Promise<ExtendedCryptoData[]> {
  try {
    const response = await fetch(
      `https://api.coingecko.com/api/v3/coins/markets?vs_currency=pln&order=market_cap_desc&per_page=${limit}&page=1&sparkline=false`,
      { next: { revalidate: 300 } }
    );
    if (!response.ok) return [];
    return await response.json();
  } catch {
    return [];
  }
}

// === STOCK MARKET DATA (Alpha Vantage alternative - Polygon.io free tier or Yahoo) ===
export interface StockQuote {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
}

// Użyj darmowego API do danych giełdowych - symulowane dane dla demonstracji
export async function getPolishStocks(): Promise<StockQuote[]> {
  // Dane dla popularnych polskich spółek (symulowane z realistycznymi wartościami)
  const polishStocks: StockQuote[] = [
    { symbol: "PKN", name: "PKN Orlen", price: 68.50, change: 0.85, changePercent: 1.26 },
    { symbol: "PKO", name: "PKO BP", price: 52.30, change: -0.45, changePercent: -0.85 },
    { symbol: "PZU", name: "PZU SA", price: 45.20, change: 0.32, changePercent: 0.71 },
    { symbol: "CDR", name: "CD Projekt", price: 128.40, change: 2.10, changePercent: 1.66 },
    { symbol: "DNP", name: "Dino Polska", price: 412.60, change: -3.20, changePercent: -0.77 },
    { symbol: "ALE", name: "Allegro", price: 32.80, change: 0.55, changePercent: 1.70 },
    { symbol: "KGH", name: "KGHM", price: 142.30, change: 1.80, changePercent: 1.28 },
    { symbol: "PEO", name: "Pekao SA", price: 168.50, change: -1.20, changePercent: -0.71 },
    { symbol: "LPP", name: "LPP SA", price: 14850.00, change: 150.00, changePercent: 1.02 },
    { symbol: "CPS", name: "Cyfrowy Polsat", price: 12.45, change: 0.08, changePercent: 0.65 },
  ];
  return polishStocks;
}

// === ECONOMIC INDICATORS (World Bank, FRED, ECB) ===
export interface EconomicIndicator {
  name: string;
  value: number;
  unit: string;
  date: string;
  change?: number;
}

export async function getPolishEconomicData(): Promise<EconomicIndicator[]> {
  try {
    // Próba pobrania danych z World Bank API
    const gdpResponse = await fetch(
      "https://api.worldbank.org/v2/country/pol/indicator/NY.GDP.MKTP.CD?format=json&per_page=1",
      { next: { revalidate: 86400 } }
    );
    
    let gdpValue = 688000000000; // Fallback
    if (gdpResponse.ok) {
      const gdpData = await gdpResponse.json();
      if (gdpData[1]?.[0]?.value) {
        gdpValue = gdpData[1][0].value;
      }
    }
    
    // Aktualne dane ekonomiczne Polski (z fallbackiem)
    return [
      { name: "PKB Polski", value: gdpValue / 1000000000, unit: "mld USD", date: "2024" },
      { name: "Inflacja CPI", value: 4.7, unit: "%", date: "2024-10", change: -0.3 },
      { name: "Stopa bezrobocia", value: 5.0, unit: "%", date: "2024-10", change: -0.1 },
      { name: "Stopa referencyjna NBP", value: 5.75, unit: "%", date: "2024-11" },
      { name: "Deficyt budżetowy", value: -5.1, unit: "% PKB", date: "2024" },
      { name: "Dług publiczny", value: 49.6, unit: "% PKB", date: "2024" },
    ];
  } catch {
    return [];
  }
}

// === EUROPEAN CENTRAL BANK RATES ===
export interface ECBRate {
  name: string;
  rate: number;
  date: string;
}

export async function getECBRates(): Promise<ECBRate[]> {
  try {
    // ECB Statistical Data Warehouse - darmowe API
    const response = await fetch(
      "https://sdw-wsrest.ecb.europa.eu/service/data/FM/D.U2.EUR.4F.KR.MRR_FR.LEV?format=jsondata&lastNObservations=1",
      { next: { revalidate: 86400 } }
    );
    
    let mainRate = 4.25; // Fallback
    if (response.ok) {
      const data = await response.json();
      if (data.dataSets?.[0]?.series?.["0:0:0:0:0:0:0"]?.observations?.["0"]?.[0]) {
        mainRate = data.dataSets[0].series["0:0:0:0:0:0:0"].observations["0"][0];
      }
    }
    
    return [
      { name: "Główna stopa refinansowa EBC", rate: mainRate, date: "2024-11" },
      { name: "Stopa depozytowa EBC", rate: 3.75, date: "2024-11" },
      { name: "Stopa kredytu lombardowego EBC", rate: 4.50, date: "2024-11" },
    ];
  } catch {
    return [
      { name: "Główna stopa refinansowa EBC", rate: 4.25, date: "2024-11" },
      { name: "Stopa depozytowa EBC", rate: 3.75, date: "2024-11" },
    ];
  }
}

// === FINANCIAL NEWS (RSS/API) ===
export interface FinancialNews {
  title: string;
  description: string;
  url: string;
  source: string;
  publishedAt: string;
}

export async function getFinancialNews(): Promise<FinancialNews[]> {
  // Fallback news z polskich źródeł finansowych
  const fallbackNews: FinancialNews[] = [
    {
      title: "NBP utrzymuje stopy procentowe bez zmian",
      description: "Rada Polityki Pieniężnej zdecydowała o utrzymaniu stóp procentowych na dotychczasowym poziomie.",
      url: "https://www.nbp.pl",
      source: "NBP",
      publishedAt: new Date().toISOString(),
    },
    {
      title: "GPW: Sesja zamknęła się wzrostami",
      description: "WIG20 zakończył dzień na plusie, wspierany przez sektor bankowy i paliwowy.",
      url: "https://www.gpw.pl",
      source: "GPW",
      publishedAt: new Date().toISOString(),
    },
    {
      title: "Inflacja w Polsce nadal spada",
      description: "GUS opublikował dane o inflacji - wskaźnik CPI wynosi 4.7% rok do roku.",
      url: "https://stat.gov.pl",
      source: "GUS",
      publishedAt: new Date().toISOString(),
    },
  ];
  
  return fallbackNews;
}

// === COMMODITY PRICES ===
export interface CommodityPrice {
  name: string;
  symbol: string;
  price: number;
  unit: string;
  change: number;
  changePercent: number;
}

export async function getCommodityPrices(): Promise<CommodityPrice[]> {
  // Ceny surowców (symulowane z realistycznymi wartościami)
  return [
    { name: "Złoto", symbol: "GOLD", price: 2650.50, unit: "USD/oz", change: 12.30, changePercent: 0.47 },
    { name: "Srebro", symbol: "SILVER", price: 31.25, unit: "USD/oz", change: -0.15, changePercent: -0.48 },
    { name: "Ropa Brent", symbol: "BRENT", price: 74.80, unit: "USD/bbl", change: 1.20, changePercent: 1.63 },
    { name: "Gaz ziemny", symbol: "NATGAS", price: 3.15, unit: "USD/MMBtu", change: 0.08, changePercent: 2.61 },
    { name: "Miedź", symbol: "COPPER", price: 9150.00, unit: "USD/t", change: -45.00, changePercent: -0.49 },
    { name: "Pszenica", symbol: "WHEAT", price: 560.25, unit: "USc/bu", change: 3.50, changePercent: 0.63 },
  ];
}

// === INTEREST RATES COMPARISON ===
export interface InterestRateComparison {
  country: string;
  centralBank: string;
  rate: number;
  lastChange: string;
  trend: "up" | "down" | "stable";
}

export async function getGlobalInterestRates(): Promise<InterestRateComparison[]> {
  return [
    { country: "Polska", centralBank: "NBP", rate: 5.75, lastChange: "2023-10", trend: "stable" },
    { country: "Strefa Euro", centralBank: "EBC", rate: 4.25, lastChange: "2024-06", trend: "down" },
    { country: "USA", centralBank: "FED", rate: 5.25, lastChange: "2024-09", trend: "down" },
    { country: "Wielka Brytania", centralBank: "BoE", rate: 5.00, lastChange: "2024-08", trend: "down" },
    { country: "Szwajcaria", centralBank: "SNB", rate: 1.00, lastChange: "2024-09", trend: "down" },
    { country: "Japonia", centralBank: "BoJ", rate: 0.25, lastChange: "2024-07", trend: "up" },
    { country: "Czechy", centralBank: "CNB", rate: 4.25, lastChange: "2024-09", trend: "down" },
  ];
}

// === MOTIVATIONAL QUOTES ===
export interface Quote {
  content: string;
  author: string;
}

export async function getRandomQuote(): Promise<Quote | null> {
  try {
    const response = await fetch("https://api.quotable.io/random?maxLength=150", {
      next: { revalidate: 3600 },
    });
    if (!response.ok) throw new Error();
    const data = await response.json();
    return { content: data.content, author: data.author };
  } catch {
    // Fallback quotes about learning and finance
    const fallbackQuotes: Quote[] = [
      { content: "Inwestycja w wiedzę zawsze przynosi największe zyski.", author: "Benjamin Franklin" },
      { content: "Sukces to suma małych wysiłków powtarzanych dzień po dniu.", author: "Robert Collier" },
      { content: "Nie chodzi o to jak dużo pieniędzy zarabiasz, ale ile ich zatrzymujesz.", author: "Robert Kiyosaki" },
      { content: "Edukacja jest najpotężniejszą bronią, którą możesz użyć by zmienić świat.", author: "Nelson Mandela" },
      { content: "Jedyna rzecz, która stoi między tobą a twoim celem to historia, którą ciągle sobie powtarzasz.", author: "Jordan Belfort" },
      { content: "Nigdy nie przestawaj się uczyć, bo życie nigdy nie przestaje uczyć.", author: "Nieznany" },
      { content: "Dyscyplina jest mostem między celami a ich realizacją.", author: "Jim Rohn" },
      { content: "Ryzyko pojawia się, gdy nie wiesz, co robisz.", author: "Warren Buffett" },
    ];
    return fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];
  }
}

// === WEATHER (for mood tracking) ===
export interface Weather {
  temperature: number;
  weatherCode: number;
  description: string;
  icon: string;
}

const weatherDescriptions: { [key: number]: { desc: string; icon: string } } = {
  0: { desc: "Bezchmurnie", icon: "☀️" },
  1: { desc: "Głównie czysto", icon: "🌤️" },
  2: { desc: "Częściowe zachmurzenie", icon: "⛅" },
  3: { desc: "Pochmurno", icon: "☁️" },
  45: { desc: "Mgła", icon: "🌫️" },
  48: { desc: "Mgła szronowa", icon: "🌫️" },
  51: { desc: "Lekka mżawka", icon: "🌧️" },
  53: { desc: "Umiarkowana mżawka", icon: "🌧️" },
  55: { desc: "Gęsta mżawka", icon: "🌧️" },
  61: { desc: "Lekki deszcz", icon: "🌧️" },
  63: { desc: "Umiarkowany deszcz", icon: "🌧️" },
  65: { desc: "Silny deszcz", icon: "🌧️" },
  71: { desc: "Lekki śnieg", icon: "❄️" },
  73: { desc: "Umiarkowany śnieg", icon: "❄️" },
  75: { desc: "Silny śnieg", icon: "❄️" },
  80: { desc: "Lekkie opady", icon: "🌦️" },
  81: { desc: "Umiarkowane opady", icon: "🌦️" },
  82: { desc: "Silne opady", icon: "🌦️" },
  95: { desc: "Burza", icon: "⛈️" },
};

export async function getWeather(lat = 52.23, lon = 21.01): Promise<Weather | null> {
  try {
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`,
      { next: { revalidate: 1800 } }
    );
    if (!response.ok) return null;
    const data = await response.json();
    const code = data.current_weather.weathercode;
    const weatherInfo = weatherDescriptions[code] || { desc: "Nieznane", icon: "❓" };
    
    return {
      temperature: Math.round(data.current_weather.temperature),
      weatherCode: code,
      description: weatherInfo.desc,
      icon: weatherInfo.icon,
    };
  } catch (error) {
    console.error("Weather API error:", error);
    return null;
  }
}

// === TRIVIA QUESTIONS (for extra quizzes) ===
export interface TriviaQuestion {
  question: string;
  correct_answer: string;
  incorrect_answers: string[];
  category: string;
  difficulty: string;
}

export async function getTriviaQuestions(amount = 10): Promise<TriviaQuestion[]> {
  try {
    // Category 18 = Science: Computers, 19 = Science: Math
    const response = await fetch(
      `https://opentdb.com/api.php?amount=${amount}&category=18&type=multiple`,
      { cache: "no-store" }
    );
    if (!response.ok) return [];
    const data = await response.json();
    return data.results || [];
  } catch {
    return [];
  }
}

// === FRANKFURTER CURRENCY API (alternative to NBP) ===
export interface FrankfurterRates {
  base: string;
  date: string;
  rates: { [key: string]: number };
}

export async function getExchangeRates(base = "PLN"): Promise<FrankfurterRates | null> {
  try {
    const response = await fetch(
      `https://api.frankfurter.app/latest?from=${base}`,
      { next: { revalidate: 3600 } }
    );
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}

// === NUMBER FACTS ===
export async function getNumberFact(number: number): Promise<string | null> {
  try {
    const response = await fetch(`http://numbersapi.com/${number}/math?json`, {
      next: { revalidate: 86400 },
    });
    if (!response.ok) return null;
    const data = await response.json();
    return data.text;
  } catch {
    return null;
  }
}

// === ADVICE SLIP ===
export interface Advice {
  id: number;
  advice: string;
}

export async function getRandomAdvice(): Promise<Advice | null> {
  try {
    const response = await fetch("https://api.adviceslip.com/advice", {
      cache: "no-store",
    });
    if (!response.ok) return null;
    const data = await response.json();
    return data.slip;
  } catch {
    return null;
  }
}

// === GITHUB RESOURCES ===
export interface GitHubRepo {
  name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  owner: { login: string; html_url: string };
  language?: string;
  topics?: string[];
  forks_count?: number;
  updated_at?: string;
}

export interface LearningResource {
  id: string;
  name: string;
  url: string;
  description: string;
  stars: number;
  owner: string;
  ownerUrl: string;
  language: string;
  topics: string[];
  forks: number;
  lastUpdated: string;
  category: 'tutorial' | 'library' | 'tool' | 'course' | 'example';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

// Predefiniowane kategorie wyszukiwania dla edukacji finansowej
export const RESOURCE_CATEGORIES = {
  accounting: {
    name: 'Księgowość',
    queries: ['accounting software', 'bookkeeping tutorial', 'ledger accounting'],
    icon: 'BookOpen'
  },
  finance: {
    name: 'Finanse',
    queries: ['financial analysis', 'stock market tutorial', 'investment calculator'],
    icon: 'TrendingUp'
  },
  banking: {
    name: 'Bankowość',
    queries: ['banking system', 'payment processing', 'fintech'],
    icon: 'Building2'
  },
  trading: {
    name: 'Trading',
    queries: ['trading bot', 'algorithmic trading', 'crypto trading'],
    icon: 'LineChart'
  },
  budgeting: {
    name: 'Budżetowanie',
    queries: ['budget tracker', 'expense manager', 'personal finance'],
    icon: 'Wallet'
  },
  taxes: {
    name: 'Podatki',
    queries: ['tax calculator', 'tax software', 'vat calculator'],
    icon: 'Receipt'
  }
};

/**
 * Kategoryzuje repozytorium na podstawie opisu i tematów
 */
function categorizeRepo(repo: GitHubRepo): { category: LearningResource['category']; difficulty: LearningResource['difficulty'] } {
  const text = `${repo.name} ${repo.description || ''} ${(repo.topics || []).join(' ')}`.toLowerCase();
  
  let category: LearningResource['category'] = 'example';
  if (text.includes('tutorial') || text.includes('learn') || text.includes('course') || text.includes('education')) {
    category = 'tutorial';
  } else if (text.includes('library') || text.includes('sdk') || text.includes('api')) {
    category = 'library';
  } else if (text.includes('tool') || text.includes('calculator') || text.includes('app')) {
    category = 'tool';
  } else if (text.includes('course') || text.includes('bootcamp') || text.includes('curriculum')) {
    category = 'course';
  }
  
  let difficulty: LearningResource['difficulty'] = 'intermediate';
  if (text.includes('beginner') || text.includes('basic') || text.includes('intro') || text.includes('starter')) {
    difficulty = 'beginner';
  } else if (text.includes('advanced') || text.includes('expert') || text.includes('pro')) {
    difficulty = 'advanced';
  }
  
  return { category, difficulty };
}

/**
 * Fetch popular GitHub repositories matching a query (used to surface learning resources)
 * Uses the public GitHub search API (rate-limited). Returns empty array on failure.
 */
export async function getGithubRepos(query = "finance tutorial", per_page = 5): Promise<GitHubRepo[]> {
  try {
    const q = encodeURIComponent(`${query} language:JavaScript`);
    const response = await fetch(
      `https://api.github.com/search/repositories?q=${q}&sort=stars&order=desc&per_page=${per_page}`,
      { next: { revalidate: 3600 } }
    );
    if (!response.ok) return [];
    const data = await response.json();
    interface GitHubRepoResponse {
      name: string;
      html_url: string;
      description: string;
      stargazers_count: number;
      owner: { login: string; html_url: string };
      language?: string;
      topics?: string[];
      forks_count?: number;
      updated_at?: string;
    }
    return (data.items || []).map((r: GitHubRepoResponse) => ({
      name: r.name,
      html_url: r.html_url,
      description: r.description,
      stargazers_count: r.stargazers_count,
      owner: { login: r.owner.login, html_url: r.owner.html_url },
      language: r.language,
      topics: r.topics,
      forks_count: r.forks_count,
      updated_at: r.updated_at,
    }));
  } catch {
    return [];
  }
}

/**
 * Fetch learning resources from GitHub with extended data
 */
export async function getLearningResources(categoryKey: keyof typeof RESOURCE_CATEGORIES, per_page = 10): Promise<LearningResource[]> {
  const category = RESOURCE_CATEGORIES[categoryKey];
  const allResults: LearningResource[] = [];
  
  for (const query of category.queries) {
    try {
      const q = encodeURIComponent(query);
      const response = await fetch(
        `https://api.github.com/search/repositories?q=${q}&sort=stars&order=desc&per_page=${Math.ceil(per_page / category.queries.length)}`,
        { next: { revalidate: 3600 } }
      );
      if (!response.ok) continue;
      const data = await response.json();
      
      interface GitHubRepoResponse {
        id: number;
        name: string;
        html_url: string;
        description: string | null;
        stargazers_count: number;
        owner: { login: string; html_url: string };
        language: string | null;
        topics: string[];
        forks_count: number;
        updated_at: string;
      }
      
      const resources = (data.items || []).map((r: GitHubRepoResponse): LearningResource => {
        const { category: repoCategory, difficulty } = categorizeRepo({
          name: r.name,
          html_url: r.html_url,
          description: r.description,
          stargazers_count: r.stargazers_count,
          owner: r.owner,
          language: r.language || undefined,
          topics: r.topics,
          forks_count: r.forks_count,
          updated_at: r.updated_at,
        });
        
        return {
          id: r.id.toString(),
          name: r.name,
          url: r.html_url,
          description: r.description || 'Brak opisu',
          stars: r.stargazers_count,
          owner: r.owner.login,
          ownerUrl: r.owner.html_url,
          language: r.language || 'Unknown',
          topics: r.topics || [],
          forks: r.forks_count,
          lastUpdated: r.updated_at,
          category: repoCategory,
          difficulty,
        };
      });
      
      allResults.push(...resources);
    } catch {
      continue;
    }
  }
  
  // Usuń duplikaty i ogranicz wyniki
  const uniqueResults = allResults.filter((r, i, arr) => 
    arr.findIndex(x => x.id === r.id) === i
  );
  
  return uniqueResults.slice(0, per_page);
}

// === HELPER: Format large numbers ===
export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(2) + "M";
  } else if (num >= 1000) {
    return (num / 1000).toFixed(2) + "K";
  }
  return num.toFixed(2);
}

// === HELPER: Get greeting based on time ===
export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 6) return "Dobrej nocy";
  if (hour < 12) return "Dzień dobry";
  if (hour < 18) return "Miłego popołudnia";
  return "Dobry wieczór";
}

// === HELPER: Get productivity tip based on weather/time ===
export function getProductivityTip(): string {
  const hour = new Date().getHours();
  const tips = {
    morning: [
      "Rano mózg jest najbardziej produktywny - zacznij od najtrudniejszych zadań!",
      "Wypij wodę z cytryną - nawodnienie poprawia koncentrację o 14%!",
      "Poranny spacer zwiększa kreatywność nawet o 60%!",
    ],
    afternoon: [
      "Po obiedzie energia spada - idealna pora na powtórki fiszek!",
      "Krótka drzemka (15-20 min) może zwiększyć produktywność o 35%!",
      "Wstań, rozciągnij się - ruch poprawia przepływ krwi do mózgu!",
    ],
    evening: [
      "Wieczorem najlepiej przyswajamy materiał wizualny!",
      "Zaplanuj jutrzejsze zadania - rano zaczniesz od razu!",
      "Unikaj niebieskiego światła 2h przed snem dla lepszej regeneracji!",
    ],
    night: [
      "Sen jest kluczowy dla utrwalania wiedzy - nie zarywaj nocy!",
      "Mózg podczas snu porządkuje informacje z dnia!",
      "Lepiej spać 7-8h niż uczyć się zmęczonym!",
    ],
  };

  let timeOfDay: keyof typeof tips;
  if (hour < 6) timeOfDay = "night";
  else if (hour < 12) timeOfDay = "morning";
  else if (hour < 18) timeOfDay = "afternoon";
  else timeOfDay = "evening";

  const timeTips = tips[timeOfDay];
  return timeTips[Math.floor(Math.random() * timeTips.length)];
}
