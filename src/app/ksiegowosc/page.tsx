"use client";

import { useState, useEffect, useRef } from "react";
import { useStore } from "@/lib/store";
import { motion } from "framer-motion";
import {
  FileSpreadsheet,
  Plus,
  Calculator,
  BookOpen,
  ArrowRight,
  Check,
  X,
  Lightbulb,
} from "lucide-react";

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

// Polish Chart of Accounts (simplified)
const chartOfAccounts = {
  assets: [
    { code: "010", name: "Środki trwałe" },
    { code: "020", name: "Wartości niematerialne i prawne" },
    { code: "100", name: "Kasa" },
    { code: "130", name: "Rachunek bankowy" },
    { code: "200", name: "Rozrachunki z odbiorcami" },
    { code: "310", name: "Materiały" },
    { code: "330", name: "Towary" },
  ],
  liabilities: [
    { code: "210", name: "Rozrachunki z dostawcami" },
    { code: "220", name: "Rozrachunki publiczno-prawne" },
    { code: "230", name: "Rozrachunki z pracownikami" },
    { code: "240", name: "Kredyty bankowe" },
  ],
  equity: [
    { code: "800", name: "Kapitał zakładowy" },
    { code: "810", name: "Kapitał zapasowy" },
    { code: "820", name: "Kapitał rezerwowy" },
    { code: "860", name: "Wynik finansowy" },
  ],
  revenues: [
    { code: "700", name: "Przychody ze sprzedaży" },
    { code: "750", name: "Przychody finansowe" },
    { code: "760", name: "Pozostałe przychody operacyjne" },
  ],
  expenses: [
    { code: "400", name: "Amortyzacja" },
    { code: "401", name: "Zużycie materiałów" },
    { code: "402", name: "Usługi obce" },
    { code: "403", name: "Podatki i opłaty" },
    { code: "404", name: "Wynagrodzenia" },
    { code: "405", name: "Ubezpieczenia społeczne" },
    { code: "750", name: "Koszty finansowe" },
  ],
};

const allAccounts = [
  ...chartOfAccounts.assets,
  ...chartOfAccounts.liabilities,
  ...chartOfAccounts.equity,
  ...chartOfAccounts.revenues,
  ...chartOfAccounts.expenses,
];

// Practice exercises
const exercises = [
  {
    id: 1,
    title: "Zakup materiałów za gotówkę",
    description: "Firma zakupiła materiały o wartości 5 000 zł płacąc gotówką.",
    hint: "Materiały rosną (Dt 310), Kasa maleje (Ct 100)",
    correctDebit: { account: "310", amount: 5000 },
    correctCredit: { account: "100", amount: 5000 },
  },
  {
    id: 2,
    title: "Sprzedaż towarów na fakturę",
    description: "Sprzedano towary za 10 000 zł z odroczonym terminem płatności.",
    hint: "Należności rosną (Dt 200), Przychody rosną (Ct 700)",
    correctDebit: { account: "200", amount: 10000 },
    correctCredit: { account: "700", amount: 10000 },
  },
  {
    id: 3,
    title: "Otrzymanie przelewu od klienta",
    description: "Klient zapłacił przelewem 8 000 zł za wcześniejszą fakturę.",
    hint: "Bank rośnie (Dt 130), Należności maleją (Ct 200)",
    correctDebit: { account: "130", amount: 8000 },
    correctCredit: { account: "200", amount: 8000 },
  },
  {
    id: 4,
    title: "Wypłata wynagrodzeń przelewem",
    description: "Wypłacono wynagrodzenia pracownikom w kwocie 15 000 zł.",
    hint: "Koszty wynagrodzeń rosną (Dt 404), Bank maleje (Ct 130)",
    correctDebit: { account: "404", amount: 15000 },
    correctCredit: { account: "130", amount: 15000 },
  },
  {
    id: 5,
    title: "Zakup środka trwałego",
    description: "Zakupiono maszynę produkcyjną za 50 000 zł, płatność przelewem.",
    hint: "Środki trwałe rosną (Dt 010), Bank maleje (Ct 130)",
    correctDebit: { account: "010", amount: 50000 },
    correctCredit: { account: "130", amount: 50000 },
  },
];

