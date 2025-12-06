"use client";

import { useState, useEffect, useRef } from "react";
import { useStore } from "@/lib/store";
import { quizQuestions, quizCategories, getRandomQuestions } from "@/lib/quiz-data";
import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap,
  CheckCircle,
  XCircle,
  Clock,
  Trophy,
  RotateCcw,
  ArrowRight,
  Play,
  Lightbulb,
  Award,
  ThumbsUp,
  Dumbbell,
} from "lucide-react";
import { DynamicIcon } from "@/lib/icons";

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

export default function QuizyPage() {
  const { addQuizResult, quizHistory } = useStore();
  const [mode, setMode] = useState<"menu" | "quiz" | "result">("menu");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [questionCount, setQuestionCount] = useState(5);
  const [questions, setQuestions] = useState<typeof quizQuestions>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [timeLeft, setTimeLeft] = useState(0);
  const [timerEnabled, setTimerEnabled] = useState(false);

  const currentQuestion = questions[currentIndex];

  // Refs for timer - avoid stale closures
  const questionCountRef = useRef(questionCount);
  const handleNextRef = useRef<() => void>(undefined);
  
  // Keep refs updated
  useEffect(() => {
    questionCountRef.current = questionCount;
  }, [questionCount]);
  
  // Timer effect
  useEffect(() => {
    if (mode !== "quiz" || !timerEnabled || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          handleNextRef.current?.();
          return questionCountRef.current * 30; // Reset timer
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [mode, timerEnabled, timeLeft]);

  const startQuiz = () => {
    const category = selectedCategory === "all" ? undefined : selectedCategory;
    const randomQuestions = getRandomQuestions(questionCount, category);
    setQuestions(randomQuestions);
    setCurrentIndex(0);
    setScore(0);
    setAnswers([]);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setTimeLeft(questionCount * 30);
    setMode("quiz");
  };

  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null) return;
    
    setSelectedAnswer(index);
    setShowExplanation(true);
    
    if (index === currentQuestion.correctIndex) {
      setScore(score + 1);
    }
    
    setAnswers([...answers, index]);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      // Quiz finished
      const category = selectedCategory === "all" ? "Wszystkie" : selectedCategory;
      addQuizResult(score + (selectedAnswer === currentQuestion?.correctIndex ? 1 : 0), questions.length, category);
      setMode("result");
    }
  };
  
  // Update handleNext ref
  useEffect(() => {
    handleNextRef.current = handleNext;
  });

  const getOptionClass = (index: number) => {
    if (selectedAnswer === null) return "quiz-option";
    
    if (index === currentQuestion.correctIndex) {
      return "quiz-option correct";
    }
    if (index === selectedAnswer && index !== currentQuestion.correctIndex) {
      return "quiz-option incorrect";
    }
    return "quiz-option opacity-50";
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  // Recent quiz history
  const recentQuizzes = quizHistory.slice(-5).reverse();

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <GraduationCap className="w-8 h-8 text-[var(--primary)]" />
          Quizy
        </h1>
        <p className="text-[var(--muted)]">
          Sprawdź swoją wiedzę z finansów, bankowości i rachunkowości
        </p>
      </div>

      {/* Menu */}
      {mode === "menu" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Quiz Setup */}
          <div className="card">
            <h2 className="text-xl font-bold mb-6">Rozpocznij quiz</h2>

            {/* Category Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-3">Kategoria</label>
              <div className="flex flex-wrap gap-2">
                {quizCategories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 ${
                      selectedCategory === cat.id
                        ? "bg-[var(--primary)] text-white"
                        : "bg-[var(--card-hover)] hover:bg-[var(--border)]"
                    }`}
                  >
                    <DynamicIcon name={cat.icon} className="w-4 h-4" />
                    <span>{cat.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Question Count */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-3">Liczba pytań</label>
              <div className="flex gap-2">
                {[5, 10, 15, 20].map((count) => (
                  <button
                    key={count}
                    onClick={() => setQuestionCount(count)}
                    className={`px-6 py-2 rounded-xl transition-all ${
                      questionCount === count
                        ? "bg-[var(--primary)] text-white"
                        : "bg-[var(--card-hover)] hover:bg-[var(--border)]"
                    }`}
                  >
                    {count}
                  </button>
                ))}
              </div>
            </div>

            {/* Timer Toggle */}
            <div className="mb-6">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={timerEnabled}
                  onChange={(e) => setTimerEnabled(e.target.checked)}
                  className="w-5 h-5 rounded accent-[var(--primary)]"
                />
                <span className="font-medium">Włącz timer (30s/pytanie)</span>
              </label>
            </div>

            {/* Start Button */}
            <button
              onClick={startQuiz}
              className="btn btn-primary w-full text-lg py-4"
            >
              <Play className="w-5 h-5" />
              Rozpocznij quiz
            </button>
          </div>

          {/* Recent Quizzes */}
          {recentQuizzes.length > 0 && (
            <div className="card">
              <h2 className="text-xl font-bold mb-4">Ostatnie wyniki</h2>
              <div className="space-y-3">
                {recentQuizzes.map((quiz, i) => {
                  const percentage = Math.round((quiz.score / quiz.total) * 100);
                  return (
                    <div
                      key={i}
                      className="flex items-center justify-between p-4 rounded-xl bg-[var(--card-hover)]"
                    >
                      <div>
                        <p className="font-medium">{quiz.category}</p>
                        <p className="text-sm text-[var(--muted)]">
                          {new Date(quiz.date).toLocaleDateString("pl-PL")}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className={`text-xl font-bold ${
                          percentage >= 80 ? "text-green-500" :
                          percentage >= 50 ? "text-yellow-500" : "text-red-500"
                        }`}>
                          {percentage}%
                        </p>
                        <p className="text-sm text-[var(--muted)]">
                          {quiz.score}/{quiz.total}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* Quiz Mode */}
      {mode === "quiz" && currentQuestion && (
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="badge badge-primary">{currentQuestion.category}</span>
              <span className="text-[var(--muted)]">
                Pytanie {currentIndex + 1} z {questions.length}
              </span>
            </div>
            {timerEnabled && (
              <div className={`flex items-center gap-2 font-mono text-lg ${
                timeLeft < 30 ? "text-red-500" : ""
              }`}>
                <Clock className="w-5 h-5" />
                {formatTime(timeLeft)}
              </div>
            )}
          </div>

          {/* Progress */}
          <ProgressBar value={((currentIndex + 1) / questions.length) * 100} />

          {/* Question */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-6">{currentQuestion.question}</h2>

            {/* Options */}
            <div className="space-y-3">
              {currentQuestion.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  disabled={selectedAnswer !== null}
                  className={`${getOptionClass(index)} w-full text-left flex items-center gap-3`}
                >
                  <span className="w-8 h-8 rounded-full bg-[var(--card-hover)] flex items-center justify-center font-semibold text-sm">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className="flex-1">{option}</span>
                  {selectedAnswer !== null && index === currentQuestion.correctIndex && (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  )}
                  {selectedAnswer === index && index !== currentQuestion.correctIndex && (
                    <XCircle className="w-5 h-5 text-red-500" />
                  )}
                </button>
              ))}
            </div>

            {/* Explanation */}
            <AnimatePresence>
              {showExplanation && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-6 p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800"
                >
                  <p className="font-medium text-blue-700 dark:text-blue-300 mb-2 flex items-center gap-2">
                    <Lightbulb className="w-4 h-4" /> Wyjaśnienie:
                  </p>
                  <p className="text-blue-600 dark:text-blue-400">
                    {currentQuestion.explanation}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Next Button */}
          {selectedAnswer !== null && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <button
                onClick={handleNext}
                className="btn btn-primary w-full"
              >
                {currentIndex < questions.length - 1 ? (
                  <>
                    Następne pytanie
                    <ArrowRight className="w-5 h-5" />
                  </>
                ) : (
                  <>
                    Zobacz wynik
                    <Trophy className="w-5 h-5" />
                  </>
                )}
              </button>
            </motion.div>
          )}
        </motion.div>
      )}

      {/* Result Mode */}
      {mode === "result" && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center space-y-8"
        >
          <div className="card">
            {/* Score */}
            <div className="mb-8">
              <div className={`w-32 h-32 mx-auto rounded-full flex items-center justify-center text-4xl font-bold ${
                (score / questions.length) >= 0.8 ? "bg-green-100 dark:bg-green-900/30 text-green-500" :
                (score / questions.length) >= 0.5 ? "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-500" :
                "bg-red-100 dark:bg-red-900/30 text-red-500"
              }`}>
                {Math.round((score / questions.length) * 100)}%
              </div>
              <h2 className="text-2xl font-bold mt-6 flex items-center justify-center gap-2">
                {(score / questions.length) >= 0.8 ? <><Award className="w-6 h-6 text-green-500" /> Świetnie!</> :
                 (score / questions.length) >= 0.5 ? <><ThumbsUp className="w-6 h-6 text-yellow-500" /> Nieźle!</> :
                 <><Dumbbell className="w-6 h-6 text-red-500" /> Spróbuj ponownie!</>}
              </h2>
              <p className="text-[var(--muted)] mt-2">
                Odpowiedziałeś poprawnie na {score} z {questions.length} pytań
              </p>
            </div>

            {/* Summary */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="p-4 rounded-xl bg-green-50 dark:bg-green-900/20">
                <CheckCircle className="w-6 h-6 text-green-500 mx-auto mb-2" />
                <p className="text-2xl font-bold text-green-600">{score}</p>
                <p className="text-sm text-green-600">Poprawne</p>
              </div>
              <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/20">
                <XCircle className="w-6 h-6 text-red-500 mx-auto mb-2" />
                <p className="text-2xl font-bold text-red-600">{questions.length - score}</p>
                <p className="text-sm text-red-600">Błędne</p>
              </div>
              <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20">
                <Trophy className="w-6 h-6 text-blue-500 mx-auto mb-2" />
                <p className="text-2xl font-bold text-blue-600">+{Math.round((score / questions.length) * 50)}</p>
                <p className="text-sm text-blue-600">XP zdobyte</p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <button
                onClick={() => {
                  setMode("menu");
                  setCurrentIndex(0);
                  setScore(0);
                }}
                className="btn btn-outline flex-1"
              >
                <RotateCcw className="w-5 h-5" />
                Nowy quiz
              </button>
              <button
                onClick={startQuiz}
                className="btn btn-primary flex-1"
              >
                <Play className="w-5 h-5" />
                Powtórz
              </button>
            </div>
          </div>

          {/* Question Review */}
          <div className="card text-left">
            <h3 className="text-lg font-bold mb-4">Przegląd odpowiedzi</h3>
            <div className="space-y-3">
              {questions.map((q, i) => (
                <div
                  key={i}
                  className={`p-4 rounded-xl ${
                    answers[i] === q.correctIndex
                      ? "bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800"
                      : "bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {answers[i] === q.correctIndex ? (
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-500 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <p className="font-medium">{q.question}</p>
                      <p className="text-sm text-[var(--muted)] mt-1">
                        Poprawna: {q.options[q.correctIndex]}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
