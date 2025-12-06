import { create } from "zustand";
import { persist } from "zustand/middleware";

// FSRS algorithm constants
const FSRS_PARAMS = {
  w: [0.4, 0.6, 2.4, 5.8, 4.93, 0.94, 0.86, 0.01, 1.49, 0.14, 0.94, 2.18, 0.05, 0.34, 1.26, 0.29, 2.61],
  requestRetention: 0.9,
  maximumInterval: 36500,
};

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  category: string;
  difficulty: number; // 0-10
  stability: number; // days until 90% recall
  lastReview: string | null;
  nextReview: string;
  reps: number;
  lapses: number;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: "banking" | "accounting" | "finance" | "fintech";
  icon: string;
  progress: number;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  title: string;
  content: string;
  completed: boolean;
  duration: number; // minutes
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  category: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt: string | null;
  requirement: number;
  progress: number;
}

export interface JournalEntry {
  id: string;
  date: string;
  description: string;
  debit: { account: string; amount: number }[];
  credit: { account: string; amount: number }[];
}

interface StoreState {
  // User progress
  streak: number;
  xp: number;
  level: number;
  lastStudyDate: string | null;
  
  // Flashcards
  flashcards: Flashcard[];
  addFlashcard: (card: Omit<Flashcard, "id" | "difficulty" | "stability" | "lastReview" | "nextReview" | "reps" | "lapses">) => void;
  reviewCard: (id: string, rating: 1 | 2 | 3 | 4) => void;
  getDueCards: () => Flashcard[];
  
  // Courses
  courses: Course[];
  completeLesson: (courseId: string, lessonId: string) => void;
  
  // Quizzes
  quizHistory: { date: string; score: number; total: number; category: string }[];
  addQuizResult: (score: number, total: number, category: string) => void;
  
  // Achievements
  achievements: Achievement[];
  checkAchievements: () => void;
  
  // Accounting
  journalEntries: JournalEntry[];
  addJournalEntry: (entry: Omit<JournalEntry, "id">) => void;
  
  // XP and streak
  addXP: (amount: number) => void;
  updateStreak: () => void;
}

// FSRS algorithm functions
function calculateDifficulty(difficulty: number, rating: number): number {
  const w = FSRS_PARAMS.w;
  const newDifficulty = difficulty + w[6] * (rating - 3);
  return Math.max(1, Math.min(10, newDifficulty));
}

function calculateStability(stability: number, difficulty: number, rating: number, reps: number): number {
  const w = FSRS_PARAMS.w;
  if (reps === 0) {
    return w[rating - 1];
  }
  
  const hardPenalty = rating === 2 ? w[15] : 1;
  const easyBonus = rating === 4 ? w[16] : 1;
  
  return stability * (
    1 + 
    Math.exp(w[8]) * 
    (11 - difficulty) * 
    Math.pow(stability, -w[9]) * 
    (Math.exp((1 - FSRS_PARAMS.requestRetention) * w[10]) - 1) *
    hardPenalty *
    easyBonus
  );
}

function calculateNextInterval(stability: number): number {
  const interval = stability * Math.log(FSRS_PARAMS.requestRetention) / Math.log(0.9);
  return Math.min(Math.max(1, Math.round(interval)), FSRS_PARAMS.maximumInterval);
}

