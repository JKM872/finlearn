"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Brain,
  BookOpen,
  Lightbulb,
  Network,
  Repeat,
  Target,
  Clock,
  ChevronRight,
  Check,
  Plus,
  Trash2,
  Save,
  PartyPopper,
} from "lucide-react";

// Learning techniques data
const techniques = [
  {
    id: "feynman",
    name: "Technika Feynmana",
    icon: Lightbulb,
    color: "from-yellow-500 to-orange-500",
    description: "Naucz się wyjaśniając - jeśli nie potrafisz wytłumaczyć prosto, nie rozumiesz",
    steps: [
      "Wybierz temat do nauki",
      "Wyjaśnij go prostymi słowami (jakbyś tłumaczył dziecku)",
      "Zidentyfikuj luki w wiedzy",
      "Wróć do źródła i uzupełnij braki",
      "Uprość i powtórz wyjaśnienie",
    ],
  },
  {
    id: "cornell",
    name: "Notatki Cornella",
    icon: BookOpen,
    color: "from-blue-500 to-indigo-500",
    description: "Skuteczna metoda robienia notatek z podziałem na sekcje",
    steps: [
      "Podziel kartkę na 3 sekcje: słowa kluczowe (lewa), notatki (prawa), podsumowanie (dół)",
      "Podczas wykładu notuj w prawej kolumnie",
      "Po wykładzie dodaj słowa kluczowe po lewej",
      "Na dole napisz podsumowanie całości",
      "Regularnie przeglądaj zakrywając notatki i odpowiadając na pytania",
    ],
  },
  {
    id: "pomodoro",
    name: "Technika Pomodoro",
    icon: Clock,
    color: "from-red-500 to-pink-500",
    description: "Nauka w interwałach z przerwami dla maksymalnej koncentracji",
    steps: [
      "Ustaw timer na 25 minut",
      "Pracuj w pełnym skupieniu",
      "Zrób 5-minutową przerwę",
      "Po 4 cyklach weź dłuższą przerwę (15-30 min)",
      "Powtarzaj",
    ],
    link: "/pomodoro",
  },
  {
    id: "spaced",
    name: "Powtórki rozłożone",
    icon: Repeat,
    color: "from-green-500 to-emerald-500",
    description: "Algorytm FSRS optymalizuje odstępy między powtórkami",
    steps: [
      "Ucz się nowego materiału",
      "Powtórz po 1 dniu",
      "Powtórz po 3 dniach",
      "Powtórz po 7 dniach",
      "Powtórz po 14 dniach, potem 30, 60...",
    ],
    link: "/fiszki",
  },
  {
    id: "active",
    name: "Active Recall",
    icon: Brain,
    color: "from-purple-500 to-violet-500",
    description: "Aktywne przywoływanie informacji zamiast pasywnego czytania",
    steps: [
      "Przeczytaj materiał raz",
      "Zamknij książkę/notatki",
      "Zapisz wszystko co pamiętasz",
      "Sprawdź z oryginałem",
      "Powtórz dla brakujących elementów",
    ],
    link: "/quizy",
  },
  {
    id: "interleaving",
    name: "Przeplatanie (Interleaving)",
    icon: Network,
    color: "from-cyan-500 to-blue-500",
    description: "Mieszanie tematów zamiast nauki blokowej",
    steps: [
      "Zamiast uczyć się A, A, A, B, B, B, C, C, C...",
      "Ucz się A, B, C, A, B, C, A, B, C...",
      "Mieszaj podobne tematy w jednej sesji",
      "Zwiększa to transfer wiedzy między tematami",
      "Trudniejsze na początku, ale skuteczniejsze długoterminowo",
    ],
  },
];

type TechniqueId = typeof techniques[number]["id"];

