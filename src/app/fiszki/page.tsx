"use client";

import { useState, useEffect, useRef } from "react";
import { useStore } from "@/lib/store";
import { motion, AnimatePresence } from "framer-motion";
import {
  CreditCard,
  Plus,
  RotateCcw,
  CheckCircle,
  XCircle,
  ThumbsUp,
  ThumbsDown,
  Sparkles,
  ArrowLeft,
  ArrowRight,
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

export default function FiszkiPage() {
  const { flashcards, getDueCards, reviewCard, addFlashcard } = useStore();
  const [mode, setMode] = useState<"menu" | "review" | "browse" | "add">("menu");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [lastRating, setLastRating] = useState<1 | 2 | 3 | 4 | null>(null);

  // New card form
  const [newFront, setNewFront] = useState("");
  const [newBack, setNewBack] = useState("");
  const [newCategory, setNewCategory] = useState("Finanse");

  const dueCards = getDueCards();
  const currentCards = mode === "review" ? dueCards : flashcards;
  const currentCard = currentCards[currentIndex];

  const handleReview = (rating: 1 | 2 | 3 | 4) => {
    if (!currentCard) return;
    
    setLastRating(rating);
    setShowResult(true);
    reviewCard(currentCard.id, rating);

    setTimeout(() => {
      setShowResult(false);
      setIsFlipped(false);
      setLastRating(null);
      
      if (currentIndex < currentCards.length - 1) {
        setCurrentIndex(currentIndex + 1);
      } else {
        setMode("menu");
        setCurrentIndex(0);
      }
    }, 1000);
  };

  const handleAddCard = () => {
    if (!newFront.trim() || !newBack.trim()) return;
    
    addFlashcard({
      front: newFront,
      back: newBack,
      category: newCategory,
    });
    
    setNewFront("");
    setNewBack("");
    setMode("menu");
  };

  const categories = ["Finanse", "Bankowość", "Rachunkowość", "Fintech"];

  const getRatingColor = (rating: number) => {
    switch (rating) {
      case 1: return "text-red-500";
      case 2: return "text-orange-500";
      case 3: return "text-green-500";
      case 4: return "text-blue-500";
      default: return "";
    }
  };

  const getRatingLabel = (rating: number) => {
    switch (rating) {
      case 1: return "Powtórz";
      case 2: return "Trudne";
      case 3: return "Dobrze";
      case 4: return "Łatwe";
      default: return "";
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        {mode !== "menu" && (
          <button
            onClick={() => {
              setMode("menu");
              setCurrentIndex(0);
              setIsFlipped(false);
            }}
            className="btn btn-outline"
          >
            <ArrowLeft className="w-5 h-5" />
            Powrót
          </button>
        )}
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <CreditCard className="w-8 h-8 text-[var(--primary)]" />
            Fiszki
          </h1>
          <p className="text-[var(--muted)]">
            Ucz się z wykorzystaniem algorytmu spaced repetition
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
          {/* Review Due Cards */}
          <div
            className={`card cursor-pointer ${
              dueCards.length > 0
                ? "gradient-primary text-white"
                : "opacity-50 cursor-not-allowed"
            }`}
            onClick={() => dueCards.length > 0 && setMode("review")}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                dueCards.length > 0 ? "bg-white/20" : "bg-gray-200 dark:bg-gray-700"
              }`}>
                <Sparkles className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-xl font-bold">Powtórka</h2>
                <p className={dueCards.length > 0 ? "text-white/80" : "text-[var(--muted)]"}>
                  {dueCards.length} fiszek do przejrzenia
                </p>
              </div>
            </div>
            {dueCards.length === 0 && (
              <p className="text-sm text-[var(--muted)]">
                Wszystkie fiszki przejrzane! Wróć później.
              </p>
            )}
          </div>

          {/* Browse All Cards */}
          <div
            className="card cursor-pointer hover:transform hover:scale-[1.02] transition-all"
            onClick={() => setMode("browse")}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <CreditCard className="w-7 h-7 text-blue-500" />
              </div>
              <div>
                <h2 className="text-xl font-bold">Przeglądaj</h2>
                <p className="text-[var(--muted)]">
                  {flashcards.length} wszystkich fiszek
                </p>
              </div>
            </div>
          </div>

          {/* Add New Card */}
          <div
            className="card cursor-pointer hover:transform hover:scale-[1.02] transition-all"
            onClick={() => setMode("add")}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <Plus className="w-7 h-7 text-green-500" />
              </div>
              <div>
                <h2 className="text-xl font-bold">Dodaj fiszkę</h2>
                <p className="text-[var(--muted)]">
                  Stwórz własną fiszkę
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Review / Browse Mode */}
      {(mode === "review" || mode === "browse") && currentCard && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-6"
        >
          {/* Progress */}
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <ProgressBar value={((currentIndex + 1) / currentCards.length) * 100} />
            </div>
            <span className="text-[var(--muted)]">
              {currentIndex + 1} / {currentCards.length}
            </span>
          </div>

          {/* Category Badge */}
          <div className="flex justify-center">
            <span className="badge badge-primary">{currentCard.category}</span>
          </div>

          {/* Flashcard */}
          <div
            className={`flashcard w-full h-80 cursor-pointer ${isFlipped ? "flipped" : ""}`}
            onClick={() => setIsFlipped(!isFlipped)}
          >
            <div className="flashcard-inner">
              {/* Front */}
              <div className="flashcard-front bg-[var(--card)] border border-[var(--border)] shadow-lg">
                <div className="text-center">
                  <p className="text-sm text-[var(--muted)] mb-4">Pytanie</p>
                  <p className="text-xl font-medium">{currentCard.front}</p>
                  <p className="text-sm text-[var(--muted)] mt-6">
                    Kliknij, aby zobaczyć odpowiedź
                  </p>
                </div>
              </div>

              {/* Back */}
              <div className="flashcard-back bg-[var(--card)] border border-[var(--border)] shadow-lg">
                <div className="text-center">
                  <p className="text-sm text-[var(--muted)] mb-4">Odpowiedź</p>
                  <p className="text-lg">{currentCard.back}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Rating Result */}
          <AnimatePresence>
            {showResult && lastRating && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className={`text-center text-2xl font-bold ${getRatingColor(lastRating)}`}
              >
                {lastRating >= 3 ? (
                  <CheckCircle className="w-12 h-12 mx-auto mb-2" />
                ) : (
                  <RotateCcw className="w-12 h-12 mx-auto mb-2" />
                )}
                {getRatingLabel(lastRating)}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Rating Buttons (only in review mode) */}
          {mode === "review" && isFlipped && !showResult && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-4 gap-4"
            >
              <button
                onClick={() => handleReview(1)}
                className="btn bg-red-500 hover:bg-red-600 text-white flex-col py-4"
              >
                <XCircle className="w-6 h-6 mb-1" />
                <span className="text-sm">Powtórz</span>
                <span className="text-xs opacity-70">&lt;1 min</span>
              </button>
              <button
                onClick={() => handleReview(2)}
                className="btn bg-orange-500 hover:bg-orange-600 text-white flex-col py-4"
              >
                <ThumbsDown className="w-6 h-6 mb-1" />
                <span className="text-sm">Trudne</span>
                <span className="text-xs opacity-70">~1 dzień</span>
              </button>
              <button
                onClick={() => handleReview(3)}
                className="btn bg-green-500 hover:bg-green-600 text-white flex-col py-4"
              >
                <ThumbsUp className="w-6 h-6 mb-1" />
                <span className="text-sm">Dobrze</span>
                <span className="text-xs opacity-70">~3 dni</span>
              </button>
              <button
                onClick={() => handleReview(4)}
                className="btn bg-blue-500 hover:bg-blue-600 text-white flex-col py-4"
              >
                <CheckCircle className="w-6 h-6 mb-1" />
                <span className="text-sm">Łatwe</span>
                <span className="text-xs opacity-70">~7 dni</span>
              </button>
            </motion.div>
          )}

          {/* Browse Navigation */}
          {mode === "browse" && (
            <div className="flex justify-center gap-4">
              <button
                onClick={() => {
                  setCurrentIndex(Math.max(0, currentIndex - 1));
                  setIsFlipped(false);
                }}
                disabled={currentIndex === 0}
                className="btn btn-outline disabled:opacity-50"
              >
                <ArrowLeft className="w-5 h-5" />
                Poprzednia
              </button>
              <button
                onClick={() => {
                  setCurrentIndex(Math.min(currentCards.length - 1, currentIndex + 1));
                  setIsFlipped(false);
                }}
                disabled={currentIndex === currentCards.length - 1}
                className="btn btn-outline disabled:opacity-50"
              >
                Następna
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </motion.div>
      )}

      {/* Add Card Mode */}
      {mode === "add" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card max-w-2xl mx-auto"
        >
          <h2 className="text-xl font-bold mb-6">Dodaj nową fiszkę</h2>

          <div className="space-y-6">
            {/* Category */}
            <div>
              <label className="block text-sm font-medium mb-2">Kategoria</label>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setNewCategory(cat)}
                    className={`px-4 py-2 rounded-xl transition-all ${
                      newCategory === cat
                        ? "bg-[var(--primary)] text-white"
                        : "bg-[var(--card-hover)] hover:bg-[var(--border)]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Front */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Pytanie (przód fiszki)
              </label>
              <textarea
                value={newFront}
                onChange={(e) => setNewFront(e.target.value)}
                placeholder="Wpisz pytanie lub termin..."
                className="w-full p-4 rounded-xl bg-[var(--background)] border border-[var(--border)] resize-none h-32 focus:outline-none focus:border-[var(--primary)]"
              />
            </div>

            {/* Back */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Odpowiedź (tył fiszki)
              </label>
              <textarea
                value={newBack}
                onChange={(e) => setNewBack(e.target.value)}
                placeholder="Wpisz odpowiedź lub definicję..."
                className="w-full p-4 rounded-xl bg-[var(--background)] border border-[var(--border)] resize-none h-32 focus:outline-none focus:border-[var(--primary)]"
              />
            </div>

            {/* Submit */}
            <div className="flex gap-4">
              <button
                onClick={handleAddCard}
                disabled={!newFront.trim() || !newBack.trim()}
                className="btn btn-primary flex-1 disabled:opacity-50"
              >
                <Plus className="w-5 h-5" />
                Dodaj fiszkę
              </button>
              <button
                onClick={() => setMode("menu")}
                className="btn btn-outline"
              >
                Anuluj
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Stats */}
      {mode === "menu" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8"
        >
          <h2 className="text-xl font-bold mb-4">Statystyki fiszek</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((cat) => {
              const catCards = flashcards.filter((c) => c.category === cat);
              const reviewed = catCards.filter((c) => c.reps > 0).length;
              return (
                <div key={cat} className="card text-center">
                  <p className="text-[var(--muted)] text-sm">{cat}</p>
                  <p className="text-2xl font-bold">{catCards.length}</p>
                  <p className="text-xs text-[var(--muted)]">
                    {reviewed} przejrzanych
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}
    </div>
  );
}