// Sample data - rozbudowana baza fiszek
const sampleFlashcards: Flashcard[] = [
  // === RACHUNKOWOŚĆ ===
  {
    id: "1",
    front: "Co to jest bilans?",
    back: "Bilans to zestawienie aktywów i pasywów przedsiębiorstwa na określony dzień. Aktywa = Pasywa (Kapitał własny + Zobowiązania)",
    category: "Rachunkowość",
    difficulty: 5,
    stability: 1,
    lastReview: null,
    nextReview: new Date().toISOString(),
    reps: 0,
    lapses: 0,
  },
  {
    id: "4",
    front: "Zasada podwójnego zapisu",
    back: "Każda operacja gospodarcza musi być zapisana na co najmniej dwóch kontach: po stronie Winien (Dt) i po stronie Ma (Ct). Suma zapisów Dt = suma zapisów Ct.",
    category: "Rachunkowość",
    difficulty: 5,
    stability: 1,
    lastReview: null,
    nextReview: new Date().toISOString(),
    reps: 0,
    lapses: 0,
  },
  {
    id: "8",
    front: "Różnica między aktywami trwałymi a obrotowymi",
    back: "Aktywa trwałe: używane > 12 miesięcy (budynki, maszyny). Aktywa obrotowe: zużywane/sprzedawane w ciągu 12 miesięcy (zapasy, należności, gotówka).",
    category: "Rachunkowość",
    difficulty: 5,
    stability: 1,
    lastReview: null,
    nextReview: new Date().toISOString(),
    reps: 0,
    lapses: 0,
  },
  {
    id: "9",
    front: "Co to jest amortyzacja?",
    back: "Systematyczne rozłożenie wartości środka trwałego na okres jego użytkowania. Odzwierciedla zużycie i stanowi koszt uzyskania przychodu.",
    category: "Rachunkowość",
    difficulty: 5,
    stability: 1,
    lastReview: null,
    nextReview: new Date().toISOString(),
    reps: 0,
    lapses: 0,
  },
  {
    id: "10",
    front: "Wzór na kapitał obrotowy netto",
    back: "Kapitał obrotowy netto = Aktywa obrotowe - Zobowiązania krótkoterminowe. Pokazuje zdolność do pokrycia bieżących zobowiązań.",
    category: "Rachunkowość",
    difficulty: 5,
    stability: 1,
    lastReview: null,
    nextReview: new Date().toISOString(),
    reps: 0,
    lapses: 0,
  },
  {
    id: "11",
    front: "FIFO vs LIFO",
    back: "FIFO (First In, First Out) - najstarsze zapasy wydawane pierwsze. LIFO (Last In, First Out) - najnowsze pierwsze. W Polsce LIFO jest zabronione.",
    category: "Rachunkowość",
    difficulty: 5,
    stability: 1,
    lastReview: null,
    nextReview: new Date().toISOString(),
    reps: 0,
    lapses: 0,
  },
  {
    id: "12",
    front: "Zespoły kont w polskim planie kont",
    back: "0-Aktywa trwałe, 1-Środki pieniężne, 2-Rozrachunki, 3-Materiały/towary, 4-Koszty rodzajowe, 5-Koszty wg miejsc, 6-Produkty, 7-Przychody/koszty, 8-Kapitały",
    category: "Rachunkowość",
    difficulty: 5,
    stability: 1,
    lastReview: null,
    nextReview: new Date().toISOString(),
    reps: 0,
    lapses: 0,
  },
  
  // === FINANSE ===
  {
    id: "2",
    front: "Wzór na NPV (Net Present Value)",
    back: "NPV = Σ (CFt / (1+r)^t) - I0, gdzie CFt = przepływy pieniężne w okresie t, r = stopa dyskontowa, I0 = nakład początkowy",
    category: "Finanse",
    difficulty: 5,
    stability: 1,
    lastReview: null,
    nextReview: new Date().toISOString(),
    reps: 0,
    lapses: 0,
  },
  {
    id: "6",
    front: "Wzór na ROE (Return on Equity)",
    back: "ROE = Zysk netto / Kapitał własny × 100%. Mierzy rentowność kapitału własnego - ile zysku generuje każda złotówka kapitału własnego.",
    category: "Finanse",
    difficulty: 5,
    stability: 1,
    lastReview: null,
    nextReview: new Date().toISOString(),
    reps: 0,
    lapses: 0,
  },
  {
    id: "13",
    front: "IRR (Internal Rate of Return)",
    back: "Wewnętrzna stopa zwrotu - stopa dyskontowa, przy której NPV = 0. Jeśli IRR > koszt kapitału, inwestycja jest opłacalna.",
    category: "Finanse",
    difficulty: 5,
    stability: 1,
    lastReview: null,
    nextReview: new Date().toISOString(),
    reps: 0,
    lapses: 0,
  },
  {
    id: "14",
    front: "WACC (Weighted Average Cost of Capital)",
    back: "WACC = E/(E+D) × re + D/(E+D) × rd × (1-T). Średni ważony koszt kapitału uwzględniający koszt długu i kapitału własnego.",
    category: "Finanse",
    difficulty: 5,
    stability: 1,
    lastReview: null,
    nextReview: new Date().toISOString(),
    reps: 0,
    lapses: 0,
  },
  {
    id: "15",
    front: "Dźwignia finansowa",
    back: "Wykorzystanie długu do finansowania działalności w celu zwiększenia stopy zwrotu dla właścicieli. Zwiększa zarówno potencjalny zysk, jak i ryzyko.",
    category: "Finanse",
    difficulty: 5,
    stability: 1,
    lastReview: null,
    nextReview: new Date().toISOString(),
    reps: 0,
    lapses: 0,
  },
  {
    id: "16",
    front: "Wskaźnik beta",
    back: "Mierzy ryzyko systematyczne akcji względem rynku. β=1: ryzyko równe rynkowi, β>1: większe ryzyko, β<1: mniejsze ryzyko.",
    category: "Finanse",
    difficulty: 5,
    stability: 1,
    lastReview: null,
    nextReview: new Date().toISOString(),
    reps: 0,
    lapses: 0,
  },
  {
    id: "17",
    front: "EBITDA",
    back: "Earnings Before Interest, Taxes, Depreciation, Amortization. Zysk operacyjny przed odsetkami, podatkami i amortyzacją. Używany do porównań między firmami.",
    category: "Finanse",
    difficulty: 5,
    stability: 1,
    lastReview: null,
    nextReview: new Date().toISOString(),
    reps: 0,
    lapses: 0,
  },
  
  // === BANKOWOŚĆ ===
  {
    id: "3",
    front: "Co to jest WIBOR?",
    back: "Warsaw Interbank Offered Rate - referencyjna stopa procentowa po jakiej banki w Polsce pożyczają sobie pieniądze. Podstawa do ustalania oprocentowania kredytów.",
    category: "Bankowość",
    difficulty: 5,
    stability: 1,
    lastReview: null,
    nextReview: new Date().toISOString(),
    reps: 0,
    lapses: 0,
  },
  {
    id: "7",
    front: "Co to jest scoring kredytowy?",
    back: "System punktowej oceny wiarygodności kredytowej klienta. Uwzględnia historię kredytową, dochody, zatrudnienie, zadłużenie. Wynik od 300 do 850 punktów.",
    category: "Bankowość",
    difficulty: 5,
    stability: 1,
    lastReview: null,
    nextReview: new Date().toISOString(),
    reps: 0,
    lapses: 0,
  },
  {
    id: "18",
    front: "LTV (Loan to Value)",
    back: "Stosunek kwoty kredytu do wartości nieruchomości. LTV 80% = kredyt stanowi 80% wartości. Niższe LTV = mniejsze ryzyko dla banku.",
    category: "Bankowość",
    difficulty: 5,
    stability: 1,
    lastReview: null,
    nextReview: new Date().toISOString(),
    reps: 0,
    lapses: 0,
  },
  {
    id: "19",
    front: "DTI (Debt to Income)",
    back: "Wskaźnik obciążenia dochodów ratami kredytów. DTI = suma rat / dochód netto. Maksymalny DTI zwykle 50-65%.",
    category: "Bankowość",
    difficulty: 5,
    stability: 1,
    lastReview: null,
    nextReview: new Date().toISOString(),
    reps: 0,
    lapses: 0,
  },
  {
    id: "20",
    front: "BFG - Bankowy Fundusz Gwarancyjny",
    back: "Gwarantuje depozyty do równowartości 100 000 EUR na jednego deponenta w jednym banku. Chroni oszczędności w razie upadłości banku.",
    category: "Bankowość",
    difficulty: 5,
    stability: 1,
    lastReview: null,
    nextReview: new Date().toISOString(),
    reps: 0,
    lapses: 0,
  },
  {
    id: "21",
    front: "RRSO",
    back: "Rzeczywista Roczna Stopa Oprocentowania. Uwzględnia wszystkie koszty kredytu (odsetki, prowizje, ubezpieczenia) wyrażone jako roczna stopa procentowa.",
    category: "Bankowość",
    difficulty: 5,
    stability: 1,
    lastReview: null,
    nextReview: new Date().toISOString(),
    reps: 0,
    lapses: 0,
  },
  {
    id: "22",
    front: "Rata malejąca vs równa",
    back: "Rata malejąca: stała część kapitałowa + malejące odsetki = niższy całkowity koszt. Rata równa (annuitetowa): stała suma = wyższy koszt, ale łatwiejsze planowanie.",
    category: "Bankowość",
    difficulty: 5,
    stability: 1,
    lastReview: null,
    nextReview: new Date().toISOString(),
    reps: 0,
    lapses: 0,
  },
  
  // === FINTECH ===
  {
    id: "5",
    front: "Co to jest blockchain?",
    back: "Rozproszona baza danych przechowująca informacje w blokach połączonych kryptograficznie. Zapewnia niezmienność i transparentność transakcji. Podstawa kryptowalut.",
    category: "Fintech",
    difficulty: 5,
    stability: 1,
    lastReview: null,
    nextReview: new Date().toISOString(),
    reps: 0,
    lapses: 0,
  },
  {
    id: "23",
    front: "PSD2 i Open Banking",
    back: "Dyrektywa UE wymagająca od banków udostępnienia API. Umożliwia TPP (Third Party Providers) dostęp do kont za zgodą klienta. Podstawa Open Banking.",
    category: "Fintech",
    difficulty: 5,
    stability: 1,
    lastReview: null,
    nextReview: new Date().toISOString(),
    reps: 0,
    lapses: 0,
  },
  {
    id: "24",
    front: "Smart Contract",
    back: "Samowykonujący się kod na blockchain, który automatycznie realizuje warunki umowy. Eliminuje potrzebę pośrednika.",
    category: "Fintech",
    difficulty: 5,
    stability: 1,
    lastReview: null,
    nextReview: new Date().toISOString(),
    reps: 0,
    lapses: 0,
  },
  {
    id: "25",
    front: "DeFi (Decentralized Finance)",
    back: "Zdecentralizowane usługi finansowe na blockchain. Pożyczki, handel, ubezpieczenia bez pośredników. Popularne platformy: Uniswap, Aave, Compound.",
    category: "Fintech",
    difficulty: 5,
    stability: 1,
    lastReview: null,
    nextReview: new Date().toISOString(),
    reps: 0,
    lapses: 0,
  },
  {
    id: "26",
    front: "Stablecoin",
    back: "Kryptowaluta o stabilnej wartości, powiązana z walutą fiat (np. USD) lub innymi aktywami. Przykłady: USDT, USDC, DAI.",
    category: "Fintech",
    difficulty: 5,
    stability: 1,
    lastReview: null,
    nextReview: new Date().toISOString(),
    reps: 0,
    lapses: 0,
  },
  {
    id: "27",
    front: "KYC (Know Your Customer)",
    back: "Procedura weryfikacji tożsamości klienta wymagana przez regulacje AML. Obejmuje sprawdzenie dokumentów, adresu i źródła środków.",
    category: "Fintech",
    difficulty: 5,
    stability: 1,
    lastReview: null,
    nextReview: new Date().toISOString(),
    reps: 0,
    lapses: 0,
  },
  {
    id: "28",
    front: "Tokenizacja",
    back: "Zamiana prawa własności do aktywa (nieruchomość, dzieło sztuki) lub danych (karta płatnicza) na cyfrowy token. Zwiększa bezpieczeństwo i płynność.",
    category: "Fintech",
    difficulty: 5,
    stability: 1,
    lastReview: null,
    nextReview: new Date().toISOString(),
    reps: 0,
    lapses: 0,
  },
];

