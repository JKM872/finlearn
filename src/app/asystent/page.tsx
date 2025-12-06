"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  Send,
  User,
  Sparkles,
  HelpCircle,
  BookOpen,
  Calculator,
  Lightbulb,
  MessageSquare,
  Trash2,
  ThumbsUp,
  ThumbsDown,
  Copy,
  Check,
  ArrowDown,
} from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface SuggestionChip {
  label: string;
  prompt: string;
  icon: typeof HelpCircle;
}

const suggestionChips: SuggestionChip[] = [
  { label: "Co to jest NPV?", prompt: "Wyjaśnij mi czym jest NPV (Net Present Value) i jak go obliczać.", icon: Calculator },
  { label: "Zasada podwójnego zapisu", prompt: "Wytłumacz zasadę podwójnego zapisu w rachunkowości.", icon: BookOpen },
  { label: "Różnica ROE vs ROA", prompt: "Jaka jest różnica między ROE a ROA? Kiedy używać którego wskaźnika?", icon: HelpCircle },
  { label: "Co to blockchain?", prompt: "Wyjaśnij czym jest blockchain i jak działa w kontekście finansów.", icon: Sparkles },
  { label: "WIBOR vs WIRON", prompt: "Jaka jest różnica między WIBOR a WIRON? Dlaczego WIRON zastępuje WIBOR?", icon: Lightbulb },
  { label: "Jak działają ETF-y?", prompt: "Wyjaśnij czym są ETF-y i jak działają. Czy warto w nie inwestować?", icon: BookOpen },
];

