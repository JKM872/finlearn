"use client";

import { useState, useEffect, useRef } from "react";
import { useStore } from "@/lib/store";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  CheckCircle,
  Clock,
  ChevronRight,
  Play,
  ArrowLeft,
  Lock,
  Lightbulb,
  CheckSquare,
} from "lucide-react";
import { getCourseIcon } from "@/lib/icons";

function ProgressBar({ value }: { value: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (ref.current) {
      ref.current.style.setProperty("--w", `${value}%`);
    }
  }, [value]);
  return (
    <div className="progress-bar" ref={ref}>
      <div className="progress-bar-fill" />
    </div>
  );
}

const categoryColors = {
  accounting: "from-purple-500 to-purple-600",
  banking: "from-blue-500 to-blue-600",
  finance: "from-green-500 to-green-600",
  fintech: "from-orange-500 to-orange-600",
};

const categoryLabels = {
  accounting: "Rachunkowość",
  banking: "Bankowość",
  finance: "Finanse",
  fintech: "Fintech",
};

// Lesson content database
const lessonContent: { [key: string]: { theory: string; example?: string; keyPoints: string[] } } = {
  "1-1": {
    theory: `Rachunkowość to system informacyjny, który identyfikuje, mierzy i komunikuje informacje ekonomiczne różnym użytkownikom. Jest często nazywana "językiem biznesu", ponieważ dostarcza standardowych raportów finansowych, które pozwalają porównywać wyniki różnych przedsiębiorstw.

Główne cele rachunkowości:
• Dokumentowanie operacji gospodarczych
• Sporządzanie sprawozdań finansowych
• Dostarczanie informacji dla zarządu
• Spełnianie wymogów prawnych i podatkowych`,
    example: "Firma XYZ kupuje materiały za 10 000 zł. Rachunkowość rejestruje tę operację, wykazując wzrost zapasów (aktywa) i wzrost zobowiązań wobec dostawcy (pasywa).",
    keyPoints: [
      "Rachunkowość to system informacyjny przedsiębiorstwa",
      "Służy dokumentowaniu operacji gospodarczych",
      "Umożliwia sporządzanie sprawozdań finansowych",
      "Jest obowiązkowa dla większości podmiotów gospodarczych",
    ],
  },
  "1-2": {
    theory: `Bilans to zestawienie majątku przedsiębiorstwa (aktywa) oraz źródeł jego finansowania (pasywa) na określony dzień. Jest to tzw. sprawozdanie statyczne - pokazuje stan na dany moment.

AKTYWA = PASYWA

Aktywa dzielą się na:
• Aktywa trwałe (używane ponad 12 miesięcy)
• Aktywa obrotowe (zużywane w ciągu 12 miesięcy)

Pasywa dzielą się na:
• Kapitał własny (wkład właścicieli + zyski)
• Zobowiązania (długi przedsiębiorstwa)`,
    example: "Bilans firmy: Aktywa (100 000 zł) = Kapitał własny (60 000 zł) + Zobowiązania (40 000 zł)",
    keyPoints: [
      "Bilans = zestawienie aktywów i pasywów",
      "Zawsze: Aktywa = Pasywa",
      "Aktywa trwałe vs obrotowe",
      "Kapitał własny + Zobowiązania = Pasywa",
    ],
  },
  "1-3": {
    theory: `Rachunek zysków i strat (RZiS) pokazuje wynik finansowy za okres (np. rok). Jest to sprawozdanie dynamiczne - pokazuje, co się wydarzyło w danym czasie.

Wynik = Przychody - Koszty

Wariant porównawczy:
Przychody ze sprzedaży
- Koszty działalności operacyjnej
= Wynik ze sprzedaży
+/- Pozostałe przychody/koszty operacyjne
= Wynik z działalności operacyjnej
+/- Przychody/koszty finansowe
= Wynik brutto
- Podatek dochodowy
= Wynik netto`,
    keyPoints: [
      "RZiS pokazuje wynik za okres",
      "Przychody - Koszty = Wynik",
      "Wyróżniamy wynik operacyjny, brutto i netto",
      "Podatek dochodowy naliczany od wyniku brutto",
    ],
  },
  "1-4": {
    theory: `Zasada podwójnego zapisu to fundament rachunkowości. Każda operacja gospodarcza musi być zapisana na co najmniej dwóch kontach - po stronie Winien (Dt - Debit) i po stronie Ma (Ct - Credit).

Suma zapisów Dt = Suma zapisów Ct

Reguły księgowania:
• Aktywa: rosną po Dt, maleją po Ct
• Pasywa: rosną po Ct, maleją po Dt
• Przychody: rosną po Ct
• Koszty: rosną po Dt`,
    example: "Zakup towaru za gotówkę 1000 zł:\nDt Towary (wzrost aktywów) 1000 zł\nCt Kasa (spadek aktywów) 1000 zł",
    keyPoints: [
      "Każda operacja = minimum 2 zapisy",
      "Winien (Dt) = Debit, Ma (Ct) = Credit",
      "Suma Dt = Suma Ct",
      "Aktywa rosną po Dt, Pasywa rosną po Ct",
    ],
  },
  "1-5": {
    theory: `Plan kont to uporządkowany wykaz kont stosowanych w jednostce. Konta grupowane są w zespoły (0-9).

Zespoły kont:
0 - Aktywa trwałe
1 - Środki pieniężne
2 - Rozrachunki
3 - Materiały i towary
4 - Koszty według rodzajów
5 - Koszty według miejsc
6 - Produkty i rozliczenia
7 - Przychody i koszty
8 - Kapitały własne
9 - Konta pozabilansowe`,
    keyPoints: [
      "Plan kont = wykaz wszystkich kont",
      "Zespoły od 0 do 9",
      "Każde konto ma numer i nazwę",
      "Przedsiębiorstwo może dostosować plan do potrzeb",
    ],
  },
  "2-1": {
    theory: `System bankowy w Polsce składa się z dwóch poziomów:

1. Bank centralny - Narodowy Bank Polski (NBP)
   • Emisja pieniądza
   • Polityka pieniężna
   • Nadzór nad systemem płatniczym

2. Banki komercyjne
   • Przyjmowanie depozytów
   • Udzielanie kredytów
   • Usługi płatnicze

Nadzór: Komisja Nadzoru Finansowego (KNF)`,
    keyPoints: [
      "NBP = bank centralny Polski",
      "Banki komercyjne obsługują klientów",
      "KNF nadzoruje system finansowy",
      "BFG gwarantuje depozyty do 100 000 EUR",
    ],
  },
  "2-2": {
    theory: `Produkty depozytowe to sposoby lokowania środków w banku:

1. Rachunki bieżące
   • Codzienne operacje
   • Niskie oprocentowanie
   
2. Rachunki oszczędnościowe
   • Wyższe oprocentowanie
   • Ograniczona liczba wypłat

3. Lokaty terminowe
   • Najwyższe oprocentowanie
   • Środki zablokowane na czas
   • Kara za wcześniejsze zerwanie`,
    keyPoints: [
      "Konto bieżące - płynność, niskie odsetki",
      "Konto oszczędnościowe - kompromis",
      "Lokata - wyższe odsetki, brak płynności",
      "Podatek Belki = 19% od odsetek",
    ],
  },
  "2-3": {
    theory: `Produkty kredytowe oferowane przez banki:

1. Kredyt hipoteczny
   • Zabezpieczenie: nieruchomość
   • Okres: do 35 lat
   • Cel: zakup/budowa nieruchomości

2. Kredyt konsumpcyjny
   • Bez zabezpieczenia
   • Okres: do 10 lat
   • Dowolny cel

3. Kredyt gotówkowy
   • Szybka decyzja
   • Wyższe oprocentowanie

4. Karta kredytowa
   • Limit odnawialny
   • Grace period (bezodsetkowy)`,
    keyPoints: [
      "Kredyt hipoteczny - najdłuższy, zabezpieczony",
      "Kredyt konsumpcyjny - do 255 550 zł",
      "RRSO = rzeczywista roczna stopa oprocentowania",
      "Marża + WIBOR = oprocentowanie zmienne",
    ],
  },
  "2-4": {
    theory: `Analiza zdolności kredytowej to ocena możliwości spłaty kredytu przez klienta.

Elementy oceny:
• Historia kredytowa (BIK)
• Dochody i stabilność zatrudnienia
• Wydatki stałe
• Wskaźnik DTI (Debt-to-Income)
• Wartość zabezpieczenia (LTV)

Scoring kredytowy:
• Punktowa ocena ryzyka
• Skala zwykle 300-850
• Wyższy wynik = niższe ryzyko`,
    keyPoints: [
      "DTI = suma rat / dochód (max ~50-65%)",
      "LTV = kredyt / wartość nieruchomości",
      "BIK przechowuje historię kredytową",
      "Scoring = automatyczna ocena ryzyka",
    ],
  },
  "2-5": {
    theory: `Regulacje bankowe w Polsce:

1. KNF (Komisja Nadzoru Finansowego)
   • Nadzór nad bankami
   • Wydawanie licencji
   • Nakładanie kar

2. NBP (Narodowy Bank Polski)
   • Stopy procentowe
   • Rezerwa obowiązkowa
   • System płatniczy

3. BFG (Bankowy Fundusz Gwarancyjny)
   • Gwarancja depozytów do 100 000 EUR
   • Przymusowa restrukturyzacja

4. Regulacje UE
   • CRD/CRR (wymogi kapitałowe)
   • PSD2 (usługi płatnicze)`,
    keyPoints: [
      "KNF = nadzór nad całym rynkiem finansowym",
      "BFG gwarantuje depozyty",
      "Banki muszą utrzymywać kapitały własne",
      "Basel III/IV określa normy kapitałowe",
    ],
  },
  "3-1": {
    theory: `Wartość pieniądza w czasie (Time Value of Money) to fundamentalna koncepcja finansów. Złotówka dziś jest warta więcej niż złotówka jutro.

Przyczyny:
• Inflacja
• Ryzyko
• Koszt alternatywny

Wzory:
FV = PV × (1 + r)^n
PV = FV / (1 + r)^n

gdzie:
FV = wartość przyszła
PV = wartość obecna
r = stopa procentowa
n = liczba okresów`,
    example: "1000 zł przy 5% rocznie przez 3 lata:\nFV = 1000 × (1.05)^3 = 1157.63 zł",
    keyPoints: [
      "Pieniądz traci wartość w czasie",
      "PV = wartość obecna",
      "FV = wartość przyszła",
      "Dyskontowanie vs kapitalizacja",
    ],
  },
  "3-2": {
    theory: `NPV (Net Present Value) i IRR (Internal Rate of Return) to podstawowe metody oceny opłacalności inwestycji.

NPV = Σ CFt/(1+r)^t - I₀

Jeśli NPV > 0, inwestycja jest opłacalna.

IRR to stopa dyskontowa, przy której NPV = 0.

Jeśli IRR > wymagana stopa zwrotu, inwestycja jest opłacalna.`,
    example: "Inwestycja 100 000 zł, przepływy: 40 000, 50 000, 60 000 przy r=10%:\nNPV = 40000/1.1 + 50000/1.21 + 60000/1.331 - 100000 = 22 539 zł",
    keyPoints: [
      "NPV > 0 = inwestycja opłacalna",
      "IRR = wewnętrzna stopa zwrotu",
      "IRR > r = inwestycja opłacalna",
      "NPV lepsze do porównań, IRR intuicyjne",
    ],
  },
  "3-3": {
    theory: `Wskaźniki finansowe pozwalają ocenić kondycję przedsiębiorstwa:

1. Płynność
   • Current ratio = Aktywa obrotowe / Zob. krótkoterminowe
   • Quick ratio = (Aktywa obr. - Zapasy) / Zob. krótko.

2. Rentowność
   • ROA = Zysk netto / Aktywa
   • ROE = Zysk netto / Kapitał własny
   • ROS = Zysk netto / Przychody

3. Zadłużenie
   • Debt ratio = Zobowiązania / Aktywa
   • Debt to equity = Zobowiązania / Kapitał własny`,
    keyPoints: [
      "Current ratio optymalnie 1.5-2.0",
      "ROE pokazuje zwrot dla właścicieli",
      "Debt ratio > 0.5 = wysokie zadłużenie",
      "Wskaźniki trzeba porównywać z branżą",
    ],
  },
  "3-4": {
    theory: `Kapitał obrotowy to środki potrzebne do finansowania bieżącej działalności.

Kapitał obrotowy = Aktywa obrotowe - Zobowiązania krótkoterminowe

Cykl konwersji gotówki (CCC):
CCC = DSO + DIO - DPO

DSO = Dni spłaty należności
DIO = Dni rotacji zapasów
DPO = Dni spłaty zobowiązań

Krótszy cykl = mniej gotówki związanej w działalności.`,
    keyPoints: [
      "Kapitał obrotowy netto > 0 to zdrowa sytuacja",
      "CCC mierzy czas zamrożenia gotówki",
      "Zarządzanie zapasami, należnościami, zobowiązaniami",
      "Trade credit = finansowanie od dostawców",
    ],
  },
  "3-5": {
    theory: `Struktura kapitału to proporcja między kapitałem własnym a zobowiązaniami.

Dźwignia finansowa (leverage):
• Zwiększa zwrot dla właścicieli
• Zwiększa ryzyko

Teoria Modiglianiego-Millera:
W świecie bez podatków struktura kapitału nie ma znaczenia.
Z podatkami - dług jest tańszy (tarcza podatkowa).

WACC = Średni ważony koszt kapitału
WACC = E/(E+D) × re + D/(E+D) × rd × (1-T)`,
    keyPoints: [
      "Dług jest tańszy od kapitału własnego",
      "Tarcza podatkowa = odsetki zmniejszają podatek",
      "Zbyt duży dług = ryzyko bankructwa",
      "Optymalna struktura minimalizuje WACC",
    ],
  },
  "4-1": {
    theory: `Fintech (Financial Technology) to innowacje technologiczne w usługach finansowych.

Obszary fintech:
• Płatności (PayPal, Stripe, BLIK)
• Lending (Mintos, Twino)
• Insurtech (ubezpieczenia)
• Regtech (zgodność regulacyjna)
• Wealthtech (zarządzanie majątkiem)
• Blockchain/Crypto

Polska jest liderem fintech w regionie CEE.`,
    keyPoints: [
      "Fintech = technologia + finanse",
      "Disruptive innovation w bankowości",
      "BLIK to polski sukces fintech",
      "Sandbox regulacyjny dla innowacji",
    ],
  },
  "4-2": {
    theory: `Blockchain to rozproszona baza danych, gdzie dane są przechowywane w blokach połączonych kryptograficznie.

Cechy blockchain:
• Decentralizacja
• Niezmienność
• Transparentność
• Bezpieczeństwo

Kryptowaluty:
• Bitcoin - pierwsza kryptowaluta (2009)
• Ethereum - smart contracts
• Stablecoiny - powiązane z walutami fiat`,
    keyPoints: [
      "Blockchain = łańcuch bloków",
      "Proof of Work vs Proof of Stake",
      "Smart contracts automatyzują umowy",
      "DeFi = zdecentralizowane finanse",
    ],
  },
  "4-3": {
    theory: `Płatności cyfrowe rewolucjonizują sposób płacenia:

1. BLIK (Polska)
   • 6-cyfrowy kod
   • Płatności mobilne i internetowe
   • P2P (przelewy na telefon)

2. Portfele cyfrowe
   • Apple Pay, Google Pay
   • Tokenizacja kart

3. Płatności natychmiastowe
   • SEPA Instant
   • Express Elixir

4. Buy Now Pay Later (BNPL)
   • Klarna, PayPo
   • Płatność odroczona`,
    keyPoints: [
      "BLIK - najpopularniejszy w Polsce",
      "Tokenizacja zwiększa bezpieczeństwo",
      "Płatności zbliżeniowe dominują",
      "BNPL rośnie ale budzi kontrowersje",
    ],
  },
  "4-4": {
    theory: `Open Banking to koncepcja dzielenia się danymi bankowymi za zgodą klienta.

PSD2 (Payment Services Directive 2):
• Obowiązuje od 2019 roku
• Banki muszą udostępnić API
• Usługi TPP (Third Party Providers)

Rodzaje usług:
• AIS (Account Information Service)
• PIS (Payment Initiation Service)
• AISP/PISP - dostawcy usług

Korzyści:
• Większa konkurencja
• Innowacyjne usługi
• Lepsze doświadczenie użytkownika`,
    keyPoints: [
      "PSD2 wymaga silnej autoryzacji (SCA)",
      "API bankowe otwierają dane",
      "TPP mogą inicjować płatności",
      "Open Banking zwiększa konkurencję",
    ],
  },
  "4-5": {
    theory: `Sztuczna inteligencja i Machine Learning transformują sektor finansowy:

Zastosowania:
1. Scoring kredytowy
   • Analiza tysięcy zmiennych
   • Szybsze decyzje

2. Wykrywanie fraudów
   • Real-time monitoring
   • Anomaly detection

3. Robo-advisors
   • Automatyczne zarządzanie portfelem
   • Niższe koszty

4. Chatboty i obsługa klienta
5. Algorytmiczny trading`,
    keyPoints: [
      "AI poprawia scoring kredytowy",
      "ML wykrywa oszustwa w czasie rzeczywistym",
      "Robo-advisors demokratyzują inwestowanie",
      "Explainable AI ważne dla regulatorów",
    ],
  },
  // === KURS 5: FINANSE OSOBISTE ===
  "5-1": {
    theory: `Budżet domowy to plan zarządzania pieniędzmi, który pomaga kontrolować wydatki i osiągać cele finansowe.

Metoda 50/30/20:
• 50% - Potrzeby (czynsz, jedzenie, rachunki)
• 30% - Chciejstwa (rozrywka, hobby)
• 20% - Oszczędności i spłata długów

Jak stworzyć budżet:
1. Policz dochody netto
2. Śledź wydatki przez miesiąc
3. Podziel na kategorie
4. Ustal limity
5. Monitoruj i koryguj`,
    example: "Dochód 5000 zł netto:\n• 2500 zł - Potrzeby\n• 1500 zł - Chciejstwa\n• 1000 zł - Oszczędności",
    keyPoints: [
      "Reguła 50/30/20 to dobry początek",
      "Śledź KAŻDY wydatek",
      "Budżet to narzędzie, nie ograniczenie",
      "Rewizja budżetu co miesiąc",
    ],
  },
  "5-2": {
    theory: `Oszczędzanie to fundament zdrowia finansowego. Cele SMART pomagają je osiągnąć.

SMART:
• Specific (Konkretny) - „Oszczędzę 10 000 zł"
• Measurable (Mierzalny) - „Odkładam 500 zł/mies"
• Achievable (Osiągalny) - Realistyczny do dochodu
• Relevant (Istotny) - Ważny dla Ciebie
• Time-bound (Określony w czasie) - „Do grudnia 2025"

Metody oszczędzania:
1. Zapłać najpierw sobie - przelew automatyczny
2. Metoda kopert (kategorie)
3. Challenge 52 tygodni
4. No-spend days`,
    keyPoints: [
      "Automatyzuj oszczędzanie",
      "Cel konkretny = większa motywacja",
      "Nawet małe kwoty się liczą",
      "Osobne konto na oszczędności",
    ],
  },
  "5-3": {
    theory: `Fundusz awaryjny to poduszka finansowa na nieprzewidziane wydatki.

Ile oszczędzać:
• Minimum: 3 miesiące wydatków
• Optymalne: 6 miesięcy wydatków
• Freelancerzy: 9-12 miesięcy

Na co fundusz awaryjny:
✅ Utrata pracy
✅ Awaria samochodu
✅ Naprawa sprzętu
✅ Niespodziewane leczenie

Na co NIE:
❌ Wakacje
❌ Nowy telefon
❌ Prezenty`,
    example: "Wydatki miesięczne: 4000 zł\n• Minimum: 12 000 zł\n• Optymalne: 24 000 zł",
    keyPoints: [
      "3-6 miesięcy wydatków to minimum",
      "Trzymaj na koncie oszczędnościowym (płynność)",
      "Nie inwestuj funduszu awaryjnego",
      "Uzupełniaj po każdym użyciu",
    ],
  },
  "5-4": {
    theory: `Kredyty konsumpcyjne - kiedy są sensowne, a kiedy nie?

Dobre zadłużenie:
• Inwestycja w edukację
• Niezbędne narzędzia do pracy
• Kredyt hipoteczny (dom to aktywo)

Złe zadłużenie:
• Gadżety i elektronika
• Wakacje na kredyt
• Chwilówki (nawet 1000% RRSO!)

Przed wzięciem kredytu sprawdź:
1. RRSO (Rzeczywista Roczna Stopa)
2. Całkowity koszt kredytu
3. Możliwość wcześniejszej spłaty`,
    keyPoints: [
      "RRSO to jedyny porównywalny wskaźnik",
      "Chwilówki = finansowa katastrofa",
      "Zadłużenie na inwestycję ≠ konsumpcję",
      "Rata max 30% dochodu netto",
    ],
  },
  "5-5": {
    theory: `Planowanie emerytury - im wcześniej zaczniesz, tym lepiej dzięki sile procentu składanego.

Filary emerytury w Polsce:
1. ZUS (I filar) - obowiązkowy
2. OFE (II filar) - opcjonalny
3. PPK, IKE, IKZE (III filar) - dobrowolny

IKE vs IKZE:
• IKE - brak podatku przy wypłacie (po 60. roku życia)
• IKZE - odliczenie od PIT teraz, podatek 10% przy wypłacie

PPK:
• Wpłata pracownika: 2% (można więcej)
• Dopłata pracodawcy: 1.5%
• Dopłata państwa: 250 zł/rok + 240 zł jednorazowo`,
    example: "100 zł/mies przez 40 lat przy 7% rocznie = ~262 000 zł\n(wpłaciłeś 48 000 zł, odsetki = 214 000 zł)",
    keyPoints: [
      "Czas = największy sprzymierzeniec",
      "PPK = darmowe pieniądze od pracodawcy",
      "IKE/IKZE - ulgi podatkowe",
      "Zacznij od 10% dochodu",
    ],
  },
  // === KURS 6: INWESTOWANIE NA GPW ===
  "6-1": {
    theory: `Giełda Papierów Wartościowych to zorganizowany rynek, gdzie kupuje się i sprzedaje papiery wartościowe.

GPW w Warszawie:
• Założona w 1991 roku
• Największa giełda w Europie Środkowej
• Notowanych ~400 spółek

Indeksy GPW:
• WIG - wszystkie spółki
• WIG20 - 20 największych
• mWIG40 - średnie spółki
• sWIG80 - małe spółki

Sesja giełdowa: 9:00 - 17:05`,
    keyPoints: [
      "GPW działa od 1991 roku",
      "WIG20 = 20 największych spółek",
      "Giełda to rynek wtórny (kupujesz od innych)",
      "Akcje = udziały w spółce",
    ],
  },
  "6-2": {
    theory: `Rachunek maklerski to konto do handlu papierami wartościowymi.

Jak wybrać biuro maklerskie:
• Prowizje (0.19-0.39%)
• Minimalna opłata (3-5 zł)
• Platforma transakcyjna
• Dostęp do zagranicznych rynków
• Obsługa IKE/IKZE

Popularne biura maklerskie w Polsce:
• mBank (eMakler)
• XTB
• Bossa (BOŚ)
• DM PKO BP
• DM BDM`,
    keyPoints: [
      "Porównaj prowizje przed wyborem",
      "IKE/IKZE - sprawdź czy oferują",
      "Platforma musi być wygodna dla Ciebie",
      "Wypłata dywidendy - automatyczna",
    ],
  },
  "6-3": {
    theory: `Podstawowe instrumenty inwestycyjne:

AKCJE
• Udziały w spółce
• Dywidendy + wzrost kursu
• Wysokie ryzyko/wysoki potencjalny zysk

OBLIGACJE
• Pożyczka dla emitenta
• Stały kupon (odsetki)
• Niższe ryzyko, niższy zysk

ETF (Exchange-Traded Fund)
• Fundusz notowany jak akcja
• Śledzi indeks (np. WIG20)
• Dywersyfikacja w jednym zakupie
• Niskie koszty (TER 0.1-0.5%)`,
    example: "ETF na WIG20 = kupujesz kawałek wszystkich 20 największych spółek",
    keyPoints: [
      "Akcje - właściciel spółki",
      "Obligacje - wierzyciel",
      "ETF - tani sposób na dywersyfikację",
      "Zacznij od ETF-ów!",
    ],
  },
  "6-4": {
    theory: `Analiza fundamentalna ocenia wartość spółki na podstawie danych finansowych.

Kluczowe wskaźniki:
• P/E (Cena/Zysk) - ile płacisz za 1 zł zysku
• P/BV (Cena/Wartość księgowa)
• ROE - rentowność kapitału własnego
• Dywidenda - stopa dywidendy

Gdzie szukać danych:
• Raporty kwartalne i roczne
• Strony spółek (Relacje Inwestorskie)
• Bankier.pl, Stooq.pl
• ESPI (oficjalne komunikaty)`,
    example: "P/E = 15 i ROE = 20% to dobra spółka\nP/E = 50 i ROE = 5% to droga i słaba",
    keyPoints: [
      "P/E niskie = tania, ale sprawdź dlaczego",
      "ROE > 15% to dobry wynik",
      "Spółka dywidendowa = stabilny dochód",
      "Czytaj raporty finansowe!",
    ],
  },
  "6-5": {
    theory: `Budowanie portfela inwestycyjnego - jak zminimalizować ryzyko?

Dywersyfikacja:
• Różne spółki (min. 10-15)
• Różne sektory
• Różne klasy aktywów
• Różne regiony geograficzne

Przykładowy portfel początkującego:
• 60% ETF na szeroki rynek (np. MSCI World)
• 20% Obligacje skarbowe
• 10% ETF na rynki wschodzące
• 10% Złoto/surowce

Strategia DCA:
Inwestuj regularnie stałą kwotę (np. 500 zł/mies)`,
    keyPoints: [
      "Nie wkładaj wszystkiego w jedną spółkę",
      "ETF = natychmiastowa dywersyfikacja",
      "DCA redukuje ryzyko złego timingu",
      "Inwestuj długoterminowo (min. 5 lat)",
    ],
  },
  // === KURS 7: PODATKI W POLSCE ===
  "7-1": {
    theory: `System podatkowy w Polsce obejmuje wiele rodzajów podatków.

Główne podatki:
• PIT - podatek dochodowy od osób fizycznych
• CIT - podatek dochodowy od osób prawnych
• VAT - podatek od towarów i usług
• PCC - podatek od czynności cywilnoprawnych
• Podatek od nieruchomości

Instytucje:
• Urząd Skarbowy - pobór podatków
• KAS (Krajowa Administracja Skarbowa)
• Ministerstwo Finansów`,
    keyPoints: [
      "PIT płacą osoby fizyczne",
      "CIT płacą spółki i firmy",
      "VAT jest w cenie każdego produktu",
      "Roczne zeznanie PIT do 30 kwietnia",
    ],
  },
  "7-2": {
    theory: `PIT (Personal Income Tax) - podatek od dochodów osób fizycznych.

Skala podatkowa 2024:
• Do 120 000 zł: 12%
• Powyżej 120 000 zł: 32%

Kwota wolna: 30 000 zł (do tej kwoty nie płacisz PIT)

Formy opodatkowania działalności:
• Skala podatkowa (12%/32%)
• Podatek liniowy (19%)
• Ryczałt (2-17% od przychodu)

Podatek Belki: 19% od zysków kapitałowych`,
    example: "Dochód 100 000 zł:\nPodatek = (100000-30000) × 12% = 8 400 zł",
    keyPoints: [
      "Kwota wolna = 30 000 zł",
      "Pierwszy próg = 12% do 120 000 zł",
      "Drugi próg = 32% powyżej",
      "Liniowy 19% opłaca się od ~150 000 zł dochodu",
    ],
  },
  "7-3": {
    theory: `VAT (Value Added Tax) - podatek od wartości dodanej.

Stawki VAT w Polsce:
• 23% - podstawowa
• 8% - żywność, budownictwo
• 5% - książki, pieczywo
• 0% - eksport

Mechanizm VAT:
1. Kupujesz z VAT (VAT naliczony)
2. Sprzedajesz z VAT (VAT należny)
3. Płacisz różnicę do US

JPK_VAT - Jednolity Plik Kontrolny
Obowiązkowy raport miesięczny do US`,
    example: "Kupujesz za 1000 zł + 230 zł VAT\nSprzedajesz za 1500 zł + 345 zł VAT\nPłacisz do US: 345 - 230 = 115 zł",
    keyPoints: [
      "VAT to podatek pośredni",
      "Przedsiębiorca odlicza VAT od zakupów",
      "Konsument płaci całość",
      "JPK_VAT co miesiąc",
    ],
  },
  "7-4": {
    theory: `Ulgi i odliczenia zmniejszają podatek do zapłaty.

Popularne ulgi PIT:
• Ulga na dziecko: 1112.04 zł na pierwsze i drugie dziecko
• Ulga termomodernizacyjna: do 53 000 zł
• Ulga internetowa: do 760 zł
• Ulga rehabilitacyjna
• Ulga na IKZE: do 9 388,80 zł (2024)

Odliczenia od dochodu:
• Składki ZUS
• Darowizny (do 6% dochodu)
• Ulga B+R (dla firm)`,
    keyPoints: [
      "Ulgi zmniejszają podatek do zapłaty",
      "IKZE = odliczenie od dochodu",
      "Ulga na dziecko - sprawdź limit dochodu",
      "Zachowuj faktury i dokumenty",
    ],
  },
  "7-5": {
    theory: `CIT (Corporate Income Tax) - podatek od osób prawnych.

Stawki CIT:
• 19% - standardowa
• 9% - mali podatnicy (do 2 mln EUR)

Estoński CIT:
• Podatek tylko od wypłacanych zysków
• Reinwestowane zyski = 0% CIT
• Stawka: 10% (mali) lub 20% (duzi)

IP Box:
• 5% CIT od dochodów z własności intelektualnej
• Dotyczy: patenty, programy komputerowe
• Trzeba prowadzić ewidencję B+R`,
    example: "Spółka zarabia 500 000 zł\nEstoński CIT: nie wypłaca = 0 zł podatku\nZwykły CIT: 500 000 × 19% = 95 000 zł",
    keyPoints: [
      "Mały podatnik = 9% CIT",
      "Estoński CIT = odroczony podatek",
      "IP Box = 5% dla innowacyjnych",
      "Planowanie podatkowe jest legalne",
    ],
  },
  // === KURS 8: EXCEL DLA FINANSISTÓW ===
  "8-1": {
    theory: `Formuły finansowe w Excelu - niezbędne narzędzia analityka.

Podstawowe funkcje:
• NPV(stopa; wartości) - wartość bieżąca netto
• IRR(wartości; przypuszczenie) - wewnętrzna stopa zwrotu
• PMT(stopa; okresy; pv) - rata kredytu
• PV(stopa; okresy; płatność) - wartość obecna
• FV(stopa; okresy; płatność) - wartość przyszła

Przykład PMT:
=PMT(0.05/12; 360; -500000)
Rata kredytu 500 000 zł, 5%, 30 lat = 2 684 zł`,
    example: "NPV dla inwestycji:\n=NPV(10%; B2:B5) + B1\ngdzie B1 = -100000, B2:B5 = przepływy",
    keyPoints: [
      "Stopa zawsze jako ułamek dziesiętny",
      "Przy PMT: PV ujemne = pożyczasz",
      "IRR wymaga przepływów + i -",
      "NPV nie uwzględnia roku 0 automatycznie",
    ],
  },
  "8-2": {
    theory: `Tabele przestawne to najpotężniejsze narzędzie analizy danych w Excelu.

Tworzenie tabeli przestawnej:
1. Zaznacz dane
2. Wstaw → Tabela przestawna
3. Przeciągnij pola do obszarów

Obszary:
• Wiersze - kategorie (np. klienci)
• Kolumny - podkategorie (np. miesiące)
• Wartości - liczby (suma, średnia, liczba)
• Filtry - ograniczenia danych`,
    keyPoints: [
      "Dane muszą mieć nagłówki",
      "Jedna tabela przestawna = jedno źródło",
      "Odśwież po zmianach danych",
      "Grupowanie dat = analiza po miesiącach",
    ],
  },
  "8-3": {
    theory: `Wykresy finansowe pomagają wizualizować dane i trendy.

Typy wykresów:
• Liniowy - trendy w czasie
• Słupkowy - porównania
• Kołowy - struktura (max 6 kategorii)
• Wodospadowy - zmiany narastające
• Sparkline - mini wykresy w komórce

Wykres wodospadowy:
Idealny do pokazania jak wynik przechodzi od przychodu do zysku netto (mostek)`,
    keyPoints: [
      "Mniej = więcej (prostota)",
      "Jeden wykres = jedna wiadomość",
      "Kolory konsekwentne",
      "Podpisuj osie!",
    ],
  },
  "8-4": {
    theory: `Modelowanie finansowe to budowa uproszczonego obrazu finansowego firmy lub projektu.

Struktura modelu 3-statement:
1. Rachunek zysków i strat (P&L)
2. Bilans (BS)
3. Przepływy pieniężne (CF)

Zasady modelowania:
• Oddziel założenia od obliczeń
• Jeden wiersz = jedna formuła
• Używaj kolorów (niebieski = input)
• Weryfikuj: Aktywa = Pasywa
• Analiza wrażliwości (co jeśli?)`,
    keyPoints: [
      "Założenia na osobnym arkuszu",
      "Formuły powinny iść tylko w prawo/dół",
      "Sprawdzaj spójność modelu",
      "Scenario Manager do analizy wariantów",
    ],
  },
  "8-5": {
    theory: `VBA (Visual Basic for Applications) to język do automatyzacji Excela.

Podstawy VBA:
• Alt+F11 - otwiera edytor VBA
• Sub NazwaMakra() ... End Sub
• Nagrywanie makr: Deweloper → Nagraj makro

Przykład makra:
Sub FormatujRaport()
    Range("A1:D1").Font.Bold = True
    Range("A1:D1").Interior.Color = RGB(0, 112, 192)
End Sub

Zastosowania:
• Automatyczne raporty
• Formatowanie danych
• Import/export plików`,
    example: 'Sub SumaZakresu()\n    Dim suma As Double\n    suma = Application.Sum(Range("A1:A10"))\n    MsgBox "Suma: " & suma\nEnd Sub',
    keyPoints: [
      "VBA oszczędza godziny pracy",
      "Nagrywanie makr to dobry start",
      "Zapisz jako .xlsm (z obsługą makr)",
      "Ostrożnie z makrami z internetu!",
    ],
  },
};

