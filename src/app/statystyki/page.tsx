"use client";

import { useStore } from "@/lib/store";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import {
  BarChart3,
  TrendingUp,
  Calendar,
  Target,
  Brain,
  BookOpen,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  AreaChart,
  Area,
} from "recharts";

const COLORS = ["#6366f1", "#22c55e", "#f59e0b", "#ef4444", "#8b5cf6"];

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

export default function StatystykiPage() {
  const { xp, streak, level, flashcards, courses, quizHistory, journalEntries } =
    useStore();

  // Calculate statistics
  const totalCards = flashcards.length;
  const reviewedCards = flashcards.filter((c) => c.reps > 0).length;
  const totalReviews = flashcards.reduce((acc, c) => acc + c.reps, 0);
  const averageDifficulty = flashcards.reduce((acc, c) => acc + c.difficulty, 0) / totalCards;

  const totalLessons = courses.reduce((acc, c) => acc + c.lessons.length, 0);
  const completedLessons = courses.reduce(
    (acc, c) => acc + c.lessons.filter((l) => l.completed).length,
    0
  );

  const totalQuizzes = quizHistory.length;
  const averageScore = totalQuizzes > 0
    ? quizHistory.reduce((acc, q) => acc + (q.score / q.total) * 100, 0) / totalQuizzes
    : 0;
  const perfectQuizzes = quizHistory.filter((q) => q.score === q.total).length;

  // Quiz performance by category
  const quizByCategory = quizHistory.reduce((acc, q) => {
    if (!acc[q.category]) {
      acc[q.category] = { correct: 0, total: 0, count: 0 };
    }
    acc[q.category].correct += q.score;
    acc[q.category].total += q.total;
    acc[q.category].count += 1;
    return acc;
  }, {} as { [key: string]: { correct: number; total: number; count: number } });

  const categoryData = Object.entries(quizByCategory).map(([category, data]) => ({
    name: category,
    accuracy: Math.round((data.correct / data.total) * 100),
    quizzes: data.count,
  }));

  // Flashcard retention curve (simulated based on FSRS)
  const retentionData = [
    { day: 0, retention: 100 },
    { day: 1, retention: 90 },
    { day: 3, retention: 85 },
    { day: 7, retention: 80 },
    { day: 14, retention: 75 },
    { day: 30, retention: 70 },
    { day: 60, retention: 65 },
    { day: 90, retention: 60 },
  ];

  // Cards by category
  const cardsByCategory = flashcards.reduce((acc, card) => {
    acc[card.category] = (acc[card.category] || 0) + 1;
    return acc;
  }, {} as { [key: string]: number });

  const categoryPieData = Object.entries(cardsByCategory).map(([name, value]) => ({
    name,
    value,
  }));

  // Weekly activity (simulated)
  const weeklyActivity = [
    { day: "Pon", cards: 12, quizzes: 2, lessons: 1 },
    { day: "Wt", cards: 8, quizzes: 1, lessons: 0 },
    { day: "Śr", cards: 15, quizzes: 3, lessons: 2 },
    { day: "Czw", cards: 5, quizzes: 0, lessons: 1 },
    { day: "Pt", cards: 20, quizzes: 2, lessons: 0 },
    { day: "Sob", cards: 10, quizzes: 1, lessons: 1 },
    { day: "Ndz", cards: 18, quizzes: 2, lessons: 2 },
  ];

  // Quiz history over time
  const quizTrend = quizHistory.slice(-10).map((q, i) => ({
    quiz: i + 1,
    score: Math.round((q.score / q.total) * 100),
  }));

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <BarChart3 className="w-8 h-8 text-[var(--primary)]" />
            Statystyki
          </h1>
          <p className="text-[var(--muted)]">
            Szczegółowa analiza Twojego postępu w nauce
          </p>
        </div>
      </div>

      {/* Key Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
      >
        <div className="card text-center">
          <Target className="w-8 h-8 text-[var(--primary)] mx-auto mb-2" />
          <div className="text-3xl font-bold">{level}</div>
          <p className="text-sm text-[var(--muted)]">Poziom</p>
          <div className="mt-2">
            <ProgressBar value={xp % 100} />
          </div>
          <p className="text-xs text-[var(--muted)] mt-1">{xp % 100}/100 do następnego</p>
        </div>

        <div className="card text-center">
          <TrendingUp className="w-8 h-8 text-green-500 mx-auto mb-2" />
          <div className="text-3xl font-bold">{xp}</div>
          <p className="text-sm text-[var(--muted)]">Łączne XP</p>
        </div>

        <div className="card text-center">
          <Calendar className="w-8 h-8 text-orange-500 mx-auto mb-2" />
          <div className="text-3xl font-bold">{streak}</div>
          <p className="text-sm text-[var(--muted)]">Dni streak</p>
        </div>

        <div className="card text-center">
          <Brain className="w-8 h-8 text-purple-500 mx-auto mb-2" />
          <div className="text-3xl font-bold">{totalReviews}</div>
          <p className="text-sm text-[var(--muted)]">Powtórzonych fiszek</p>
        </div>
      </motion.div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Weekly Activity */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="card"
        >
          <h2 className="text-xl font-bold mb-4">Aktywność tygodniowa</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={weeklyActivity}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: "12px",
                }}
              />
              <Legend />
              <Bar dataKey="cards" name="Fiszki" fill="#6366f1" radius={[4, 4, 0, 0]} />
              <Bar dataKey="quizzes" name="Quizy" fill="#22c55e" radius={[4, 4, 0, 0]} />
              <Bar dataKey="lessons" name="Lekcje" fill="#f59e0b" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Quiz Performance Trend */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="card"
        >
          <h2 className="text-xl font-bold mb-4">Wyniki quizów</h2>
          {quizTrend.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={quizTrend}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="quiz" label={{ value: "Quiz", position: "bottom" }} />
                <YAxis domain={[0, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "12px",
                  }}
                  formatter={(value: number) => [`${value}%`, "Wynik"]}
                />
                <Area
                  type="monotone"
                  dataKey="score"
                  stroke="#22c55e"
                  fillOpacity={1}
                  fill="url(#colorScore)"
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[250px] flex items-center justify-center text-[var(--muted)]">
              Ukończ pierwszy quiz, aby zobaczyć statystyki
            </div>
          )}
        </motion.div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Retention Curve */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="card"
        >
          <h2 className="text-xl font-bold mb-4">Krzywa retencji (FSRS)</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={retentionData}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
              <XAxis
                dataKey="day"
                label={{ value: "Dni", position: "insideBottom", offset: -5 }}
              />
              <YAxis domain={[0, 100]} unit="%" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: "12px",
                }}
                formatter={(value: number) => [`${value}%`, "Retencja"]}
              />
              <Line
                type="monotone"
                dataKey="retention"
                stroke="#6366f1"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
          <p className="text-sm text-[var(--muted)] mt-2">
            Algorytm FSRS optymalizuje odstępy między powtórkami dla maksymalnej retencji
          </p>
        </motion.div>

        {/* Cards by Category */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="card"
        >
          <h2 className="text-xl font-bold mb-4">Fiszki według kategorii</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={categoryPieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label={({ name, percent }) =>
                  `${name ?? ''} ${(((percent as number) ?? 0) * 100).toFixed(0)}%`
                }
              >
                {categoryPieData.map((entry, index) => (
                  <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: "12px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Detailed Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Flashcards Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="card"
        >
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[var(--primary)]" /> Fiszki
          </h2>
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-[var(--muted)]">Łącznie fiszek</span>
              <span className="font-bold">{totalCards}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--muted)]">Przejrzanych</span>
              <span className="font-bold">{reviewedCards}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--muted)]">Łączne powtórzenia</span>
              <span className="font-bold">{totalReviews}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--muted)]">Średnia trudność</span>
              <span className="font-bold">{averageDifficulty.toFixed(1)}/10</span>
            </div>
          </div>
        </motion.div>

        {/* Courses Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="card"
        >
          <h2 className="text-xl font-bold mb-4">📖 Kursy</h2>
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-[var(--muted)]">Łącznie kursów</span>
              <span className="font-bold">{courses.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--muted)]">Lekcje ukończone</span>
              <span className="font-bold">{completedLessons}/{totalLessons}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--muted)]">Postęp ogółem</span>
              <span className="font-bold">
                {Math.round((completedLessons / totalLessons) * 100)}%
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--muted)]">Szacowany czas</span>
              <span className="font-bold">
                {courses.reduce(
                  (acc, c) =>
                    acc +
                    c.lessons
                      .filter((l) => !l.completed)
                      .reduce((a, l) => a + l.duration, 0),
                  0
                )}{" "}
                min pozostało
              </span>
            </div>
          </div>
        </motion.div>

        {/* Quiz Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="card"
        >
          <h2 className="text-xl font-bold mb-4">🎯 Quizy</h2>
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-[var(--muted)]">Ukończone quizy</span>
              <span className="font-bold">{totalQuizzes}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--muted)]">Średni wynik</span>
              <span className="font-bold">{averageScore.toFixed(0)}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--muted)]">Perfekcyjne wyniki</span>
              <span className="font-bold">{perfectQuizzes}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--muted)]">Wpisy księgowe</span>
              <span className="font-bold">{journalEntries.length}</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Category Performance */}
      {categoryData.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="card mt-6"
        >
          <h2 className="text-xl font-bold mb-4">Wyniki według kategorii</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {categoryData.map((cat) => (
              <div key={cat.name} className="p-4 rounded-xl bg-[var(--card-hover)]">
                <h3 className="font-medium mb-2">{cat.name}</h3>
                <div className="text-2xl font-bold text-[var(--primary)] mb-1">
                  {cat.accuracy}%
                </div>
                <p className="text-sm text-[var(--muted)]">
                  {cat.quizzes} {cat.quizzes === 1 ? "quiz" : "quizów"}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