export default function KsiegowoscPage() {
  const { journalEntries, addJournalEntry } = useStore();
  const [mode, setMode] = useState<"menu" | "practice" | "journal" | "balance">("menu");
  
  // Practice state
  const [currentExercise, setCurrentExercise] = useState(0);
  const [practiceDebit, setPracticeDebit] = useState({ account: "", amount: 0 });
  const [practiceCredit, setPracticeCredit] = useState({ account: "", amount: 0 });
  const [showHint, setShowHint] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [practiceScore, setPracticeScore] = useState(0);
  
  // New entry state
  const [newEntry, setNewEntry] = useState({
    date: new Date().toISOString().split("T")[0],
    description: "",
    debit: [{ account: "", amount: 0 }],
    credit: [{ account: "", amount: 0 }],
  });

  const exercise = exercises[currentExercise];

  const checkAnswer = () => {
    const isDebitCorrect =
      practiceDebit.account === exercise.correctDebit.account &&
      practiceDebit.amount === exercise.correctDebit.amount;
    const isCreditCorrect =
      practiceCredit.account === exercise.correctCredit.account &&
      practiceCredit.amount === exercise.correctCredit.amount;

    const correct = isDebitCorrect && isCreditCorrect;
    setIsCorrect(correct);
    
    if (correct) {
      setPracticeScore(practiceScore + 1);
    }
  };

  const nextExercise = () => {
    if (currentExercise < exercises.length - 1) {
      setCurrentExercise(currentExercise + 1);
      setPracticeDebit({ account: "", amount: 0 });
      setPracticeCredit({ account: "", amount: 0 });
      setShowHint(false);
      setIsCorrect(null);
    } else {
      setMode("menu");
      setCurrentExercise(0);
      setPracticeScore(0);
    }
  };

  const handleAddEntry = () => {
    const totalDebit = newEntry.debit.reduce((sum, d) => sum + d.amount, 0);
    const totalCredit = newEntry.credit.reduce((sum, c) => sum + c.amount, 0);

    if (totalDebit !== totalCredit) {
      alert("Suma Winien musi być równa sumie Ma!");
      return;
    }

    addJournalEntry({
      date: newEntry.date,
      description: newEntry.description,
      debit: newEntry.debit.filter((d) => d.account && d.amount > 0),
      credit: newEntry.credit.filter((c) => c.account && c.amount > 0),
    });

    setNewEntry({
      date: new Date().toISOString().split("T")[0],
      description: "",
      debit: [{ account: "", amount: 0 }],
      credit: [{ account: "", amount: 0 }],
    });
  };

  // Calculate trial balance
  const calculateBalance = () => {
    const balances: { [key: string]: { debit: number; credit: number } } = {};

    journalEntries.forEach((entry) => {
      entry.debit.forEach((d) => {
        if (!balances[d.account]) balances[d.account] = { debit: 0, credit: 0 };
        balances[d.account].debit += d.amount;
      });
      entry.credit.forEach((c) => {
        if (!balances[c.account]) balances[c.account] = { debit: 0, credit: 0 };
        balances[c.account].credit += c.amount;
      });
    });

    return Object.entries(balances).map(([account, { debit, credit }]) => ({
      account,
      name: allAccounts.find((a) => a.code === account)?.name || account,
      debit,
      credit,
      balance: debit - credit,
    }));
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        {mode !== "menu" && (
          <button onClick={() => setMode("menu")} className="btn btn-outline">
            ← Powrót
          </button>
        )}
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <FileSpreadsheet className="w-8 h-8 text-[var(--primary)]" />
            Symulator Księgowości
          </h1>
          <p className="text-[var(--muted)]">
            Ćwicz księgowanie i poznaj zasadę podwójnego zapisu
          </p>
        </div>
      </div>

      {/* Menu */}
      {mode === "menu" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div
            onClick={() => setMode("practice")}
            className="card cursor-pointer gradient-primary text-white hover:transform hover:scale-[1.02] transition-all"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">
                <BookOpen className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-xl font-bold">Ćwiczenia</h2>
                <p className="text-white/80">Praktykuj księgowanie</p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5" />
          </div>

          <div
            onClick={() => setMode("journal")}
            className="card cursor-pointer hover:transform hover:scale-[1.02] transition-all"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <Plus className="w-7 h-7 text-green-500" />
              </div>
              <div>
                <h2 className="text-xl font-bold">Dziennik</h2>
                <p className="text-[var(--muted)]">{journalEntries.length} zapisów</p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-[var(--muted)]" />
          </div>

          <div
            onClick={() => setMode("balance")}
            className="card cursor-pointer hover:transform hover:scale-[1.02] transition-all"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <Calculator className="w-7 h-7 text-blue-500" />
              </div>
              <div>
                <h2 className="text-xl font-bold">Zestawienie obrotów</h2>
                <p className="text-[var(--muted)]">Bilans próbny</p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-[var(--muted)]" />
          </div>
        </motion.div>
      )}

      {/* Practice Mode */}
      {mode === "practice" && exercise && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-6"
        >
          {/* Progress */}
          <div className="flex items-center justify-between">
            <span className="text-[var(--muted)]">
              Ćwiczenie {currentExercise + 1} z {exercises.length}
            </span>
            <span className="badge badge-success">
              Poprawne: {practiceScore}/{currentExercise + (isCorrect === true ? 1 : 0)}
            </span>
          </div>

          <ProgressBar value={((currentExercise + 1) / exercises.length) * 100} />

          {/* Exercise Card */}
          <div className="card">
            <h2 className="text-xl font-bold mb-2">{exercise.title}</h2>
            <p className="text-lg mb-6">{exercise.description}</p>

            {/* Hint */}
            {showHint && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="p-4 rounded-xl bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 mb-6"
              >
                <p className="text-yellow-700 dark:text-yellow-300 flex items-center gap-2">
                  <Lightbulb className="w-4 h-4" /> {exercise.hint}
                </p>
              </motion.div>
            )}

            {/* Entry Form */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Debit */}
              <div className="p-4 rounded-xl border-2 border-green-300 dark:border-green-800 bg-green-50 dark:bg-green-900/10">
                <h3 className="font-bold text-green-700 dark:text-green-400 mb-4">
                  Winien (Dt)
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Konto</label>
                    <select
                      value={practiceDebit.account}
                      onChange={(e) =>
                        setPracticeDebit({ ...practiceDebit, account: e.target.value })
                      }
                      disabled={isCorrect !== null}
                      aria-label="Konto Winien (Dt)"
                      className="w-full p-3 rounded-xl bg-white dark:bg-[var(--card)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)]"
                    >
                      <option value="">Wybierz konto...</option>
                      {allAccounts.map((acc) => (
                        <option key={acc.code} value={acc.code}>
                          {acc.code} - {acc.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Kwota (PLN)</label>
                    <input
                      type="number"
                      value={practiceDebit.amount || ""}
                      onChange={(e) =>
                        setPracticeDebit({ ...practiceDebit, amount: Number(e.target.value) })
                      }
                      disabled={isCorrect !== null}
                      placeholder="0"
                      aria-label="Kwota Winien (Dt)"
                      className="w-full p-3 rounded-xl bg-white dark:bg-[var(--card)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)]"
                    />
                  </div>
                </div>
              </div>

              {/* Credit */}
              <div className="p-4 rounded-xl border-2 border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-900/10">
                <h3 className="font-bold text-red-700 dark:text-red-400 mb-4">Ma (Ct)</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Konto</label>
                    <select
                      value={practiceCredit.account}
                      onChange={(e) =>
                        setPracticeCredit({ ...practiceCredit, account: e.target.value })
                      }
                      disabled={isCorrect !== null}
                      aria-label="Konto Ma (Ct)"
                      className="w-full p-3 rounded-xl bg-white dark:bg-[var(--card)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)]"
                    >
                      <option value="">Wybierz konto...</option>
                      {allAccounts.map((acc) => (
                        <option key={acc.code} value={acc.code}>
                          {acc.code} - {acc.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Kwota (PLN)</label>
                    <input
                      type="number"
                      value={practiceCredit.amount || ""}
                      onChange={(e) =>
                        setPracticeCredit({ ...practiceCredit, amount: Number(e.target.value) })
                      }
                      disabled={isCorrect !== null}
                      placeholder="0"
                      aria-label="Kwota Ma (Ct)"
                      className="w-full p-3 rounded-xl bg-white dark:bg-[var(--card)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Result */}
            {isCorrect !== null && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mt-6 p-4 rounded-xl text-center ${
                  isCorrect
                    ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300"
                    : "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300"
                }`}
              >
                {isCorrect ? (
                  <div className="flex items-center justify-center gap-2">
                    <Check className="w-6 h-6" />
                    <span className="font-bold">Poprawnie!</span>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <X className="w-6 h-6" />
                      <span className="font-bold">Niepoprawnie</span>
                    </div>
                    <p className="text-sm">
                      Prawidłowa odpowiedź: Dt {exercise.correctDebit.account} ({exercise.correctDebit.amount} zł) | 
                      Ct {exercise.correctCredit.account} ({exercise.correctCredit.amount} zł)
                    </p>
                  </div>
                )}
              </motion.div>
            )}

            {/* Actions */}
            <div className="flex gap-4 mt-6">
              {isCorrect === null ? (
                <>
                  <button
                    onClick={() => setShowHint(true)}
                    className="btn btn-outline flex items-center gap-2"
                    disabled={showHint}
                  >
                    <Lightbulb className="w-4 h-4" /> Podpowiedź
                  </button>
                  <button onClick={checkAnswer} className="btn btn-primary flex-1">
                    Sprawdź odpowiedź
                  </button>
                </>
              ) : (
                <button onClick={nextExercise} className="btn btn-primary w-full">
                  {currentExercise < exercises.length - 1 ? "Następne ćwiczenie" : "Zakończ"}
                </button>
              )}
            </div>
          </div>
        </motion.div>
      )}

      {/* Journal Mode */}
      {mode === "journal" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-6"
        >
          {/* New Entry Form */}
          <div className="card">
            <h2 className="text-xl font-bold mb-6">Nowy zapis księgowy</h2>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Data</label>
                  <input
                    type="date"
                    value={newEntry.date}
                    onChange={(e) => setNewEntry({ ...newEntry, date: e.target.value })}
                    aria-label="Data operacji"
                    className="w-full p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Opis operacji</label>
                  <input
                    type="text"
                    value={newEntry.description}
                    onChange={(e) => setNewEntry({ ...newEntry, description: e.target.value })}
                    placeholder="np. Zakup materiałów"
                    className="w-full p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Debit */}
                <div className="p-4 rounded-xl border-2 border-green-300 dark:border-green-800 bg-green-50 dark:bg-green-900/10">
                  <h3 className="font-bold text-green-700 dark:text-green-400 mb-4">
                    Winien (Dt)
                  </h3>
                  {newEntry.debit.map((d, i) => (
                    <div key={i} className="flex gap-2 mb-2">
                      <select
                        value={d.account}
                        onChange={(e) => {
                          const updated = [...newEntry.debit];
                          updated[i].account = e.target.value;
                          setNewEntry({ ...newEntry, debit: updated });
                        }}
                        aria-label={`Konto Winien pozycja ${i + 1}`}
                        className="flex-1 p-2 rounded-lg bg-white dark:bg-[var(--card)] border border-[var(--border)]"
                      >
                        <option value="">Konto...</option>
                        {allAccounts.map((acc) => (
                          <option key={acc.code} value={acc.code}>
                            {acc.code} - {acc.name}
                          </option>
                        ))}
                      </select>
                      <input
                        type="number"
                        value={d.amount || ""}
                        onChange={(e) => {
                          const updated = [...newEntry.debit];
                          updated[i].amount = Number(e.target.value);
                          setNewEntry({ ...newEntry, debit: updated });
                        }}
                        placeholder="Kwota"
                        aria-label={`Kwota Winien pozycja ${i + 1}`}
                        className="w-28 p-2 rounded-lg bg-white dark:bg-[var(--card)] border border-[var(--border)]"
                      />
                    </div>
                  ))}
                  <button
                    onClick={() =>
                      setNewEntry({
                        ...newEntry,
                        debit: [...newEntry.debit, { account: "", amount: 0 }],
                      })
                    }
                    className="text-green-600 text-sm font-medium"
                  >
                    + Dodaj konto
                  </button>
                </div>

                {/* Credit */}
                <div className="p-4 rounded-xl border-2 border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-900/10">
                  <h3 className="font-bold text-red-700 dark:text-red-400 mb-4">Ma (Ct)</h3>
                  {newEntry.credit.map((c, i) => (
                    <div key={i} className="flex gap-2 mb-2">
                      <select
                        value={c.account}
                        onChange={(e) => {
                          const updated = [...newEntry.credit];
                          updated[i].account = e.target.value;
                          setNewEntry({ ...newEntry, credit: updated });
                        }}
                        aria-label={`Konto Ma pozycja ${i + 1}`}
                        className="flex-1 p-2 rounded-lg bg-white dark:bg-[var(--card)] border border-[var(--border)]"
                      >
                        <option value="">Konto...</option>
                        {allAccounts.map((acc) => (
                          <option key={acc.code} value={acc.code}>
                            {acc.code} - {acc.name}
                          </option>
                        ))}
                      </select>
                      <input
                        type="number"
                        value={c.amount || ""}
                        onChange={(e) => {
                          const updated = [...newEntry.credit];
                          updated[i].amount = Number(e.target.value);
                          setNewEntry({ ...newEntry, credit: updated });
                        }}
                        placeholder="Kwota"
                        aria-label={`Kwota Ma pozycja ${i + 1}`}
                        className="w-28 p-2 rounded-lg bg-white dark:bg-[var(--card)] border border-[var(--border)]"
                      />
                    </div>
                  ))}
                  <button
                    onClick={() =>
                      setNewEntry({
                        ...newEntry,
                        credit: [...newEntry.credit, { account: "", amount: 0 }],
                      })
                    }
                    className="text-red-600 text-sm font-medium"
                  >
                    + Dodaj konto
                  </button>
                </div>
              </div>

              <button onClick={handleAddEntry} className="btn btn-primary w-full">
                <Plus className="w-5 h-5" />
                Dodaj zapis
              </button>
            </div>
          </div>

          {/* Journal Entries List */}
          {journalEntries.length > 0 && (
            <div className="card">
              <h2 className="text-xl font-bold mb-4">Dziennik księgowań</h2>
              <div className="space-y-4">
                {journalEntries.slice().reverse().map((entry) => (
                  <div
                    key={entry.id}
                    className="p-4 rounded-xl bg-[var(--card-hover)] border border-[var(--border)]"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <p className="font-semibold">{entry.description}</p>
                        <p className="text-sm text-[var(--muted)]">{entry.date}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="font-medium text-green-600 mb-1">Winien (Dt)</p>
                        {entry.debit.map((d, i) => (
                          <p key={i}>
                            {d.account} - {d.amount.toLocaleString("pl-PL")} zł
                          </p>
                        ))}
                      </div>
                      <div>
                        <p className="font-medium text-red-600 mb-1">Ma (Ct)</p>
                        {entry.credit.map((c, i) => (
                          <p key={i}>
                            {c.account} - {c.amount.toLocaleString("pl-PL")} zł
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* Balance Mode */}
      {mode === "balance" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="card"
        >
          <h2 className="text-xl font-bold mb-6">Zestawienie obrotów i sald</h2>

          {journalEntries.length === 0 ? (
            <p className="text-center text-[var(--muted)] py-12">
              Brak zapisów księgowych. Dodaj zapisy w dzienniku.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[var(--border)]">
                    <th className="text-left py-3 px-4">Konto</th>
                    <th className="text-left py-3 px-4">Nazwa</th>
                    <th className="text-right py-3 px-4">Obroty Dt</th>
                    <th className="text-right py-3 px-4">Obroty Ct</th>
                    <th className="text-right py-3 px-4">Saldo</th>
                  </tr>
                </thead>
                <tbody>
                  {calculateBalance().map((row) => (
                    <tr
                      key={row.account}
                      className="border-b border-[var(--border)]"
                    >
                      <td className="py-3 px-4 font-mono">{row.account}</td>
                      <td className="py-3 px-4">{row.name}</td>
                      <td className="py-3 px-4 text-right text-green-600 font-mono">
                        {row.debit.toLocaleString("pl-PL")}
                      </td>
                      <td className="py-3 px-4 text-right text-red-600 font-mono">
                        {row.credit.toLocaleString("pl-PL")}
                      </td>
                      <td
                        className={`py-3 px-4 text-right font-mono font-bold ${
                          row.balance >= 0 ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        {row.balance.toLocaleString("pl-PL")}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="font-bold bg-[var(--card-hover)]">
                    <td colSpan={2} className="py-3 px-4">
                      SUMA
                    </td>
                    <td className="py-3 px-4 text-right text-green-600 font-mono">
                      {calculateBalance()
                        .reduce((sum, r) => sum + r.debit, 0)
                        .toLocaleString("pl-PL")}
                    </td>
                    <td className="py-3 px-4 text-right text-red-600 font-mono">
                      {calculateBalance()
                        .reduce((sum, r) => sum + r.credit, 0)
                        .toLocaleString("pl-PL")}
                    </td>
                    <td className="py-3 px-4"></td>
                  </tr>
                </tfoot>
              </table>
            </div>
          )}
        </motion.div>
      )}

      {/* Chart of Accounts Reference (on menu) */}
      {mode === "menu" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8"
        >
          <h2 className="text-xl font-bold mb-4">Plan kont (skrócony)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="card">
              <h3 className="font-bold text-green-600 mb-3">Aktywa</h3>
              <ul className="space-y-1 text-sm">
                {chartOfAccounts.assets.map((acc) => (
                  <li key={acc.code}>
                    <span className="font-mono">{acc.code}</span> - {acc.name}
                  </li>
                ))}
              </ul>
            </div>
            <div className="card">
              <h3 className="font-bold text-red-600 mb-3">Pasywa</h3>
              <ul className="space-y-1 text-sm">
                {chartOfAccounts.liabilities.map((acc) => (
                  <li key={acc.code}>
                    <span className="font-mono">{acc.code}</span> - {acc.name}
                  </li>
                ))}
              </ul>
            </div>
            <div className="card">
              <h3 className="font-bold text-blue-600 mb-3">Kapitał</h3>
              <ul className="space-y-1 text-sm">
                {chartOfAccounts.equity.map((acc) => (
                  <li key={acc.code}>
                    <span className="font-mono">{acc.code}</span> - {acc.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