// Baza wiedzy dla AI Coach
const knowledgeBase: { [key: string]: string } = {
  // Finanse
  "npv": `**NPV (Net Present Value)** - Wartość bieżąca netto

NPV to metoda oceny opłacalności inwestycji, która uwzględnia wartość pieniądza w czasie.

**Wzór:**
NPV = Σ (CFt / (1+r)^t) - I₀

Gdzie:
- CFt = przepływy pieniężne w okresie t
- r = stopa dyskontowa (koszt kapitału)
- I₀ = nakład początkowy
- t = numer okresu

**Interpretacja:**
- NPV > 0 → Inwestycja jest opłacalna (zwiększa wartość firmy)
- NPV = 0 → Inwestycja zwraca dokładnie koszt kapitału
- NPV < 0 → Inwestycja jest nieopłacalna

**Przykład:**
Inwestycja 100 000 zł, przepływy: 40 000, 50 000, 60 000 przez 3 lata, stopa 10%:
NPV = 40000/1.1 + 50000/1.21 + 60000/1.331 - 100000 = 22 539 zł ✓`,

  "roe": `**ROE (Return on Equity)** - Rentowność kapitału własnego

**Wzór:**
ROE = (Zysk netto / Kapitał własny) × 100%

**Co mierzy:**
ROE pokazuje, ile zysku generuje każda złotówka kapitału własnego zainwestowanego w firmę.

**Przykład:**
- Zysk netto: 500 000 zł
- Kapitał własny: 2 000 000 zł
- ROE = 500 000 / 2 000 000 × 100% = 25%

**Interpretacja:**
- ROE > 15% → Bardzo dobry wynik
- ROE 10-15% → Dobry wynik
- ROE < 10% → Słaby wynik (zależy od branży)

**Uwaga:** ROE można sztucznie zawyżyć poprzez zwiększenie zadłużenia (dźwignia finansowa).`,

  "roa": `**ROA (Return on Assets)** - Rentowność aktywów

**Wzór:**
ROA = (Zysk netto / Aktywa całkowite) × 100%

**Co mierzy:**
ROA pokazuje efektywność wykorzystania wszystkich aktywów firmy do generowania zysku.

**Różnica ROE vs ROA:**
- **ROE** - mierzy zwrot dla właścicieli (tylko kapitał własny)
- **ROA** - mierzy efektywność całego majątku (kapitał własny + dług)

**Kiedy używać:**
- ROA lepszy do porównywania firm o różnym poziomie zadłużenia
- ROE lepszy do oceny zwrotu z perspektywy właściciela

**Zależność:**
ROE = ROA × (Aktywa / Kapitał własny) - to tzw. mnożnik kapitałowy`,

  "podwójny zapis": `**Zasada podwójnego zapisu**

Fundamentalna zasada rachunkowości - każda operacja gospodarcza musi być zapisana na co najmniej dwóch kontach.

**Reguła:**
Suma zapisów po stronie **Winien (Dt)** = Suma zapisów po stronie **Ma (Ct)**

**Zasady księgowania:**
| Element | Wzrost | Spadek |
|---------|--------|--------|
| Aktywa | Dt | Ct |
| Pasywa | Ct | Dt |
| Przychody | Ct | Dt |
| Koszty | Dt | Ct |

**Przykłady:**
1. **Zakup towaru za gotówkę 1000 zł:**
   - Dt Towary (aktywa ↑) 1000 zł
   - Ct Kasa (aktywa ↓) 1000 zł

2. **Sprzedaż za 5000 zł (płatność później):**
   - Dt Należności (aktywa ↑) 5000 zł
   - Ct Przychody ze sprzedaży 5000 zł`,

  "blockchain": `**Blockchain - Technologia rozproszonego rejestru**

Blockchain to rozproszona baza danych, gdzie dane są przechowywane w blokach połączonych kryptograficznie.

**Kluczowe cechy:**
1. **Decentralizacja** - brak centralnego serwera
2. **Niezmienność** - raz zapisane dane nie mogą być zmienione
3. **Transparentność** - wszystkie transakcje są publiczne
4. **Bezpieczeństwo** - kryptografia chroni dane

**Jak działa:**
1. Użytkownik inicjuje transakcję
2. Transakcja jest transmitowana do sieci
3. Węzły weryfikują transakcję
4. Po weryfikacji transakcja jest dodawana do bloku
5. Blok jest dodawany do łańcucha

**Zastosowania w finansach:**
- Kryptowaluty (Bitcoin, Ethereum)
- Smart contracts
- DeFi (Decentralized Finance)
- Tokenizacja aktywów
- Płatności transgraniczne`,

  "wibor": `**WIBOR vs WIRON**

**WIBOR (Warsaw Interbank Offered Rate):**
- Referencyjna stopa procentowa w Polsce od 1991 r.
- Oparta na deklaracjach banków (ile chcą pożyczać)
- Używana w kredytach hipotecznych
- Będzie wycofywany do 2025-2027

**WIRON (Warsaw Interest Rate Overnight):**
- Nowy wskaźnik zastępujący WIBOR
- Oparty na rzeczywistych transakcjach (nie deklaracjach)
- Bardziej transparentny i wiarygodny
- Obliczany przez GPW Benchmark

**Dlaczego zmiana?**
- Reformy UE po skandalach z LIBOR
- WIBOR oparty na deklaracjach był podatny na manipulacje
- WIRON bazuje na realnych transakcjach overnight

**Wpływ na kredyty:**
- Kredyty WIBOR będą konwertowane na WIRON
- WIRON jest zazwyczaj niższy niż WIBOR
- Marże mogą zostać dostosowane`,

  "etf": `**ETF (Exchange-Traded Fund)** - Fundusz notowany na giełdzie

ETF to fundusz inwestycyjny, którego jednostki są notowane na giełdzie jak akcje.

**Jak działa:**
- ETF śledzi indeks (np. WIG20, S&P 500)
- Kupujesz jednostkę ETF = kupujesz koszyk akcji
- Możesz handlować w ciągu dnia giełdowego

**Zalety:**
✅ Dywersyfikacja (wiele spółek w jednej jednostce)
✅ Niskie koszty (TER często 0.1-0.5%)
✅ Płynność (handel jak akcjami)
✅ Transparentność (wiadomo co jest w środku)

**Wady:**
❌ Brak możliwości pokonania rynku (śledzi indeks)
❌ Spread bid-ask przy handlu
❌ Podatek przy każdej transakcji

**Popularne ETF-y w Polsce:**
- Beta ETF WIG20
- iShares MSCI Poland
- Lyxor WIG20

**Czy warto?** Tak! ETF-y są świetne dla początkujących inwestorów i do budowania długoterminowego portfela.`,

  "dźwignia": `**Dźwignia finansowa (Financial Leverage)**

Wykorzystanie długu do finansowania działalności w celu zwiększenia zwrotu dla właścicieli.

**Wzór na stopień dźwigni finansowej (DFL):**
DFL = EBIT / (EBIT - Odsetki)

**Jak działa:**
Załóżmy, że masz 100 000 zł i możesz zarobić 10% rocznie.

**Bez dźwigni:**
- Inwestujesz 100 000 zł
- Zarabiasz 10 000 zł (10% zwrotu)

**Z dźwignią (pożyczasz 100 000 zł przy 5%):**
- Inwestujesz 200 000 zł
- Zarabiasz 20 000 zł
- Płacisz 5 000 zł odsetek
- Zysk netto: 15 000 zł (15% zwrotu na swoim kapitale!)

**Ryzyko:**
Dźwignia działa w obie strony! Jeśli stracisz 10%:
- Bez dźwigni: tracisz 10 000 zł
- Z dźwignią: tracisz 20 000 zł + płacisz odsetki = 25 000 zł strata`,

  "default": `Rozumiem Twoje pytanie. Niestety, nie mam jeszcze pełnej odpowiedzi na ten temat w mojej bazie wiedzy.

**Mogę Ci pomóc z:**
- 📊 Rachunkowością (bilans, RZiS, zasady księgowania)
- 💰 Finansami (NPV, IRR, ROE, ROA, dźwignia)
- 🏦 Bankowością (WIBOR, kredyty, scoring)
- 🔗 Fintech (blockchain, kryptowaluty, ETF)

**Sugestie:**
1. Spróbuj zadać pytanie innymi słowami
2. Wybierz jeden z chipów sugestii poniżej
3. Sprawdź sekcję Kursy lub Fiszki w aplikacji

Stale uczę się nowych rzeczy, więc wracaj po więcej!`,
};