// Cornell Notes Component
function CornellNotes() {
  const [keywords, setKeywords] = useState("");
  const [notes, setNotes] = useState("");
  const [summary, setSummary] = useState("");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    // Save to localStorage
    localStorage.setItem(
      "cornell-notes",
      JSON.stringify({ keywords, notes, summary, date: new Date().toISOString() })
    );
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="glass-card">
      <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
        <BookOpen className="w-5 h-5 text-blue-500" />
        Notatki Cornella
      </h3>
      
      <div className="grid grid-cols-3 gap-4 mb-4">
        {/* Keywords */}
        <div className="col-span-1">
          <label className="text-sm font-medium text-[var(--muted)] mb-2 block">
            Słowa kluczowe / Pytania
          </label>
          <textarea
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            placeholder="• Co to jest NPV?&#10;• Wzór na ROE&#10;• Bilans = ?"
            className="w-full h-48 p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] resize-none focus:outline-none focus:border-[var(--primary)]"
          />
        </div>

        {/* Notes */}
        <div className="col-span-2">
          <label className="text-sm font-medium text-[var(--muted)] mb-2 block">
            Notatki główne
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Zapisuj główne punkty podczas nauki...&#10;&#10;- NPV = suma zdyskontowanych przepływów pieniężnych&#10;- Wartość > 0 oznacza opłacalną inwestycję"
            className="w-full h-48 p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] resize-none focus:outline-none focus:border-[var(--primary)]"
          />
        </div>
      </div>

      {/* Summary */}
      <div className="mb-4">
        <label className="text-sm font-medium text-[var(--muted)] mb-2 block">
          Podsumowanie (napisz własnymi słowami)
        </label>
        <textarea
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          placeholder="Podsumuj najważniejsze punkty w 2-3 zdaniach..."
          className="w-full h-24 p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] resize-none focus:outline-none focus:border-[var(--primary)]"
        />
      </div>

      <button onClick={handleSave} className="btn btn-primary">
        {saved ? <Check className="w-5 h-5" /> : <Save className="w-5 h-5" />}
        {saved ? "Zapisano!" : "Zapisz notatki"}
      </button>
    </div>
  );
}