const sampleCourses: Course[] = [
  {
    id: "1",
    title: "Podstawy Rachunkowości",
    description: "Naucz się fundamentów rachunkowości: bilans, rachunek zysków i strat, zasady księgowania.",
    category: "accounting",
    icon: "BarChart3",
    progress: 0,
    lessons: [
      { id: "1-1", title: "Wprowadzenie do rachunkowości", content: "Rachunkowość to system...", completed: false, duration: 15 },
      { id: "1-2", title: "Bilans - aktywa i pasywa", content: "Bilans przedstawia...", completed: false, duration: 20 },
      { id: "1-3", title: "Rachunek zysków i strat", content: "RZiS pokazuje...", completed: false, duration: 20 },
      { id: "1-4", title: "Zasada podwójnego zapisu", content: "Każda operacja...", completed: false, duration: 25 },
      { id: "1-5", title: "Plan kont", content: "Plan kont to...", completed: false, duration: 15 },
    ],
  },
  {
    id: "2",
    title: "Bankowość Komercyjna",
    description: "Poznaj produkty bankowe, analizę kredytową, zarządzanie ryzykiem i regulacje bankowe.",
    category: "banking",
    icon: "Landmark",
    progress: 0,
    lessons: [
      { id: "2-1", title: "System bankowy w Polsce", content: "System bankowy...", completed: false, duration: 15 },
      { id: "2-2", title: "Produkty depozytowe", content: "Lokaty, konta...", completed: false, duration: 20 },
      { id: "2-3", title: "Produkty kredytowe", content: "Kredyty hipoteczne...", completed: false, duration: 25 },
      { id: "2-4", title: "Analiza zdolności kredytowej", content: "Scoring, DTI...", completed: false, duration: 30 },
      { id: "2-5", title: "Regulacje bankowe (KNF, NBP)", content: "Nadzór bankowy...", completed: false, duration: 20 },
    ],
  },
  {
    id: "3",
    title: "Finanse Przedsiębiorstw",
    description: "Opanuj analizę finansową, wycenę inwestycji, zarządzanie kapitałem obrotowym.",
    category: "finance",
    icon: "Wallet",
    progress: 0,
    lessons: [
      { id: "3-1", title: "Wartość pieniądza w czasie", content: "Wartość obecna...", completed: false, duration: 25 },
      { id: "3-2", title: "Analiza NPV i IRR", content: "Metody oceny...", completed: false, duration: 30 },
      { id: "3-3", title: "Wskaźniki finansowe", content: "Płynność, rentowność...", completed: false, duration: 25 },
      { id: "3-4", title: "Zarządzanie kapitałem obrotowym", content: "Cykl konwersji...", completed: false, duration: 20 },
      { id: "3-5", title: "Struktura kapitału", content: "Dźwignia finansowa...", completed: false, duration: 25 },
    ],
  },
  {
    id: "4",
    title: "Fintech i Bankowość Cyfrowa",
    description: "Odkryj świat finansów cyfrowych: blockchain, płatności mobilne, Open Banking, AI w finansach.",
    category: "fintech",
    icon: "Cpu",
    progress: 0,
    lessons: [
      { id: "4-1", title: "Czym jest Fintech?", content: "Fintech to...", completed: false, duration: 15 },
      { id: "4-2", title: "Blockchain i kryptowaluty", content: "Technologia blockchain...", completed: false, duration: 30 },
      { id: "4-3", title: "Płatności cyfrowe (BLIK, Google Pay)", content: "Ewolucja płatności...", completed: false, duration: 20 },
      { id: "4-4", title: "Open Banking i PSD2", content: "Dyrektywa PSD2...", completed: false, duration: 25 },
      { id: "4-5", title: "AI i ML w finansach", content: "Sztuczna inteligencja...", completed: false, duration: 25 },
    ],
  },
  {
    id: "5",
    title: "Finanse Osobiste",
    description: "Zarządzaj swoimi pieniędzmi: budżetowanie, oszczędzanie, planowanie emerytury.",
    category: "finance",
    icon: "PiggyBank",
    progress: 0,
    lessons: [
      { id: "5-1", title: "Budżet domowy", content: "Tworzenie budżetu...", completed: false, duration: 20 },
      { id: "5-2", title: "Oszczędzanie i cele finansowe", content: "Metody oszczędzania...", completed: false, duration: 20 },
      { id: "5-3", title: "Fundusz awaryjny", content: "Ile odkładać...", completed: false, duration: 15 },
      { id: "5-4", title: "Kredyty konsumpcyjne", content: "Kiedy brać kredyt...", completed: false, duration: 25 },
      { id: "5-5", title: "Planowanie emerytury", content: "IKE, IKZE, PPK...", completed: false, duration: 30 },
    ],
  },
  {
    id: "6",
    title: "Inwestowanie na GPW",
    description: "Zacznij inwestować na polskiej giełdzie: akcje, obligacje, ETF-y, analiza spółek.",
    category: "finance",
    icon: "TrendingUp",
    progress: 0,
    lessons: [
      { id: "6-1", title: "Jak działa giełda?", content: "Wprowadzenie do GPW...", completed: false, duration: 20 },
      { id: "6-2", title: "Rachunki maklerskie", content: "Wybór biura maklerskiego...", completed: false, duration: 15 },
      { id: "6-3", title: "Akcje vs obligacje vs ETF", content: "Różnice między instrumentami...", completed: false, duration: 25 },
      { id: "6-4", title: "Analiza fundamentalna", content: "Jak czytać sprawozdania...", completed: false, duration: 30 },
      { id: "6-5", title: "Budowanie portfela", content: "Dywersyfikacja i strategia...", completed: false, duration: 25 },
    ],
  },
  {
    id: "7",
    title: "Podatki w Polsce",
    description: "Zrozum polski system podatkowy: PIT, CIT, VAT, ulgi i odliczenia.",
    category: "accounting",
    icon: "Receipt",
    progress: 0,
    lessons: [
      { id: "7-1", title: "System podatkowy w Polsce", content: "Przegląd podatków...", completed: false, duration: 20 },
      { id: "7-2", title: "PIT - podatek dochodowy", content: "Skala podatkowa...", completed: false, duration: 25 },
      { id: "7-3", title: "VAT - podstawy", content: "Stawki VAT, JPK...", completed: false, duration: 25 },
      { id: "7-4", title: "Ulgi i odliczenia", content: "Ulga na dziecko, termomodernizacyjna...", completed: false, duration: 20 },
      { id: "7-5", title: "CIT i opodatkowanie firm", content: "Estoński CIT, IP Box...", completed: false, duration: 30 },
    ],
  },
  {
    id: "8",
    title: "Excel dla Finansistów",
    description: "Opanuj Excel w zastosowaniach finansowych: formuły, tabele przestawne, wykresy.",
    category: "fintech",
    icon: "FileSpreadsheet",
    progress: 0,
    lessons: [
      { id: "8-1", title: "Formuły finansowe", content: "NPV, IRR, PMT...", completed: false, duration: 30 },
      { id: "8-2", title: "Tabele przestawne", content: "Analiza danych...", completed: false, duration: 25 },
      { id: "8-3", title: "Wykresy finansowe", content: "Wizualizacja danych...", completed: false, duration: 20 },
      { id: "8-4", title: "Modelowanie finansowe", content: "Budowa modeli...", completed: false, duration: 35 },
      { id: "8-5", title: "Automatyzacja z VBA", content: "Makra i skrypty...", completed: false, duration: 30 },
    ],
  },
];