function findAnswer(query: string): string {
  const lowerQuery = query.toLowerCase();
  
  // Sprawdź dopasowania do słów kluczowych
  const keywords: { [key: string]: string[] } = {
    "npv": ["npv", "wartość bieżąca netto", "net present value"],
    "roe": ["roe", "return on equity", "rentowność kapitału własnego"],
    "roa": ["roa", "return on assets", "rentowność aktywów"],
    "podwójny zapis": ["podwójny zapis", "podwójnego zapisu", "księgowanie", "winien", "debet", "kredyt"],
    "blockchain": ["blockchain", "kryptowalut", "bitcoin", "ethereum", "defi"],
    "wibor": ["wibor", "wiron", "stopa referencyjna", "stopy procentowe"],
    "etf": ["etf", "fundusz", "indeks", "wig20", "s&p"],
    "dźwignia": ["dźwignia", "leverage", "lewar", "dług", "finansowanie długiem"],
  };

  for (const [key, terms] of Object.entries(keywords)) {
    for (const term of terms) {
      if (lowerQuery.includes(term)) {
        return knowledgeBase[key];
      }
    }
  }

  // ROE vs ROA specjalne
  if ((lowerQuery.includes("roe") && lowerQuery.includes("roa")) || 
      (lowerQuery.includes("różnica") && (lowerQuery.includes("roe") || lowerQuery.includes("roa")))) {
    return knowledgeBase["roa"];
  }

  return knowledgeBase["default"];
}

