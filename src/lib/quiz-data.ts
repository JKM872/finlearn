import { QuizQuestion } from "./store";

export const quizQuestions: QuizQuestion[] = [
  // ==================== RACHUNKOWOŚĆ (30 pytań) ====================
  {
    id: "acc-1",
    question: "Które z poniższych NIE jest aktywem?",
    options: ["Zapasy", "Należności", "Kapitał zakładowy", "Środki pieniężne"],
    correctIndex: 2,
    explanation: "Kapitał zakładowy jest częścią pasywów (kapitału własnego), nie aktywów. Aktywa to zasoby kontrolowane przez jednostkę.",
    category: "Rachunkowość",
  },
  {
    id: "acc-2",
    question: "Zasada ciągłości (kontynuacji działania) oznacza, że:",
    options: [
      "Firma będzie prowadzić działalność w dającej się przewidzieć przyszłości",
      "Wszystkie transakcje muszą być ciągłe",
      "Księgi muszą być prowadzone nieprzerwanie",
      "Sprawozdania muszą być składane co miesiąc"
    ],
    correctIndex: 0,
    explanation: "Zasada kontynuacji działania zakłada, że jednostka będzie kontynuować działalność gospodarczą w dającej się przewidzieć przyszłości.",
    category: "Rachunkowość",
  },
  {
    id: "acc-3",
    question: "Jeśli firma kupuje towary za 10 000 zł z odroczonym terminem płatności, to:",
    options: [
      "Aktywa rosną o 10 000 zł, pasywa rosną o 10 000 zł",
      "Aktywa rosną o 10 000 zł, pasywa spadają o 10 000 zł",
      "Aktywa spadają o 10 000 zł, pasywa rosną o 10 000 zł",
      "Nie ma zmian w bilansie"
    ],
    correctIndex: 0,
    explanation: "Zapasy (aktywa) rosną o 10 000 zł, a zobowiązania (pasywa) rosną o 10 000 zł. Bilans pozostaje zrównoważony.",
    category: "Rachunkowość",
  },
  {
    id: "acc-4",
    question: "Amortyzacja to:",
    options: [
      "Spadek wartości rynkowej aktywów",
      "Systematyczne rozłożenie kosztu aktywa w czasie jego użytkowania",
      "Utrata wartości spowodowana inflacją",
      "Naprawa środków trwałych"
    ],
    correctIndex: 1,
    explanation: "Amortyzacja to systematyczne rozłożenie wartości podlegającej amortyzacji środka trwałego przez okres jego ekonomicznej użyteczności.",
    category: "Rachunkowość",
  },
  {
    id: "acc-5",
    question: "Rachunek zysków i strat pokazuje:",
    options: [
      "Stan majątku firmy na dany dzień",
      "Przychody i koszty w danym okresie",
      "Przepływy pieniężne",
      "Zmiany w kapitale własnym"
    ],
    correctIndex: 1,
    explanation: "Rachunek zysków i strat (rachunek wyników) prezentuje przychody, koszty i wynik finansowy za dany okres obrachunkowy.",
    category: "Rachunkowość",
  },
  {
    id: "acc-6",
    question: "Który zespół kont obejmuje środki pieniężne?",
    options: ["Zespół 0", "Zespół 1", "Zespół 2", "Zespół 3"],
    correctIndex: 1,
    explanation: "Zespół 1 w polskim planie kont obejmuje środki pieniężne, rachunki bankowe i inne aktywa pieniężne.",
    category: "Rachunkowość",
  },
  {
    id: "acc-7",
    question: "LIFO to metoda wyceny zapasów polegająca na:",
    options: [
      "Pierwsze weszło, pierwsze wyszło",
      "Ostatnie weszło, pierwsze wyszło",
      "Wycena według cen średnioważonych",
      "Wycena według cen ewidencyjnych"
    ],
    correctIndex: 1,
    explanation: "LIFO (Last In, First Out) zakłada, że najnowsze zapasy są wydawane jako pierwsze. W Polsce metoda ta jest zabroniona przez ustawę o rachunkowości.",
    category: "Rachunkowość",
  },
  {
    id: "acc-8",
    question: "Rezerwy na zobowiązania to:",
    options: [
      "Aktywa zarezerwowane na określony cel",
      "Zobowiązania, których kwota lub termin są niepewne",
      "Kapitał rezerwowy spółki",
      "Fundusz remontowy"
    ],
    correctIndex: 1,
    explanation: "Rezerwy to zobowiązania, których termin wymagalności lub kwota nie są pewne, np. rezerwy na naprawy gwarancyjne.",
    category: "Rachunkowość",
  },
  {
    id: "acc-9",
    question: "Odpis aktualizujący należności tworzymy, gdy:",
    options: [
      "Kontrahent płaci przed terminem",
      "Istnieje ryzyko nieściągalności należności",
      "Chcemy zwiększyć zysk",
      "Zmienia się kurs walutowy"
    ],
    correctIndex: 1,
    explanation: "Odpis aktualizujący zmniejsza wartość należności do kwoty możliwej do odzyskania, gdy istnieje ryzyko, że dłużnik nie zapłaci.",
    category: "Rachunkowość",
  },
  {
    id: "acc-10",
    question: "Która zasada rachunkowości wymaga, by przychody były przypisane do okresu, w którym powstały?",
    options: [
      "Zasada ostrożności",
      "Zasada memoriału",
      "Zasada ciągłości",
      "Zasada istotności"
    ],
    correctIndex: 1,
    explanation: "Zasada memoriału (accrual basis) wymaga ujmowania przychodów i kosztów w okresie, którego dotyczą, niezależnie od momentu płatności.",
    category: "Rachunkowość",
  },
  {
    id: "acc-11",
    question: "Różnica między przychodami a kosztami uzyskania przychodów to:",
    options: [
      "Zysk brutto",
      "Zysk operacyjny",
      "Zysk netto",
      "Dochód podatkowy"
    ],
    correctIndex: 3,
    explanation: "Dochód podatkowy to podstawa opodatkowania, stanowiąca różnicę między przychodami a kosztami uzyskania przychodów.",
    category: "Rachunkowość",
  },
  {
    id: "acc-12",
    question: "Środek trwały o wartości początkowej 10 000 zł i stawce amortyzacji 20% będzie amortyzowany przez:",
    options: ["3 lata", "4 lata", "5 lat", "10 lat"],
    correctIndex: 2,
    explanation: "Przy stawce 20% rocznie, środek trwały będzie w pełni zamortyzowany po 5 latach (100% / 20% = 5 lat).",
    category: "Rachunkowość",
  },
  {
    id: "acc-13",
    question: "Konsolidacja sprawozdań finansowych jest wymagana dla:",
    options: [
      "Wszystkich spółek akcyjnych",
      "Grup kapitałowych",
      "Spółek notowanych na giełdzie",
      "Dużych przedsiębiorstw"
    ],
    correctIndex: 1,
    explanation: "Konsolidacja polega na sporządzeniu skonsolidowanego sprawozdania finansowego przez jednostkę dominującą dla całej grupy kapitałowej.",
    category: "Rachunkowość",
  },
  {
    id: "acc-14",
    question: "Który dokument potwierdza przyjęcie towaru do magazynu?",
    options: ["PZ", "WZ", "RW", "MM"],
    correctIndex: 0,
    explanation: "PZ (Przyjęcie Zewnętrzne) dokumentuje przyjęcie towaru od dostawcy. WZ to wydanie, RW to rozchód wewnętrzny, MM to przesunięcie.",
    category: "Rachunkowość",
  },
  {
    id: "acc-15",
    question: "Goodwill (wartość firmy) powstaje przy:",
    options: [
      "Założeniu nowej spółki",
      "Przejęciu innej firmy za cenę wyższą niż wartość aktywów netto",
      "Uzyskaniu kredytu bankowego",
      "Emisji akcji"
    ],
    correctIndex: 1,
    explanation: "Goodwill to nadwyżka ceny nabycia przedsiębiorstwa nad wartością godziwą przejętych aktywów netto.",
    category: "Rachunkowość",
  },
  
  // ==================== BANKOWOŚĆ (30 pytań) ====================
  {
    id: "bank-1",
    question: "WIBOR to:",
    options: [
      "Stopa procentowa NBP",
      "Referencyjna stopa międzybankowa w Polsce",
      "Stopa inflacji",
      "Kurs wymiany walut"
    ],
    correctIndex: 1,
    explanation: "WIBOR (Warsaw Interbank Offered Rate) to referencyjna stopa procentowa po jakiej banki w Polsce pożyczają sobie pieniądze.",
    category: "Bankowość",
  },
  {
    id: "bank-2",
    question: "Wskaźnik DTI (Debt-to-Income) określa:",
    options: [
      "Stosunek zadłużenia do majątku",
      "Stosunek rat kredytów do dochodu",
      "Stosunek kapitału do aktywów",
      "Stosunek depozytów do kredytów"
    ],
    correctIndex: 1,
    explanation: "DTI to wskaźnik obciążenia dochodów spłatami - pokazuje jaka część dochodu przeznaczana jest na spłatę rat kredytów.",
    category: "Bankowość",
  },
  {
    id: "bank-3",
    question: "Bankowy Fundusz Gwarancyjny gwarantuje depozyty do kwoty:",
    options: [
      "50 000 EUR",
      "100 000 EUR",
      "150 000 EUR",
      "200 000 EUR"
    ],
    correctIndex: 1,
    explanation: "BFG gwarantuje depozyty do równowartości 100 000 EUR na jednego deponenta w jednym banku.",
    category: "Bankowość",
  },
  {
    id: "bank-4",
    question: "Scoring kredytowy to:",
    options: [
      "Wysokość kredytu",
      "Punktowa ocena wiarygodności kredytowej",
      "Oprocentowanie kredytu",
      "Okres spłaty kredytu"
    ],
    correctIndex: 1,
    explanation: "Scoring kredytowy to system punktowej oceny wiarygodności kredytowej klienta, uwzględniający historię kredytową, dochody i inne czynniki.",
    category: "Bankowość",
  },
  {
    id: "bank-5",
    question: "RRSO (Rzeczywista Roczna Stopa Oprocentowania) uwzględnia:",
    options: [
      "Tylko odsetki",
      "Wszystkie koszty kredytu (odsetki, prowizje, ubezpieczenia)",
      "Tylko prowizję",
      "Tylko inflację"
    ],
    correctIndex: 1,
    explanation: "RRSO to całkowity koszt kredytu wyrażony jako roczna stopa procentowa, uwzględniająca wszystkie koszty: odsetki, prowizje, ubezpieczenia itp.",
    category: "Bankowość",
  },
  {
    id: "bank-6",
    question: "Rezerwa obowiązkowa to:",
    options: [
      "Fundusz gwarantowania depozytów",
      "Część depozytów, którą bank musi utrzymywać w NBP",
      "Kapitał własny banku",
      "Zabezpieczenie kredytów"
    ],
    correctIndex: 1,
    explanation: "Rezerwa obowiązkowa to część środków pieniężnych zgromadzonych w banku, która musi być utrzymywana na rachunku w NBP.",
    category: "Bankowość",
  },
  {
    id: "bank-7",
    question: "Który wskaźnik określa stosunek kredytu do wartości nieruchomości?",
    options: ["DTI", "LTV", "CRR", "ROA"],
    correctIndex: 1,
    explanation: "LTV (Loan to Value) to stosunek kwoty kredytu do wartości zabezpieczenia (nieruchomości). Standardowo max 80-90%.",
    category: "Bankowość",
  },
  {
    id: "bank-8",
    question: "Wakacje kredytowe pozwalają na:",
    options: [
      "Wcześniejszą spłatę kredytu",
      "Zawieszenie spłaty rat na określony czas",
      "Obniżenie oprocentowania",
      "Przeniesienie kredytu do innego banku"
    ],
    correctIndex: 1,
    explanation: "Wakacje kredytowe to możliwość zawieszenia spłaty rat (kapitałowych lub całych) na określony czas, zwykle z powodu trudności finansowych.",
    category: "Bankowość",
  },
  {
    id: "bank-9",
    question: "SWIFT to:",
    options: [
      "System płatności natychmiastowych",
      "Międzynarodowy system komunikacji między bankami",
      "Karta płatnicza",
      "Rodzaj kredytu"
    ],
    correctIndex: 1,
    explanation: "SWIFT (Society for Worldwide Interbank Financial Telecommunication) to międzynarodowy system wymiany informacji między bankami.",
    category: "Bankowość",
  },
  {
    id: "bank-10",
    question: "Operacje otwartego rynku polegają na:",
    options: [
      "Udzielaniu kredytów przez banki",
      "Kupowaniu i sprzedawaniu papierów wartościowych przez bank centralny",
      "Emisji akcji przez spółki",
      "Wymianie walut"
    ],
    correctIndex: 1,
    explanation: "Operacje otwartego rynku to zakup lub sprzedaż papierów wartościowych przez NBP w celu regulowania płynności systemu bankowego.",
    category: "Bankowość",
  },
  {
    id: "bank-11",
    question: "Stopa referencyjna NBP wpływa bezpośrednio na:",
    options: [
      "Oprocentowanie lokat",
      "Kurs walutowy",
      "WIBOR",
      "Inflację"
    ],
    correctIndex: 2,
    explanation: "Stopa referencyjna NBP jest głównym narzędziem polityki pieniężnej i bezpośrednio wpływa na poziom stawek WIBOR.",
    category: "Bankowość",
  },
  {
    id: "bank-12",
    question: "Którą instytucją nie jest nadzorowany bank spółdzielczy?",
    options: ["KNF", "NBP", "BFG", "GPW"],
    correctIndex: 3,
    explanation: "GPW (Giełda Papierów Wartościowych) nie nadzoruje banków. Nadzór sprawują KNF (licencje), NBP (system płatniczy), BFG (gwarancje).",
    category: "Bankowość",
  },
  {
    id: "bank-13",
    question: "Spread walutowy to:",
    options: [
      "Kurs średni waluty",
      "Różnica między kursem kupna a sprzedaży",
      "Prowizja za przelew",
      "Oprocentowanie lokaty walutowej"
    ],
    correctIndex: 1,
    explanation: "Spread to różnica między kursem, po którym bank kupuje walutę, a kursem, po którym ją sprzedaje - stanowi zarobek banku.",
    category: "Bankowość",
  },
  {
    id: "bank-14",
    question: "Hipoteka to:",
    options: [
      "Kredyt na zakup nieruchomości",
      "Ograniczone prawo rzeczowe zabezpieczające wierzytelność",
      "Rodzaj ubezpieczenia",
      "Opłata notarialna"
    ],
    correctIndex: 1,
    explanation: "Hipoteka to ograniczone prawo rzeczowe na nieruchomości, które zabezpiecza wierzytelność (np. kredyt) i jest wpisywane do księgi wieczystej.",
    category: "Bankowość",
  },
  {
    id: "bank-15",
    question: "Rata malejąca różni się od równej tym, że:",
    options: [
      "Całkowity koszt kredytu jest niższy",
      "Pierwsza rata jest najniższa",
      "Nie zawiera odsetek",
      "Jest stosowana tylko przy kredytach walutowych"
    ],
    correctIndex: 0,
    explanation: "Przy racie malejącej kapitał jest spłacany równomiernie, więc odsetki maleją. Łączny koszt kredytu jest niższy niż przy racie równej.",
    category: "Bankowość",
  },
  
  // ==================== FINANSE (30 pytań) ====================
  {
    id: "fin-1",
    question: "Jeśli NPV projektu inwestycyjnego jest dodatnie, to:",
    options: [
      "Projekt należy odrzucić",
      "Projekt zwiększy wartość firmy",
      "Projekt jest zbyt ryzykowny",
      "Brakuje danych do oceny"
    ],
    correctIndex: 1,
    explanation: "Dodatnie NPV oznacza, że projekt generuje wartość powyżej kosztu kapitału i zwiększy wartość firmy dla akcjonariuszy.",
    category: "Finanse",
  },
  {
    id: "fin-2",
    question: "IRR (Internal Rate of Return) to stopa dyskontowa, przy której:",
    options: [
      "NPV = 0",
      "NPV jest maksymalne",
      "ROI = 100%",
      "Zysk = Przychody"
    ],
    correctIndex: 0,
    explanation: "IRR to wewnętrzna stopa zwrotu - stopa dyskontowa, przy której wartość bieżąca netto (NPV) projektu wynosi zero.",
    category: "Finanse",
  },
  {
    id: "fin-3",
    question: "Dźwignia finansowa polega na:",
    options: [
      "Zwiększeniu kapitału własnego",
      "Finansowaniu działalności długiem, aby zwiększyć zyski dla właścicieli",
      "Zmniejszeniu kosztów stałych",
      "Zwiększeniu sprzedaży"
    ],
    correctIndex: 1,
    explanation: "Dźwignia finansowa to wykorzystanie kapitału obcego (długu) do finansowania działalności w celu zwiększenia stopy zwrotu z kapitału własnego.",
    category: "Finanse",
  },
  {
    id: "fin-4",
    question: "Wskaźnik ROE (Return on Equity) oblicza się jako:",
    options: [
      "Zysk netto / Aktywa całkowite",
      "Zysk netto / Kapitał własny",
      "Przychody / Kapitał własny",
      "Zysk brutto / Zobowiązania"
    ],
    correctIndex: 1,
    explanation: "ROE = Zysk netto / Kapitał własny × 100%. Mierzy rentowność kapitału własnego - ile zysku generuje każda złotówka kapitału.",
    category: "Finanse",
  },
  {
    id: "fin-5",
    question: "Okres zwrotu inwestycji (Payback Period) to:",
    options: [
      "Czas potrzebny na zwrot nakładów początkowych",
      "Czas trwania inwestycji",
      "Okres gwarancji",
      "Czas do pierwszego zysku"
    ],
    correctIndex: 0,
    explanation: "Payback Period to czas potrzebny, aby skumulowane przepływy pieniężne z inwestycji pokryły początkowy nakład inwestycyjny.",
    category: "Finanse",
  },
  {
    id: "fin-6",
    question: "Beta akcji mierzy:",
    options: [
      "Dywidendę spółki",
      "Ryzyko systematyczne względem rynku",
      "Cenę akcji",
      "Zysk na akcję"
    ],
    correctIndex: 1,
    explanation: "Beta to współczynnik pokazujący wrażliwość stopy zwrotu akcji na zmiany rynkowe. Beta = 1 oznacza ryzyko równe rynkowi.",
    category: "Finanse",
  },
  {
    id: "fin-7",
    question: "WACC (Weighted Average Cost of Capital) to:",
    options: [
      "Oprocentowanie kredytu",
      "Średni ważony koszt kapitału",
      "Wskaźnik rentowności",
      "Stopa inflacji"
    ],
    correctIndex: 1,
    explanation: "WACC to średni ważony koszt kapitału, uwzględniający koszt długu i kapitału własnego ważony ich udziałem w strukturze finansowania.",
    category: "Finanse",
  },
  {
    id: "fin-8",
    question: "Model CAPM służy do:",
    options: [
      "Wyceny obligacji",
      "Określenia wymaganej stopy zwrotu z akcji",
      "Kalkulacji amortyzacji",
      "Prognozowania sprzedaży"
    ],
    correctIndex: 1,
    explanation: "CAPM (Capital Asset Pricing Model) określa wymaganą stopę zwrotu z akcji jako: Rf + β × (Rm - Rf).",
    category: "Finanse",
  },
  {
    id: "fin-9",
    question: "Quick ratio (wskaźnik szybki) nie uwzględnia:",
    options: [
      "Środków pieniężnych",
      "Należności",
      "Zapasów",
      "Krótkoterminowych papierów wartościowych"
    ],
    correctIndex: 2,
    explanation: "Quick ratio = (Aktywa obrotowe - Zapasy) / Zobowiązania krótkoterminowe. Zapasy są wyłączone, bo są najmniej płynne.",
    category: "Finanse",
  },
  {
    id: "fin-10",
    question: "Wartość rezydualna w wycenie DCF to:",
    options: [
      "Wartość likwidacyjna",
      "Wartość przedsiębiorstwa po okresie prognozy",
      "Wartość początkowa inwestycji",
      "Wartość amortyzacji"
    ],
    correctIndex: 1,
    explanation: "Wartość rezydualna (terminalna) to oszacowana wartość przedsiębiorstwa na koniec okresu szczegółowej prognozy w modelu DCF.",
    category: "Finanse",
  },
  {
    id: "fin-11",
    question: "Wskaźnik C/Z (P/E) to stosunek:",
    options: [
      "Ceny do zysku na akcję",
      "Ceny do wartości księgowej",
      "Ceny do dywidendy",
      "Ceny do przychodów"
    ],
    correctIndex: 0,
    explanation: "P/E (Price to Earnings) = Cena akcji / Zysk na akcję. Pokazuje, ile razy zysk roczny płacimy za akcję.",
    category: "Finanse",
  },
  {
    id: "fin-12",
    question: "Hedging to:",
    options: [
      "Spekulacja na rynku",
      "Zabezpieczanie się przed ryzykiem",
      "Inwestowanie w fundusze",
      "Dywersyfikacja portfela"
    ],
    correctIndex: 1,
    explanation: "Hedging to strategia zabezpieczania się przed niekorzystnymi zmianami cen poprzez zajmowanie przeciwstawnych pozycji na instrumentach pochodnych.",
    category: "Finanse",
  },
  {
    id: "fin-13",
    question: "EBITDA to zysk przed:",
    options: [
      "Tylko odsetkami",
      "Odsetkami, podatkami, amortyzacją",
      "Tylko podatkami",
      "Kosztami stałymi"
    ],
    correctIndex: 1,
    explanation: "EBITDA = Earnings Before Interest, Taxes, Depreciation and Amortization - zysk operacyjny przed odsetkami, podatkami i amortyzacją.",
    category: "Finanse",
  },
  {
    id: "fin-14",
    question: "Arbitraż to:",
    options: [
      "Spekulacja walutowa",
      "Wykorzystanie różnic cenowych na różnych rynkach bez ryzyka",
      "Handel algorytmiczny",
      "Inwestowanie długoterminowe"
    ],
    correctIndex: 1,
    explanation: "Arbitraż polega na jednoczesnym kupnie i sprzedaży tego samego aktywa na różnych rynkach, wykorzystując różnicę cen bez ryzyka.",
    category: "Finanse",
  },
  {
    id: "fin-15",
    question: "Free cash flow (wolne przepływy pieniężne) to:",
    options: [
      "Zysk netto",
      "Gotówka dostępna po pokryciu wydatków operacyjnych i inwestycyjnych",
      "Przychody minus koszty",
      "Dywidenda dla akcjonariuszy"
    ],
    correctIndex: 1,
    explanation: "FCF = przepływy operacyjne - wydatki kapitałowe. To gotówka dostępna dla wierzycieli i właścicieli po pokryciu potrzeb operacyjnych.",
    category: "Finanse",
  },
  
  // ==================== FINTECH (30 pytań) ====================
  {
    id: "fintech-1",
    question: "PSD2 (Payment Services Directive 2) wprowadza:",
    options: [
      "Nowe podatki od płatności",
      "Open Banking - dostęp do kont przez API",
      "Zakaz płatności gotówkowych",
      "Obowiązkowe ubezpieczenie płatności"
    ],
    correctIndex: 1,
    explanation: "PSD2 wprowadza Open Banking, umożliwiając licencjonowanym podmiotom trzecim dostęp do informacji o rachunkach bankowych klientów (za ich zgodą) przez API.",
    category: "Fintech",
  },
  {
    id: "fintech-2",
    question: "Blockchain to:",
    options: [
      "Typ serwera bankowego",
      "Rozproszona baza danych z niezmiennymi rekordami",
      "System zabezpieczeń banku",
      "Waluta cyfrowa"
    ],
    correctIndex: 1,
    explanation: "Blockchain to rozproszona baza danych przechowująca informacje w blokach połączonych kryptograficznie, zapewniająca niezmienność i transparentność.",
    category: "Fintech",
  },
  {
    id: "fintech-3",
    question: "BLIK to:",
    options: [
      "Kryptowaluta polska",
      "System płatności mobilnych",
      "Bank internetowy",
      "Aplikacja do inwestowania"
    ],
    correctIndex: 1,
    explanation: "BLIK to polski system płatności mobilnych umożliwiający płatności kodem, przelewy na telefon i wypłaty z bankomatów.",
    category: "Fintech",
  },
  {
    id: "fintech-4",
    question: "Smart contract to:",
    options: [
      "Umowa podpisana elektronicznie",
      "Samowykonujący się kod na blockchain",
      "Aplikacja bankowa",
      "System weryfikacji tożsamości"
    ],
    correctIndex: 1,
    explanation: "Smart contract to program komputerowy zapisany na blockchain, który automatycznie wykonuje się gdy spełnione są określone warunki.",
    category: "Fintech",
  },
  {
    id: "fintech-5",
    question: "Neobank to:",
    options: [
      "Oddział banku tradycyjnego",
      "Bank działający wyłącznie cyfrowo, bez oddziałów",
      "Bank centralny",
      "Bank inwestycyjny"
    ],
    correctIndex: 1,
    explanation: "Neobank to bank cyfrowy działający wyłącznie online/mobilnie, bez tradycyjnych oddziałów, oferujący usługi przez aplikacje.",
    category: "Fintech",
  },
  {
    id: "fintech-6",
    question: "Tokenizacja w kontekście płatności to:",
    options: [
      "Tworzenie kryptowalut",
      "Zamiana danych karty na unikalny identyfikator",
      "Podział płatności na raty",
      "Weryfikacja tożsamości"
    ],
    correctIndex: 1,
    explanation: "Tokenizacja zastępuje dane karty płatniczej unikalnym tokenem, zwiększając bezpieczeństwo transakcji (np. Apple Pay, Google Pay).",
    category: "Fintech",
  },
  {
    id: "fintech-7",
    question: "KYC (Know Your Customer) to:",
    options: [
      "System płatności mobilnych",
      "Procedura weryfikacji tożsamości klienta",
      "Rodzaj kryptowaluty",
      "Aplikacja bankowa"
    ],
    correctIndex: 1,
    explanation: "KYC to obowiązkowa procedura identyfikacji i weryfikacji tożsamości klienta, wymagana przez regulacje AML.",
    category: "Fintech",
  },
  {
    id: "fintech-8",
    question: "Stablecoin to kryptowaluta, której wartość jest:",
    options: [
      "Bardzo zmienna",
      "Powiązana z walutą fiat lub innym aktywem",
      "Ustalana przez rząd",
      "Zależna od ceny złota"
    ],
    correctIndex: 1,
    explanation: "Stablecoiny (np. USDT, USDC) mają wartość powiązaną z walutą fiat (np. USD) lub innymi aktywami, minimalizując zmienność.",
    category: "Fintech",
  },
  {
    id: "fintech-9",
    question: "Regtech to technologie wspomagające:",
    options: [
      "Marketing bankowy",
      "Zgodność z regulacjami prawnymi",
      "Handel kryptowalutami",
      "Obsługę klienta"
    ],
    correctIndex: 1,
    explanation: "Regtech (Regulatory Technology) to rozwiązania technologiczne pomagające firmom finansowym w spełnianiu wymogów regulacyjnych.",
    category: "Fintech",
  },
  {
    id: "fintech-10",
    question: "DeFi (Decentralized Finance) to:",
    options: [
      "Usługi finansowe banków centralnych",
      "Zdecentralizowane usługi finansowe na blockchain",
      "System płatności kartą",
      "Tradycyjne bankowość"
    ],
    correctIndex: 1,
    explanation: "DeFi to ekosystem zdecentralizowanych aplikacji finansowych działających na blockchain, bez pośredników centralnych.",
    category: "Fintech",
  },
  {
    id: "fintech-11",
    question: "Robo-advisor to:",
    options: [
      "Robot obsługujący klientów w banku",
      "Automatyczny system zarządzania inwestycjami",
      "Chatbot bankowy",
      "Program antywirusowy"
    ],
    correctIndex: 1,
    explanation: "Robo-advisor to platforma automatycznie zarządzająca portfelem inwestycyjnym na podstawie algorytmów i preferencji klienta.",
    category: "Fintech",
  },
  {
    id: "fintech-12",
    question: "API w bankowości służy do:",
    options: [
      "Zabezpieczania danych",
      "Umożliwienia komunikacji między systemami",
      "Szyfrowania transakcji",
      "Weryfikacji tożsamości"
    ],
    correctIndex: 1,
    explanation: "API (Application Programming Interface) umożliwia aplikacjom zewnętrznym bezpieczną komunikację z systemami bankowymi.",
    category: "Fintech",
  },
  {
    id: "fintech-13",
    question: "Crowdfunding to:",
    options: [
      "Kredyt bankowy dla przedsiębiorstw",
      "Finansowanie społecznościowe od wielu osób",
      "Dotacja rządowa",
      "Inwestycja funduszy venture capital"
    ],
    correctIndex: 1,
    explanation: "Crowdfunding to zbieranie środków od dużej liczby osób, zwykle przez platformy internetowe, na realizację projektu lub przedsięwzięcia.",
    category: "Fintech",
  },
  {
    id: "fintech-14",
    question: "Buy Now Pay Later (BNPL) pozwala na:",
    options: [
      "Natychmiastową płatność gotówką",
      "Odroczoną płatność lub płatność w ratach",
      "Płatność kryptowalutami",
      "Płatność za pomocą BLIK"
    ],
    correctIndex: 1,
    explanation: "BNPL to model płatności umożliwiający zakup teraz i zapłatę później - jednorazowo lub w ratach (np. Klarna, PayPo).",
    category: "Fintech",
  },
  {
    id: "fintech-15",
    question: "Embedded finance to:",
    options: [
      "Bankowość mobilna",
      "Wbudowanie usług finansowych w niefinansowe platformy",
      "System płatności zbliżeniowych",
      "Kryptowaluta"
    ],
    correctIndex: 1,
    explanation: "Embedded finance to integracja usług finansowych (płatności, kredyty, ubezpieczenia) bezpośrednio w aplikacjach i platformach niefinansowych.",
    category: "Fintech",
  },
  
  // ==================== PODATKI (20 pytań) ====================
  {
    id: "tax-1",
    question: "Podstawowa stawka VAT w Polsce wynosi:",
    options: ["19%", "22%", "23%", "25%"],
    correctIndex: 2,
    explanation: "Podstawowa stawka VAT w Polsce wynosi 23%. Obowiązują również stawki obniżone: 8%, 5% oraz 0%.",
    category: "Podatki",
  },
  {
    id: "tax-2",
    question: "Podatek Belki dotyczy:",
    options: [
      "Dochodów z pracy",
      "Zysków kapitałowych i odsetek",
      "Spadków i darowizn",
      "Dochodów z działalności gospodarczej"
    ],
    correctIndex: 1,
    explanation: "Podatek Belki (19%) to zryczałtowany podatek od zysków kapitałowych, odsetek od lokat, dywidend i zysków ze sprzedaży papierów wartościowych.",
    category: "Podatki",
  },
  {
    id: "tax-3",
    question: "Kwota wolna od podatku dochodowego w Polsce w 2024 wynosi:",
    options: ["20 000 zł", "30 000 zł", "60 000 zł", "85 000 zł"],
    correctIndex: 1,
    explanation: "Od 2022 roku kwota wolna od podatku wynosi 30 000 zł rocznie. Do tej kwoty dochodu nie płacimy PIT.",
    category: "Podatki",
  },
  {
    id: "tax-4",
    question: "Stawka PIT dla dochodów powyżej 120 000 zł wynosi:",
    options: ["17%", "19%", "23%", "32%"],
    correctIndex: 3,
    explanation: "Powyżej progu 120 000 zł dochodu rocznego obowiązuje stawka 32% PIT (drugi próg podatkowy).",
    category: "Podatki",
  },
  {
    id: "tax-5",
    question: "CIT to podatek od:",
    options: [
      "Dochodów osób fizycznych",
      "Dochodów osób prawnych",
      "Wartości dodanej",
      "Nieruchomości"
    ],
    correctIndex: 1,
    explanation: "CIT (Corporate Income Tax) to podatek dochodowy od osób prawnych, płacony przez spółki i inne podmioty prawne.",
    category: "Podatki",
  },
  {
    id: "tax-6",
    question: "Obniżona stawka CIT dla małych podatników wynosi:",
    options: ["5%", "9%", "12%", "15%"],
    correctIndex: 1,
    explanation: "Mały podatnik (przychody do 2 mln EUR) może korzystać z 9% stawki CIT zamiast standardowych 19%.",
    category: "Podatki",
  },
  {
    id: "tax-7",
    question: "PCC przy zakupie samochodu używanego od osoby prywatnej wynosi:",
    options: ["1%", "2%", "5%", "7%"],
    correctIndex: 1,
    explanation: "Podatek od czynności cywilnoprawnych (PCC) przy zakupie samochodu od osoby prywatnej wynosi 2% wartości.",
    category: "Podatki",
  },
  {
    id: "tax-8",
    question: "Ulga na dziecko przysługuje przy dochodzie nieprzekraczającym:",
    options: ["56 000 zł", "112 000 zł", "150 000 zł", "Nie ma limitu"],
    correctIndex: 1,
    explanation: "Ulga na dziecko przysługuje rodzicom z dochodem do 112 000 zł (osoby samotne) lub łącznym dochodem małżonków do 112 000 zł.",
    category: "Podatki",
  },
  {
    id: "tax-9",
    question: "Split payment (mechanizm podzielonej płatności) dotyczy:",
    options: [
      "Podatku dochodowego",
      "Podatku VAT",
      "Składek ZUS",
      "Podatku od nieruchomości"
    ],
    correctIndex: 1,
    explanation: "Split payment to mechanizm, w którym płatność za fakturę jest dzielona: kwota netto trafia na rachunek zwykły, a VAT na specjalne konto VAT.",
    category: "Podatki",
  },
  {
    id: "tax-10",
    question: "Ryczałt od przychodów ewidencjonowanych to:",
    options: [
      "Uproszczona forma opodatkowania działalności",
      "Podatek od dywidend",
      "Forma rozliczenia pracowników",
      "Podatek od nieruchomości"
    ],
    correctIndex: 0,
    explanation: "Ryczałt to uproszczona forma opodatkowania, gdzie podatek płaci się od przychodu (nie dochodu) według stawek zależnych od rodzaju działalności.",
    category: "Podatki",
  },
  {
    id: "tax-11",
    question: "IP Box to preferencja podatkowa dla:",
    options: [
      "E-commerce",
      "Dochodów z praw własności intelektualnej",
      "Startupów technologicznych",
      "Eksportu usług"
    ],
    correctIndex: 1,
    explanation: "IP Box to 5% stawka CIT dla dochodów z praw własności intelektualnej (patenty, programy komputerowe) wytworzonych przez podatnika.",
    category: "Podatki",
  },
  {
    id: "tax-12",
    question: "Estoński CIT polega na:",
    options: [
      "Płaceniu podatku tylko od wypłaconych zysków",
      "Zerowej stawce CIT",
      "Ryczałcie od przychodów",
      "Opodatkowaniu tylko eksportu"
    ],
    correctIndex: 0,
    explanation: "Estoński CIT oznacza odroczenie podatku do momentu wypłaty zysków (dywidend). Reinwestowane zyski nie są opodatkowane.",
    category: "Podatki",
  },
  {
    id: "tax-13",
    question: "Koszty uzyskania przychodu dla pracownika wynoszą:",
    options: ["250 zł/mies.", "300 zł/mies.", "500 zł/mies.", "1000 zł/mies."],
    correctIndex: 0,
    explanation: "Podstawowe koszty uzyskania przychodu dla pracowników to 250 zł miesięcznie (3000 zł rocznie) lub 300 zł przy dojazdach.",
    category: "Podatki",
  },
  {
    id: "tax-14",
    question: "MDR (Mandatory Disclosure Rules) to obowiązek:",
    options: [
      "Składania zeznań podatkowych",
      "Raportowania schematów podatkowych",
      "Płacenia zaliczek na podatek",
      "Prowadzenia ksiąg rachunkowych"
    ],
    correctIndex: 1,
    explanation: "MDR to obowiązek raportowania do Szefa KAS schematów podatkowych - uzgodnień mogących wpływać na zobowiązania podatkowe.",
    category: "Podatki",
  },
  {
    id: "tax-15",
    question: "Zwolnienie podmiotowe z VAT dotyczy podatników o sprzedaży do:",
    options: ["50 000 zł", "100 000 zł", "150 000 zł", "200 000 zł"],
    correctIndex: 3,
    explanation: "Podatnicy ze sprzedażą do 200 000 zł rocznie mogą korzystać ze zwolnienia podmiotowego z VAT.",
    category: "Podatki",
  },
  {
    id: "tax-16",
    question: "Danina solidarnościowa to dodatkowy podatek dla dochodów powyżej:",
    options: ["500 000 zł", "1 000 000 zł", "2 000 000 zł", "5 000 000 zł"],
    correctIndex: 1,
    explanation: "Danina solidarnościowa (4%) dotyczy dochodów przekraczających 1 000 000 zł rocznie. Jest przeznaczona na wsparcie osób niepełnosprawnych.",
    category: "Podatki",
  },
  {
    id: "tax-17",
    question: "Ulga termomodernizacyjna pozwala odliczyć:",
    options: [
      "Tylko koszty materiałów",
      "Koszty termomodernizacji do 53 000 zł",
      "50% kosztów inwestycji",
      "Wszystkie koszty bez limitu"
    ],
    correctIndex: 1,
    explanation: "Ulga termomodernizacyjna pozwala odliczyć od dochodu wydatki na termomodernizację domu jednorodzinnego do 53 000 zł.",
    category: "Podatki",
  },
  {
    id: "tax-18",
    question: "JPK_VAT to:",
    options: [
      "Formularz podatkowy",
      "Jednolity Plik Kontrolny z ewidencją VAT",
      "System płatności podatków",
      "Rodzaj faktury"
    ],
    correctIndex: 1,
    explanation: "JPK_VAT to Jednolity Plik Kontrolny zawierający ewidencję VAT, przesyłany elektronicznie do urzędu skarbowego co miesiąc.",
    category: "Podatki",
  },
  {
    id: "tax-19",
    question: "Podatek u źródła (WHT) pobierany jest od:",
    options: [
      "Wynagrodzeń pracowników",
      "Wypłat dla nierezydentów (dywidendy, odsetki, licencje)",
      "Sprzedaży nieruchomości",
      "Importu towarów"
    ],
    correctIndex: 1,
    explanation: "WHT (Withholding Tax) to podatek pobierany od wypłat dla nierezydentów: dywidend, odsetek, należności licencyjnych.",
    category: "Podatki",
  },
  {
    id: "tax-20",
    question: "Ulga B+R pozwala na:",
    options: [
      "Zwolnienie z VAT",
      "Odliczenie od podstawy opodatkowania kosztów badań i rozwoju",
      "Obniżenie składek ZUS",
      "Zwrot podatku akcyzowego"
    ],
    correctIndex: 1,
    explanation: "Ulga B+R pozwala dodatkowo odliczyć od podstawy opodatkowania do 200% kosztów kwalifikowanych (badania i rozwój).",
    category: "Podatki",
  },
  
  // ==================== INWESTYCJE (20 pytań) ====================
  {
    id: "inv-1",
    question: "Dywersyfikacja portfela polega na:",
    options: [
      "Inwestowaniu tylko w akcje",
      "Rozłożeniu inwestycji na różne aktywa",
      "Kupowaniu tylko obligacji",
      "Inwestowaniu w jedną spółkę"
    ],
    correctIndex: 1,
    explanation: "Dywersyfikacja to rozłożenie inwestycji na różne klasy aktywów, sektory i regiony geograficzne w celu zmniejszenia ryzyka.",
    category: "Inwestycje",
  },
  {
    id: "inv-2",
    question: "WIG20 to indeks obejmujący:",
    options: [
      "20 najmniejszych spółek na GPW",
      "20 największych i najbardziej płynnych spółek na GPW",
      "Wszystkie spółki na GPW",
      "Spółki technologiczne"
    ],
    correctIndex: 1,
    explanation: "WIG20 to indeks 20 największych i najbardziej płynnych spółek notowanych na Giełdzie Papierów Wartościowych w Warszawie.",
    category: "Inwestycje",
  },
  {
    id: "inv-3",
    question: "IKE i IKZE to:",
    options: [
      "Rodzaje kredytów",
      "Indywidualne konta emerytalne",
      "Fundusze inwestycyjne",
      "Obligacje skarbowe"
    ],
    correctIndex: 1,
    explanation: "IKE (Indywidualne Konto Emerytalne) i IKZE (Indywidualne Konto Zabezpieczenia Emerytalnego) to konta z korzyściami podatkowymi do oszczędzania na emeryturę.",
    category: "Inwestycje",
  },
  {
    id: "inv-4",
    question: "Obligacje skarbowe EDO to:",
    options: [
      "Obligacje 3-miesięczne",
      "Obligacje 10-letnie indeksowane inflacją",
      "Obligacje korporacyjne",
      "Obligacje zagraniczne"
    ],
    correctIndex: 1,
    explanation: "EDO to 10-letnie obligacje skarbowe indeksowane inflacją - ich oprocentowanie wzrasta wraz z inflacją.",
    category: "Inwestycje",
  },
  {
    id: "inv-5",
    question: "Stop loss to zlecenie:",
    options: [
      "Kupna po określonej cenie",
      "Automatycznej sprzedaży po spadku ceny",
      "Wypłaty dywidendy",
      "Zamiany akcji"
    ],
    correctIndex: 1,
    explanation: "Stop loss to zlecenie automatycznej sprzedaży akcji, gdy cena spadnie do określonego poziomu - chroni przed dużymi stratami.",
    category: "Inwestycje",
  },
  {
    id: "inv-6",
    question: "P/E ratio (C/Z) wynoszący 15 oznacza, że:",
    options: [
      "Cena akcji to 15 zł",
      "Firma zarabia 15% rocznie",
      "Cena jest 15-krotnością rocznego zysku na akcję",
      "Dywidenda wynosi 15%"
    ],
    correctIndex: 2,
    explanation: "P/E = 15 oznacza, że cena akcji jest 15 razy większa niż zysk na akcję. Inwestor płaci 15 zł za każdą 1 zł zysku.",
    category: "Inwestycje",
  },
  {
    id: "inv-7",
    question: "Blue chip to określenie dla:",
    options: [
      "Małych spółek",
      "Startupów",
      "Dużych, stabilnych spółek o ugruntowanej pozycji",
      "Spółek technologicznych"
    ],
    correctIndex: 2,
    explanation: "Blue chip to duże, stabilne spółki z wieloletnią historią, często płacące dywidendy (np. PKO BP, Orlen, PZU).",
    category: "Inwestycje",
  },
  {
    id: "inv-8",
    question: "Dywidenda to:",
    options: [
      "Zysk ze sprzedaży akcji",
      "Część zysku spółki wypłacana akcjonariuszom",
      "Opłata za prowadzenie rachunku",
      "Podatek od zysków"
    ],
    correctIndex: 1,
    explanation: "Dywidenda to część zysku netto spółki wypłacana akcjonariuszom proporcjonalnie do posiadanych akcji.",
    category: "Inwestycje",
  },
  {
    id: "inv-9",
    question: "Krótka sprzedaż (short selling) polega na:",
    options: [
      "Szybkim kupnie i sprzedaży",
      "Zarabianiu na spadkach cen poprzez pożyczanie i sprzedaż akcji",
      "Kupowaniu akcji na kredyt",
      "Sprzedaży po niskiej cenie"
    ],
    correctIndex: 1,
    explanation: "Short selling to strategia zarabiania na spadkach - pożyczasz akcje, sprzedajesz je, a później odkupujesz taniej i zwracasz.",
    category: "Inwestycje",
  },
  {
    id: "inv-10",
    question: "Dollar Cost Averaging (DCA) to strategia:",
    options: [
      "Jednorazowej inwestycji całej kwoty",
      "Regularnego inwestowania stałych kwot",
      "Spekulacji na walutach",
      "Kupowania tylko tanich akcji"
    ],
    correctIndex: 1,
    explanation: "DCA to regularne inwestowanie stałej kwoty (np. co miesiąc), co uśrednia cenę zakupu i redukuje ryzyko złego timingu.",
    category: "Inwestycje",
  },
  {
    id: "inv-11",
    question: "Fundusz TFI to:",
    options: [
      "Fundusz emerytalny",
      "Fundusz inwestycyjny zarządzany przez Towarzystwo Funduszy Inwestycyjnych",
      "Fundusz gwarancyjny",
      "Fundusz ubezpieczeniowy"
    ],
    correctIndex: 1,
    explanation: "TFI (Towarzystwo Funduszy Inwestycyjnych) zarządza funduszami inwestycyjnymi, zbierając środki od wielu inwestorów.",
    category: "Inwestycje",
  },
  {
    id: "inv-12",
    question: "REIT to fundusz inwestujący w:",
    options: [
      "Technologie",
      "Nieruchomości",
      "Obligacje",
      "Kryptowaluty"
    ],
    correctIndex: 1,
    explanation: "REIT (Real Estate Investment Trust) to fundusz inwestujący w nieruchomości - biurowce, centra handlowe, mieszkania na wynajem.",
    category: "Inwestycje",
  },
  {
    id: "inv-13",
    question: "Spread bid-ask to:",
    options: [
      "Prowizja maklera",
      "Różnica między ceną kupna a sprzedaży",
      "Podatek od transakcji",
      "Opłata za przechowywanie"
    ],
    correctIndex: 1,
    explanation: "Spread bid-ask to różnica między najwyższą ceną, którą ktoś chce zapłacić (bid) a najniższą ceną, za którą ktoś chce sprzedać (ask).",
    category: "Inwestycje",
  },
  {
    id: "inv-14",
    question: "Analiza techniczna bazuje na:",
    options: [
      "Sprawozdaniach finansowych spółki",
      "Wykresach cen i wolumenów",
      "Wywiadach z zarządem",
      "Danych makroekonomicznych"
    ],
    correctIndex: 1,
    explanation: "Analiza techniczna bada wykresy cen, wolumen i wskaźniki techniczne, aby przewidzieć przyszłe ruchy cen.",
    category: "Inwestycje",
  },
  {
    id: "inv-15",
    question: "Analiza fundamentalna koncentruje się na:",
    options: [
      "Wykresach cenowych",
      "Wartości wewnętrznej spółki i jej wynikach finansowych",
      "Nastrojach rynkowych",
      "Sezonowości"
    ],
    correctIndex: 1,
    explanation: "Analiza fundamentalna bada kondycję finansową spółki, jej model biznesowy, zarząd i perspektywy, aby oszacować wartość wewnętrzną.",
    category: "Inwestycje",
  },
  {
    id: "inv-16",
    question: "Złota zasada inwestowania to:",
    options: [
      "Inwestuj tylko w złoto",
      "Kupuj drogo, sprzedawaj tanio",
      "Nie inwestuj pieniędzy, których nie możesz stracić",
      "Inwestuj wszystko w jedną spółkę"
    ],
    correctIndex: 2,
    explanation: "Podstawowa zasada: inwestuj tylko środki, których ewentualna strata nie wpłynie na Twoje codzienne życie.",
    category: "Inwestycje",
  },
  {
    id: "inv-17",
    question: "Momentum investing to strategia:",
    options: [
      "Kupowania tanich akcji",
      "Inwestowania w akcje rosnące z trendem",
      "Długoterminowego oszczędzania",
      "Inwestowania w obligacje"
    ],
    correctIndex: 1,
    explanation: "Momentum investing polega na kupowaniu akcji, które rosną (trend wzrostowy) z założeniem, że trend będzie kontynuowany.",
    category: "Inwestycje",
  },
  {
    id: "inv-18",
    question: "Value investing to strategia Warrena Buffetta polegająca na:",
    options: [
      "Spekulacji krótkoterminowej",
      "Kupowaniu niedowartościowanych spółek",
      "Inwestowaniu w kryptowaluty",
      "Częstym handlu"
    ],
    correctIndex: 1,
    explanation: "Value investing to strategia kupowania akcji spółek, których cena rynkowa jest niższa od szacowanej wartości wewnętrznej.",
    category: "Inwestycje",
  },
  {
    id: "inv-19",
    question: "PPK (Pracownicze Plany Kapitałowe) to:",
    options: [
      "Prywatny fundusz emerytalny",
      "Program oszczędzania pracowniczego z dopłatami pracodawcy i państwa",
      "Kredyt pracowniczy",
      "Ubezpieczenie grupowe"
    ],
    correctIndex: 1,
    explanation: "PPK to program oszczędzania na emeryturę, gdzie składki wpłaca pracownik (2-4%), pracodawca (1.5-4%) oraz państwo (dopłaty).",
    category: "Inwestycje",
  },
  {
    id: "inv-20",
    question: "Prowizja maklerska za zakup akcji na GPW wynosi zazwyczaj:",
    options: [
      "0.01-0.05%",
      "0.1-0.5%",
      "1-2%",
      "5-10%"
    ],
    correctIndex: 1,
    explanation: "Standardowa prowizja maklerska na GPW to 0.19-0.39%, często z minimalną opłatą (np. 3-5 zł za transakcję).",
    category: "Inwestycje",
  },
];

export function getQuestionsByCategory(category: string): QuizQuestion[] {
  return quizQuestions.filter((q) => q.category === category);
}

export function getRandomQuestions(count: number, category?: string): QuizQuestion[] {
  const pool = category ? getQuestionsByCategory(category) : quizQuestions;
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

export const quizCategories = [
  { id: "all", name: "Wszystkie", icon: "Layers" },
  { id: "Rachunkowość", name: "Rachunkowość", icon: "BarChart3" },
  { id: "Bankowość", name: "Bankowość", icon: "Landmark" },
  { id: "Finanse", name: "Finanse", icon: "Wallet" },
  { id: "Fintech", name: "Fintech", icon: "Cpu" },
  { id: "Podatki", name: "Podatki", icon: "Receipt" },
  { id: "Inwestycje", name: "Inwestycje", icon: "TrendingUp" },
];