// Feynman Technique Component
function FeynmanTechnique() {
  const [step, setStep] = useState(1);
  const [topic, setTopic] = useState("");
  const [explanation, setExplanation] = useState("");
  const [gaps, setGaps] = useState<string[]>([]);
  const [newGap, setNewGap] = useState("");

  const addGap = () => {
    if (newGap.trim()) {
      setGaps([...gaps, newGap.trim()]);
      setNewGap("");
    }
  };

  const removeGap = (index: number) => {
    setGaps(gaps.filter((_, i) => i !== index));
  };

  return (
    <div className="glass-card">
      <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
        <Lightbulb className="w-5 h-5 text-yellow-500" />
        Technika Feynmana - Krok {step}/4
      </h3>

      {/* Progress */}
      <div className="flex gap-2 mb-6">
        {[1, 2, 3, 4].map((s) => (
          <div
            key={s}
            className={`flex-1 h-2 rounded-full transition-all ${
              s <= step
                ? "bg-gradient-to-r from-yellow-500 to-orange-500"
                : "bg-gray-200 dark:bg-gray-700"
            }`}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <p className="text-[var(--muted)] mb-4">
              Wybierz temat, który chcesz opanować
            </p>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="np. Net Present Value (NPV)"
              className="w-full p-4 rounded-xl bg-[var(--background)] border border-[var(--border)] text-lg focus:outline-none focus:border-[var(--primary)]"
            />
            <button
              onClick={() => topic && setStep(2)}
              disabled={!topic}
              className="btn btn-primary mt-4"
            >
              Dalej <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <p className="text-[var(--muted)] mb-4">
              Wyjaśnij <strong>{topic}</strong> prostymi słowami, jakbyś tłumaczył dziecku
            </p>
            <textarea
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              placeholder="NPV to sposób na sprawdzenie, czy inwestycja się opłaca. Wyobraź sobie, że masz 100 zł dzisiaj lub 100 zł za rok - dzisiaj są więcej warte, bo możesz je zainwestować..."
              className="w-full h-48 p-4 rounded-xl bg-[var(--background)] border border-[var(--border)] resize-none focus:outline-none focus:border-[var(--primary)]"
            />
            <div className="flex gap-2 mt-4">
              <button onClick={() => setStep(1)} className="btn btn-outline">
                Wróć
              </button>
              <button
                onClick={() => explanation && setStep(3)}
                disabled={!explanation}
                className="btn btn-primary"
              >
                Dalej <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <p className="text-[var(--muted)] mb-4">
              Jakie luki w wiedzy zidentyfikowałeś? Co było trudne do wyjaśnienia?
            </p>
            
            <div className="flex gap-2 mb-4">
              <input
                type="text"
                value={newGap}
                onChange={(e) => setNewGap(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addGap()}
                placeholder="np. Nie rozumiem dyskontowania"
                className="flex-1 p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)]"
              />
              <button onClick={addGap} title="Dodaj lukę" className="btn btn-primary">
                <Plus className="w-5 h-5" />
              </button>
            </div>

            <ul className="space-y-2 mb-4">
              {gaps.map((gap, i) => (
                <li
                  key={i}
                  className="flex items-center justify-between p-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800"
                >
                  <span>{gap}</span>
                  <button
                    onClick={() => removeGap(i)}
                    title="Usuń lukę"
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </li>
              ))}
            </ul>

            <div className="flex gap-2">
              <button onClick={() => setStep(2)} className="btn btn-outline">
                Wróć
              </button>
              <button onClick={() => setStep(4)} className="btn btn-primary">
                Dalej <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div
            key="step4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="text-center"
          >
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center">
              <PartyPopper className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Świetna robota!</h3>
            <p className="text-[var(--muted)] mb-6">
              Teraz wróć do źródeł, uzupełnij luki i powtórz proces
            </p>

            <div className="glass-card text-left mb-6">
              <h4 className="font-bold mb-2">Twoje notatki:</h4>
              <p className="text-sm text-[var(--muted)] mb-2">
                <strong>Temat:</strong> {topic}
              </p>
              <p className="text-sm text-[var(--muted)] mb-2">
                <strong>Wyjaśnienie:</strong> {explanation.slice(0, 100)}...
              </p>
              {gaps.length > 0 && (
                <p className="text-sm text-[var(--muted)]">
                  <strong>Luki do uzupełnienia:</strong> {gaps.join(", ")}
                </p>
              )}
            </div>

            <button
              onClick={() => {
                setStep(1);
                setTopic("");
                setExplanation("");
                setGaps([]);
              }}
              className="btn btn-primary"
            >
              Zacznij od nowa
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Active Recall Quiz
function ActiveRecallQuiz() {
  const [topic, setTopic] = useState("");
  const [notes, setNotes] = useState("");
  const [recall, setRecall] = useState("");
  const [showComparison, setShowComparison] = useState(false);

  return (
    <div className="glass-card">
      <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
        <Brain className="w-5 h-5 text-purple-500" />
        Active Recall - Ćwiczenie
      </h3>

      {!showComparison ? (
        <>
          <div className="mb-4">
            <label className="text-sm font-medium text-[var(--muted)] mb-2 block">
              1. Wpisz temat i notatki (lub wklej z materiałów)
            </label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Temat: np. Rachunek zysków i strat"
              className="w-full p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] mb-2 focus:outline-none focus:border-[var(--primary)]"
            />
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Wklej lub napisz notatki do zapamiętania..."
              className="w-full h-32 p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] resize-none focus:outline-none focus:border-[var(--primary)]"
            />
          </div>

          <div className="mb-4">
            <label className="text-sm font-medium text-[var(--muted)] mb-2 block">
              2. Zamknij notatki i napisz wszystko co pamiętasz
            </label>
            <textarea
              value={recall}
              onChange={(e) => setRecall(e.target.value)}
              placeholder="Bez patrzenia - co pamiętasz o tym temacie?"
              className="w-full h-32 p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] resize-none focus:outline-none focus:border-[var(--primary)]"
            />
          </div>

          <button
            onClick={() => setShowComparison(true)}
            disabled={!notes || !recall}
            className="btn btn-primary"
          >
            Sprawdź <ChevronRight className="w-5 h-5" />
          </button>
        </>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
              <h4 className="font-bold text-blue-700 dark:text-blue-300 mb-2">
                Oryginalne notatki
              </h4>
              <p className="text-sm whitespace-pre-wrap">{notes}</p>
            </div>
            <div className="p-4 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
              <h4 className="font-bold text-green-700 dark:text-green-300 mb-2">
                Twoja odpowiedź
              </h4>
              <p className="text-sm whitespace-pre-wrap">{recall}</p>
            </div>
          </div>

          <p className="text-[var(--muted)] mb-4">
            Porównaj obie wersje. Co pominąłeś? Co dodałeś od siebie?
          </p>

          <button
            onClick={() => {
              setShowComparison(false);
              setRecall("");
            }}
            className="btn btn-primary"
          >
            Spróbuj ponownie
          </button>
        </>
      )}
    </div>
  );
}

export default function TechnikiPage() {
  const [selectedTechnique, setSelectedTechnique] = useState<TechniqueId | null>(null);

  const selected = techniques.find((t) => t.id === selectedTechnique);

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        {selectedTechnique && (
          <button
            onClick={() => setSelectedTechnique(null)}
            className="btn btn-outline"
          >
            ← Powrót
          </button>
        )}
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
              <Target className="w-6 h-6 text-white" />
            </div>
            {selected ? selected.name : "Techniki Nauki"}
          </h1>
          <p className="text-[var(--muted)] mt-1">
            {selected
              ? selected.description
              : "Poznaj sprawdzone metody efektywnej nauki"}
          </p>
        </div>
      </div>

      {/* Technique List */}
      {!selectedTechnique && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {techniques.map((technique, index) => {
            const Icon = technique.icon;
            return (
              <motion.div
                key={technique.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setSelectedTechnique(technique.id as TechniqueId)}
                className="glass-card cursor-pointer group"
              >
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${technique.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-bold text-lg mb-2">{technique.name}</h3>
                <p className="text-sm text-[var(--muted)] mb-4">
                  {technique.description}
                </p>
                <div className="flex items-center text-[var(--primary)] text-sm font-medium">
                  Rozpocznij <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      )}

      {/* Selected Technique */}
      {selectedTechnique && selected && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Steps */}
          <div className="glass-card mb-6">
            <h3 className="font-bold text-lg mb-4">Jak to działa?</h3>
            <ol className="space-y-3">
              {selected.steps.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            {selected.link && (
              <a
                href={selected.link}
                className="btn btn-primary mt-4 inline-flex"
              >
                Przejdź do narzędzia <ChevronRight className="w-5 h-5" />
              </a>
            )}
          </div>

          {/* Interactive Tools */}
          {selectedTechnique === "feynman" && <FeynmanTechnique />}
          {selectedTechnique === "cornell" && <CornellNotes />}
          {selectedTechnique === "active" && <ActiveRecallQuiz />}

          {/* Interleaving Info */}
          {selectedTechnique === "interleaving" && (
            <div className="glass-card">
              <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                <Network className="w-5 h-5 text-cyan-500" />
                Jak stosować przeplatanie w FinLearn?
              </h3>
              <ul className="space-y-3 text-[var(--muted)]">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-500 mt-0.5" />
                  <span>
                    W quizach wybieraj losowe pytania ze wszystkich kategorii
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-500 mt-0.5" />
                  <span>
                    Przeglądaj fiszki z różnych tematów w jednej sesji
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-500 mt-0.5" />
                  <span>
                    Łącz naukę teoretyczną z praktyką (kalkulatory + quizy)
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-500 mt-0.5" />
                  <span>
                    Nie spędzaj całej sesji na jednym temacie - zmieniaj co 20-30 min
                  </span>
                </li>
              </ul>
            </div>
          )}

          {/* Spaced Repetition Info */}
          {selectedTechnique === "spaced" && (
            <div className="glass-card">
              <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                <Repeat className="w-5 h-5 text-green-500" />
                Algorytm FSRS w FinLearn
              </h3>
              <p className="text-[var(--muted)] mb-4">
                Nasze fiszki używają zaawansowanego algorytmu FSRS (Free Spaced
                Repetition Scheduler) z 17 parametrami, który optymalizuje
                harmonogram powtórek bazując na:
              </p>
              <ul className="space-y-2 text-[var(--muted)]">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-500 mt-0.5" />
                  Twojej historii odpowiedzi (trudność karty)
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-500 mt-0.5" />
                  Stabilności pamięci (jak długo pamiętasz)
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-500 mt-0.5" />
                  Optymalnym czasie powtórki (90% szansa zapamiętania)
                </li>
              </ul>
              <a href="/fiszki" className="btn btn-primary mt-4 inline-flex">
                Przejdź do fiszek <ChevronRight className="w-5 h-5" />
              </a>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}