export default function KursyPage() {
  const { courses, completeLesson } = useStore();
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<string | null>(null);
  const [showCompletion, setShowCompletion] = useState(false);

  const course = courses.find((c) => c.id === selectedCourse);
  const lesson = course?.lessons.find((l) => l.id === selectedLesson);
  const content = lesson ? lessonContent[lesson.id] : null;

  const handleCompleteLesson = () => {
    if (selectedCourse && selectedLesson) {
      completeLesson(selectedCourse, selectedLesson);
      setShowCompletion(true);
      setTimeout(() => setShowCompletion(false), 2000);
    }
  };

  const getNextLesson = () => {
    if (!course || !lesson) return null;
    const currentIndex = course.lessons.findIndex((l) => l.id === lesson.id);
    return course.lessons[currentIndex + 1] || null;
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        {(selectedCourse || selectedLesson) && (
          <button
            onClick={() => {
              if (selectedLesson) {
                setSelectedLesson(null);
              } else {
                setSelectedCourse(null);
              }
            }}
            className="btn btn-outline"
          >
            <ArrowLeft className="w-4 h-4" />
            Powrót
          </button>
        )}
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-[var(--primary)]" />
            {selectedLesson ? lesson?.title : selectedCourse ? course?.title : "Kursy"}
          </h1>
          <p className="text-[var(--muted)]">
            {selectedLesson
              ? `${course?.title} - Lekcja ${(course?.lessons.findIndex((l) => l.id === selectedLesson) ?? 0) + 1}`
              : selectedCourse
              ? course?.description
              : "Wybierz kurs i rozpocznij naukę"}
          </p>
        </div>
      </div>

      {/* Course List */}
      {!selectedCourse && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {courses.map((c) => {
            const courseStyle = getCourseIcon(c.category);
            const CourseIcon = courseStyle.icon;
            return (
            <motion.div
              key={c.id}
              whileHover={{ scale: 1.02 }}
              onClick={() => setSelectedCourse(c.id)}
              className={`card cursor-pointer overflow-hidden`}
            >
              <div className={`h-2 bg-gradient-to-r ${categoryColors[c.category]}`} />
              <div className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${categoryColors[c.category]} flex items-center justify-center text-white`}
                  >
                    <CourseIcon className="w-7 h-7" />
                  </div>
                  <div className="flex-1">
                    <span className="text-xs font-medium text-[var(--muted)] uppercase tracking-wide">
                      {categoryLabels[c.category]}
                    </span>
                    <h2 className="text-xl font-bold">{c.title}</h2>
                  </div>
                </div>
                <p className="text-[var(--muted)] mb-4">{c.description}</p>

                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-2 text-sm text-[var(--muted)]">
                    <BookOpen className="w-4 h-4" />
                    {c.lessons.length} lekcji
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[var(--muted)]">
                    <Clock className="w-4 h-4" />
                    {c.lessons.reduce((acc, l) => acc + l.duration, 0)} min
                  </div>
                </div>

                <ProgressBar value={c.progress} />
                <p className="text-sm text-[var(--muted)]">{c.progress}% ukończono</p>
              </div>
            </motion.div>
            );
          })}
        </motion.div>
      )}

      {/* Lesson List */}
      {selectedCourse && !selectedLesson && course && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-4"
        >
          {course.lessons.map((l, index) => {
            const isLocked = index > 0 && !course.lessons[index - 1].completed;
            return (
              <motion.div
                key={l.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => !isLocked && setSelectedLesson(l.id)}
                className={`card flex items-center gap-4 transition-all ${
                  isLocked
                    ? "opacity-50 cursor-not-allowed"
                    : "cursor-pointer hover:border-[var(--primary)]"
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    l.completed
                      ? "bg-green-100 dark:bg-green-900/30 text-green-500"
                      : isLocked
                      ? "bg-gray-100 dark:bg-gray-800 text-gray-400"
                      : "bg-[var(--primary)]/10 text-[var(--primary)]"
                  }`}
                >
                  {l.completed ? (
                    <CheckCircle className="w-6 h-6" />
                  ) : isLocked ? (
                    <Lock className="w-6 h-6" />
                  ) : (
                    <Play className="w-6 h-6" />
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">{l.title}</h3>
                  <div className="flex items-center gap-4 text-sm text-[var(--muted)]">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {l.duration} min
                    </span>
                    <span>Lekcja {index + 1}</span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-[var(--muted)]" />
              </motion.div>
            );
          })}
        </motion.div>
      )}

      {/* Lesson Content */}
      {selectedLesson && lesson && content && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Theory Card */}
          <div className="card">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[var(--primary)]" />
              Teoria
            </h2>
            <div className="prose prose-lg dark:prose-invert max-w-none">
              {content.theory.split("\n\n").map((paragraph, i) => (
                <p key={i} className="whitespace-pre-line mb-4">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Example Card */}
          {content.example && (
            <div className="card bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
              <h2 className="text-xl font-bold mb-4 text-blue-700 dark:text-blue-300 flex items-center gap-2">
                <Lightbulb className="w-5 h-5" />
                Przykład
              </h2>
              <p className="whitespace-pre-line">{content.example}</p>
            </div>
          )}

          {/* Key Points */}
          <div className="card bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
            <h2 className="text-xl font-bold mb-4 text-green-700 dark:text-green-300 flex items-center gap-2">
              <CheckSquare className="w-5 h-5" />
              Kluczowe punkty
            </h2>
            <ul className="space-y-3">
              {content.keyPoints.map((point, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-green-500 text-white flex items-center justify-center text-sm flex-shrink-0">
                    {i + 1}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Actions */}
          <div className="flex gap-4">
            {!lesson.completed && (
              <button
                onClick={handleCompleteLesson}
                className="btn btn-primary flex-1"
              >
                <CheckCircle className="w-5 h-5" />
                Oznacz jako ukończone (+25 XP)
              </button>
            )}
            {getNextLesson() && (
              <button
                onClick={() => setSelectedLesson(getNextLesson()!.id)}
                className="btn btn-outline"
              >
                Następna lekcja
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Completion animation */}
          <AnimatePresence>
            {showCompletion && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                className="fixed inset-0 flex items-center justify-center z-50 bg-black/50"
              >
                <div className="bg-white dark:bg-[var(--card)] rounded-3xl p-8 text-center">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center">
                    <CheckCircle className="w-10 h-10 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold mb-2">Lekcja ukończona!</h2>
                  <p className="text-[var(--muted)]">+25 XP</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