const sampleAchievements: Achievement[] = [
  { id: "1", title: "Pierwszy krok", description: "Ukończ swoją pierwszą lekcję", icon: "Target", unlockedAt: null, requirement: 1, progress: 0 },
  { id: "2", title: "Początkujący", description: "Zdobądź 100 XP", icon: "Star", unlockedAt: null, requirement: 100, progress: 0 },
  { id: "3", title: "Regularność", description: "Utrzymaj 7-dniowy streak", icon: "Flame", unlockedAt: null, requirement: 7, progress: 0 },
  { id: "4", title: "Mistrz fiszek", description: "Przejrzyj 50 fiszek", icon: "Layers", unlockedAt: null, requirement: 50, progress: 0 },
  { id: "5", title: "Quiz master", description: "Zdobądź 100% w 5 quizach", icon: "Trophy", unlockedAt: null, requirement: 5, progress: 0 },
  { id: "6", title: "Księgowy", description: "Dodaj 10 zapisów księgowych", icon: "BookOpen", unlockedAt: null, requirement: 10, progress: 0 },
  { id: "7", title: "Kalkulatorowy ninja", description: "Wykonaj 20 obliczeń finansowych", icon: "Calculator", unlockedAt: null, requirement: 20, progress: 0 },
  { id: "8", title: "Ekspert", description: "Zdobądź 1000 XP", icon: "Gem", unlockedAt: null, requirement: 1000, progress: 0 },
  { id: "9", title: "Maraton nauki", description: "Utrzymaj 30-dniowy streak", icon: "Medal", unlockedAt: null, requirement: 30, progress: 0 },
  { id: "10", title: "Wiedza bankowa", description: "Ukończ kurs Bankowość Komercyjna", icon: "Landmark", unlockedAt: null, requirement: 100, progress: 0 },
];

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      // Initial state
      streak: 0,
      xp: 0,
      level: 1,
      lastStudyDate: null,
      flashcards: sampleFlashcards,
      courses: sampleCourses,
      quizHistory: [],
      achievements: sampleAchievements,
      journalEntries: [],

      // Flashcard actions
      addFlashcard: (card) => {
        const newCard: Flashcard = {
          ...card,
          id: Date.now().toString(),
          difficulty: 5,
          stability: 1,
          lastReview: null,
          nextReview: new Date().toISOString(),
          reps: 0,
          lapses: 0,
        };
        set((state) => ({ flashcards: [...state.flashcards, newCard] }));
      },

      reviewCard: (id, rating) => {
        set((state) => {
          const cards = state.flashcards.map((card) => {
            if (card.id !== id) return card;

            const newDifficulty = calculateDifficulty(card.difficulty, rating);
            const newStability = rating === 1 
              ? card.stability * 0.2 // Lapse - reset stability
              : calculateStability(card.stability, card.difficulty, rating, card.reps);
            const interval = calculateNextInterval(newStability);
            
            const nextReview = new Date();
            nextReview.setDate(nextReview.getDate() + interval);

            return {
              ...card,
              difficulty: newDifficulty,
              stability: newStability,
              lastReview: new Date().toISOString(),
              nextReview: nextReview.toISOString(),
              reps: rating === 1 ? 0 : card.reps + 1,
              lapses: rating === 1 ? card.lapses + 1 : card.lapses,
            };
          });
          return { flashcards: cards };
        });
        
        // Add XP based on rating
        const xpGain = rating === 1 ? 5 : rating === 2 ? 10 : rating === 3 ? 15 : 20;
        get().addXP(xpGain);
        get().updateStreak();
      },

      getDueCards: () => {
        const now = new Date();
        return get().flashcards.filter((card) => new Date(card.nextReview) <= now);
      },

      // Course actions
      completeLesson: (courseId, lessonId) => {
        set((state) => {
          const courses = state.courses.map((course) => {
            if (course.id !== courseId) return course;
            
            const lessons = course.lessons.map((lesson) =>
              lesson.id === lessonId ? { ...lesson, completed: true } : lesson
            );
            const completedCount = lessons.filter((l) => l.completed).length;
            const progress = Math.round((completedCount / lessons.length) * 100);
            
            return { ...course, lessons, progress };
          });
          return { courses };
        });
        get().addXP(25);
        get().updateStreak();
        get().checkAchievements();
      },

      // Quiz actions
      addQuizResult: (score, total, category) => {
        set((state) => ({
          quizHistory: [
            ...state.quizHistory,
            { date: new Date().toISOString(), score, total, category },
          ],
        }));
        const xpGain = Math.round((score / total) * 50);
        get().addXP(xpGain);
        get().updateStreak();
        get().checkAchievements();
      },

      // Achievement actions
      checkAchievements: () => {
        set((state) => {
          const achievements = state.achievements.map((achievement) => {
            if (achievement.unlockedAt) return achievement;

            let progress = 0;
            switch (achievement.id) {
              case "1": // First lesson
                progress = state.courses.reduce(
                  (acc, c) => acc + c.lessons.filter((l) => l.completed).length,
                  0
                );
                break;
              case "2": // 100 XP
              case "8": // 1000 XP
                progress = state.xp;
                break;
              case "3": // 7-day streak
              case "9": // 30-day streak
                progress = state.streak;
                break;
              case "4": // 50 flashcards reviewed
                progress = state.flashcards.reduce((acc, c) => acc + c.reps, 0);
                break;
              case "5": // Perfect quizzes
                progress = state.quizHistory.filter((q) => q.score === q.total).length;
                break;
              case "6": // Journal entries
                progress = state.journalEntries.length;
                break;
            }

            const unlocked = progress >= achievement.requirement;
            return {
              ...achievement,
              progress,
              unlockedAt: unlocked ? new Date().toISOString() : null,
            };
          });
          return { achievements };
        });
      },

      // Accounting actions
      addJournalEntry: (entry) => {
        const newEntry: JournalEntry = {
          ...entry,
          id: Date.now().toString(),
        };
        set((state) => ({
          journalEntries: [...state.journalEntries, newEntry],
        }));
        get().addXP(15);
        get().checkAchievements();
      },

      // XP and streak
      addXP: (amount) => {
        set((state) => {
          const newXP = state.xp + amount;
          const newLevel = Math.floor(newXP / 100) + 1;
          return { xp: newXP, level: newLevel };
        });
        get().checkAchievements();
      },

      updateStreak: () => {
        const today = new Date().toDateString();
        const lastStudy = get().lastStudyDate;
        
        if (lastStudy === today) return;
        
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        
        set((state) => ({
          streak: lastStudy === yesterday.toDateString() ? state.streak + 1 : 1,
          lastStudyDate: today,
        }));
        get().checkAchievements();
      },
    }),
    {
      name: "finlearn-storage",
    }
  )
);