export default function AsystentPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: `Cześć! 👋 Jestem Twoim AI Coachem do nauki finansów.

Mogę pomóc Ci zrozumieć:
- 📊 **Rachunkowość** - bilans, RZiS, księgowanie
- 💰 **Finanse** - NPV, IRR, wskaźniki finansowe
- 🏦 **Bankowość** - kredyty, stopy procentowe
- 🔗 **Fintech** - blockchain, ETF, kryptowaluty

Zadaj mi pytanie lub wybierz temat z sugestii poniżej! ⬇️`,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [isUsingAI, setIsUsingAI] = useState<boolean | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (text?: string) => {
    const messageText = text || input.trim();
    if (!messageText) return;

    // Dodaj wiadomość użytkownika
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: messageText,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    // Symuluj pisanie
    setIsTyping(true);
    
    let answer = "";
    
    // Najpierw spróbuj użyć API LLM
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages.filter(m => m.id !== "welcome"), userMessage].map(m => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });
      
      const data = await response.json();
      
      if (data.content && !data.useLocalKnowledge) {
        answer = data.content;
        setIsUsingAI(true);
      } else {
        // Fallback do lokalnej bazy wiedzy
        answer = findAnswer(messageText);
        setIsUsingAI(false);
      }
    } catch {
      // Fallback do lokalnej bazy wiedzy
      answer = findAnswer(messageText);
      setIsUsingAI(false);
      
      // Dodaj opóźnienie dla lokalnej bazy
      await new Promise((resolve) => setTimeout(resolve, 500 + Math.random() * 500));
    }
    
    setIsTyping(false);

    // Dodaj odpowiedź
    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: answer,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, assistantMessage]);
  };

  const handleCopy = (content: string, id: string) => {
    navigator.clipboard.writeText(content);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const clearChat = () => {
    setMessages([messages[0]]); // Zachowaj tylko wiadomość powitalną
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <Bot className="w-8 h-8 text-[var(--primary)]" />
            AI Coach
            {isUsingAI !== null && (
              <span className={`text-xs px-2 py-1 rounded-full ${
                isUsingAI 
                  ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" 
                  : "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
              }`}>
                {isUsingAI ? "🤖 AI" : "📚 Baza wiedzy"}
              </span>
            )}
          </h1>
          <p className="text-[var(--muted)]">
            Twój asystent do nauki finansów
          </p>
        </div>
        
        <button
          onClick={clearChat}
          className="btn btn-outline text-red-500 border-red-500 hover:bg-red-500 hover:text-white"
        >
          <Trash2 className="w-4 h-4" />
          Wyczyść chat
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto card mb-4 p-0">
        <div className="p-4 space-y-4">
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 ${message.role === "user" ? "justify-end" : ""}`}
            >
              {message.role === "assistant" && (
                <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-5 h-5 text-white" />
                </div>
              )}
              
              <div
                className={`max-w-[80%] rounded-2xl p-4 ${
                  message.role === "user"
                    ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white"
                    : "bg-[var(--card-hover)]"
                }`}
              >
                <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap">
                  {message.content.split('\n').map((line, i) => {
                    // Prosta obsługa markdown
                    if (line.startsWith('**') && line.endsWith('**')) {
                      return <p key={i} className="font-bold mb-1">{line.replace(/\*\*/g, '')}</p>;
                    }
                    if (line.startsWith('- ') || line.startsWith('✅') || line.startsWith('❌')) {
                      return <p key={i} className="ml-2 mb-0.5">{line}</p>;
                    }
                    if (line.startsWith('|')) {
                      return <p key={i} className="font-mono text-xs mb-0.5">{line}</p>;
                    }
                    return <p key={i} className="mb-1">{line}</p>;
                  })}
                </div>
                
                {message.role === "assistant" && message.id !== "welcome" && (
                  <div className="flex items-center gap-2 mt-3 pt-3 border-t border-[var(--border)]">
                    <button
                      onClick={() => handleCopy(message.content, message.id)}
                      className="p-1.5 rounded-lg hover:bg-[var(--border)] transition-colors"
                      title="Kopiuj"
                    >
                      {copied === message.id ? (
                        <Check className="w-4 h-4 text-green-500" />
                      ) : (
                        <Copy className="w-4 h-4 text-[var(--muted)]" />
                      )}
                    </button>
                    <button
                      className="p-1.5 rounded-lg hover:bg-[var(--border)] transition-colors"
                      title="Pomocne"
                    >
                      <ThumbsUp className="w-4 h-4 text-[var(--muted)]" />
                    </button>
                    <button
                      className="p-1.5 rounded-lg hover:bg-[var(--border)] transition-colors"
                      title="Niepomocne"
                    >
                      <ThumbsDown className="w-4 h-4 text-[var(--muted)]" />
                    </button>
                  </div>
                )}
              </div>

              {message.role === "user" && (
                <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center flex-shrink-0">
                  <User className="w-5 h-5 text-white" />
                </div>
              )}
            </motion.div>
          ))}

          {/* Typing indicator */}
          <AnimatePresence>
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div className="bg-[var(--card-hover)] rounded-2xl p-4">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-[var(--muted)] rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-2 h-2 bg-[var(--muted)] rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-2 h-2 bg-[var(--muted)] rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Suggestion Chips */}
      {messages.length <= 2 && (
        <div className="mb-4">
          <p className="text-sm text-[var(--muted)] mb-2 flex items-center gap-1">
            <Sparkles className="w-4 h-4" />
            Sugerowane pytania:
          </p>
          <div className="flex flex-wrap gap-2">
            {suggestionChips.map((chip) => (
              <button
                key={chip.label}
                onClick={() => handleSend(chip.prompt)}
                className="flex items-center gap-2 px-3 py-2 rounded-full bg-[var(--card)] border border-[var(--border)] hover:border-[var(--primary)] transition-colors text-sm"
              >
                <chip.icon className="w-4 h-4 text-[var(--primary)]" />
                {chip.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="card p-2 flex gap-2">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleSend()}
          placeholder="Zadaj pytanie o finanse..."
          className="flex-1 bg-transparent border-none outline-none px-4 py-2"
          disabled={isTyping}
        />
        <button
          onClick={() => handleSend()}
          disabled={!input.trim() || isTyping}
          className="btn btn-primary"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>

      {/* Footer info */}
      <p className="text-xs text-[var(--muted)] text-center mt-2">
        AI Coach bazuje na lokalnej bazie wiedzy. Dla kompleksowych zagadnień skonsultuj się z ekspertem.
      </p>
    </div>
  );
}
