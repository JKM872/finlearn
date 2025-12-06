"use client";

import { useStore } from "@/lib/store";
import { useState, useEffect, useRef } from "react";
import {
  BookOpen,
  CreditCard,
  Trophy,
  Flame,
  Target,
  TrendingUp,
  Clock,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Timer,
  Brain,
  Quote,
  Cloud,
  Bitcoin,
  RefreshCw,
  Sun,
  CloudSun,
  CloudRain,
  CloudSnow,
  CloudLightning,
  Hand,
  Coins,
  FileQuestion,
} from "lucide-react";
import Link from "next/link";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { motion } from "framer-motion";
import { getCryptoPrices, getRandomQuote, getWeather, getGithubRepos, CryptoPrice, Quote as QuoteType } from "@/lib/api";

import { getCourseIcon, DynamicIcon } from "@/lib/icons";

interface WeatherData {
  temperature: number;
  weatherCode: number;
  description: string;
  icon: string;
}

export default function Dashboard() {
  const { streak, xp, level, flashcards, courses, quizHistory, getDueCards, achievements } =
    useStore();

  const [crypto, setCrypto] = useState<CryptoPrice | null>(null);
  const [quote, setQuote] = useState<QuoteType | null>(null);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [repos, setRepos] = useState<any[]>([]);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [cryptoData, quoteData, repoData] = await Promise.all([
          getCryptoPrices(),
          getRandomQuote(),
          getGithubRepos("financial education", 5),
        ]);
        setCrypto(cryptoData);
        setQuote(quoteData);
        setRepos(repoData || []);
        
        // Get weather for Warsaw (default)
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            async (position) => {
              const weatherData = await getWeather(
                position.coords.latitude,
                position.coords.longitude
              );
              setWeather(weatherData);
            },
            async () => {
              // Default to Warsaw if geolocation fails
              const weatherData = await getWeather(52.23, 21.01);
              setWeather(weatherData);
            }
          );
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    // Update time every minute
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const dueCards = getDueCards();
  const completedLessons = courses.reduce(
    (acc, c) => acc + c.lessons.filter((l) => l.completed).length,
    0
  );
  const totalLessons = courses.reduce((acc, c) => acc + c.lessons.length, 0);
  const unlockedAchievements = achievements.filter((a) => a.unlockedAt).length;

  // Generate chart data from quiz history
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    const dateStr = date.toISOString().split("T")[0];
    const dayQuizzes = quizHistory.filter((q) => q.date.startsWith(dateStr));
    const avgScore =
      dayQuizzes.length > 0
        ? dayQuizzes.reduce((acc, q) => acc + (q.score / q.total) * 100, 0) /
          dayQuizzes.length
        : 0;
    return {
      day: date.toLocaleDateString("pl-PL", { weekday: "short" }),
      wynik: Math.round(avgScore),
    };
  });

  const getWeatherIcon = (code: number) => {
    if (code === 0) return <Sun className="w-8 h-8 text-yellow-500" />;
    if (code <= 3) return <CloudSun className="w-8 h-8 text-yellow-400" />;
    if (code <= 48) return <Cloud className="w-8 h-8 text-gray-400" />;
    if (code <= 67) return <CloudRain className="w-8 h-8 text-blue-400" />;
    if (code <= 77) return <CloudSnow className="w-8 h-8 text-blue-200" />;
    if (code <= 82) return <CloudRain className="w-8 h-8 text-blue-500" />;
    if (code <= 86) return <CloudSnow className="w-8 h-8 text-blue-300" />;
    return <CloudLightning className="w-8 h-8 text-purple-500" />;
  };

  // Small ref-based progress bar to avoid JSX inline style lint rule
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

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return "Dzień dobry";
    if (hour < 18) return "Cześć";
    return "Dobry wieczór";
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { type: "spring" as const, stiffness: 100 }
    },
  };

  return (
    <motion.div
      className="space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header with Time and Weather */}
      <motion.div variants={itemVariants} className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
            {getGreeting()}! <Hand className="w-8 h-8 text-yellow-500 animate-wave" />
          </h1>
          <p className="text-[var(--muted)]">
            {currentTime.toLocaleDateString("pl-PL", { 
              weekday: "long", 
              day: "numeric", 
              month: "long" 
            })}
          </p>
        </div>
        {weather && (
          <div className="glass-card px-4 py-2 flex items-center gap-3">
            {getWeatherIcon(weather.weatherCode)}
            <span className="font-semibold text-lg">{weather.temperature}°C</span>
          </div>
        )}
      </motion.div>

      {/* Bento Grid Layout */}
      <div className="bento-grid">
        {/* Hero Card - Continue Learning */}
        {dueCards.length > 0 && (
          <motion.div variants={itemVariants} className="bento-item-featured">
            <Link href="/fiszki" className="block h-full">
              <div className="glass-card h-full bg-[var(--primary)] text-white p-6 hover:scale-[1.02] transition-all cursor-pointer overflow-hidden relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
                      <Sparkles className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">Czas na powtórkę!</h3>
                      <p className="text-white/80">
                        Masz {dueCards.length} fiszek do przejrzenia
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-white/90">
                    <span>Rozpocznij naukę</span>
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        )}

        {/* Stats Cards */}
        <motion.div variants={itemVariants} className="bento-item">
          <div className="glass-card h-full p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center shadow-lg">
              <Flame className={`w-6 h-6 text-white ${streak > 0 ? "streak-fire" : ""}`} />
            </div>
            <div>
              <p className="text-[var(--muted)] text-sm">Streak</p>
              <p className="text-2xl font-bold">{streak} <span className="text-base font-normal text-[var(--muted)]">dni</span></p>
            </div>
          </div>
        </motion.div>

        {/* GitHub Resources */}
        <motion.div variants={itemVariants} className="bento-item-wide">
          <div className="glass-card h-full p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold flex items-center gap-2">
                <svg className="w-5 h-5 text-gray-700" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.463-1.11-1.463-.908-.62.069-.607.069-.607 1.004.071 1.532 1.032 1.532 1.032.892 1.528 2.341 1.087 2.91.832.091-.647.35-1.087.636-1.337-2.22-.253-4.555-1.11-4.555-4.943 0-1.09.39-1.982 1.029-2.679-.103-.253-.446-1.272.098-2.65 0 0 .84-.269 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.295 2.748-1.026 2.748-1.026.546 1.378.203 2.397.1 2.65.64.697 1.028 1.589 1.028 2.679 0 3.842-2.337 4.687-4.566 4.935.359.31.679.923.679 1.861 0 1.343-.012 2.427-.012 2.756 0 .268.18.58.688.481C19.137 20.164 22 16.418 22 12c0-5.523-4.477-10-10-10z" fill="currentColor"/>
                </svg>
                Zasoby z GitHub
              </h3>
              <span className="text-xs text-[var(--muted)]">Top repo</span>
            </div>
            {repos.length === 0 ? (
              <p className="text-[var(--muted)]">Brak zasobów do wyświetlenia</p>
            ) : (
              <ul className="space-y-3">
                {repos.map((r) => (
                  <li key={r.html_url} className="p-3 rounded-lg hover:bg-[var(--card-hover)] transition-all">
                    <a href={r.html_url} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="font-medium truncate">{r.name}</div>
                        <div className="text-xs text-[var(--muted)] truncate">{r.description || "Brak opisu"}</div>
                      </div>
                      <div className="text-sm text-[var(--muted)] flex items-center gap-2">
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 2l2.09 6.26L20 9.27l-5 3.64L16.18 20 12 16.9 7.82 20 9 12.91l-5-3.64 5.91-.99L12 2z" fill="currentColor"/>
                        </svg>
                        <span>{r.stargazers_count}</span>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="bento-item">
          <div className="glass-card h-full p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center shadow-lg">
              <Trophy className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-[var(--muted)] text-sm">Poziom {level}</p>
              <p className="text-2xl font-bold">{xp} <span className="text-base font-normal text-[var(--muted)]">XP</span></p>
            </div>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="bento-item">
          <div className="glass-card h-full p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center shadow-lg">
              <CreditCard className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-[var(--muted)] text-sm">Do powtórki</p>
              <p className="text-2xl font-bold">{dueCards.length} <span className="text-base font-normal text-[var(--muted)]">fiszek</span></p>
            </div>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="bento-item">
          <div className="glass-card h-full p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-lg">
              <Target className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-[var(--muted)] text-sm">Ukończone</p>
              <p className="text-2xl font-bold">{completedLessons}<span className="text-base font-normal text-[var(--muted)]">/{totalLessons}</span></p>
            </div>
          </div>
        </motion.div>

        {/* Crypto Widget */}
        <motion.div variants={itemVariants} className="bento-item-wide">
          <div className="glass-card h-full p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold flex items-center gap-2">
                <Bitcoin className="w-5 h-5 text-orange-500" />
                Kryptowaluty
              </h3>
              {loading && <RefreshCw className="w-4 h-4 animate-spin text-[var(--muted)]" />}
            </div>
            {loading ? (
              <div className="space-y-3">
                <div className="skeleton h-8 w-full rounded-lg" />
                <div className="skeleton h-8 w-full rounded-lg" />
              </div>
            ) : crypto ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-xl bg-[var(--card-hover)]">
                  <div className="flex items-center gap-3">
                    <Bitcoin className="w-8 h-8 text-orange-500" />
                    <span className="font-medium">Bitcoin</span>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">{crypto.bitcoin.pln.toLocaleString('pl-PL')} PLN</p>
                    <p className={`text-xs ${crypto.bitcoin.pln_24h_change >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                      {crypto.bitcoin.pln_24h_change >= 0 ? '↑' : '↓'} {Math.abs(crypto.bitcoin.pln_24h_change).toFixed(2)}%
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-[var(--card-hover)]">
                  <div className="flex items-center gap-3">
                    <Coins className="w-8 h-8 text-blue-500" />
                    <span className="font-medium">Ethereum</span>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">{crypto.ethereum.pln.toLocaleString('pl-PL')} PLN</p>
                    <p className={`text-xs ${crypto.ethereum.pln_24h_change >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                      {crypto.ethereum.pln_24h_change >= 0 ? '↑' : '↓'} {Math.abs(crypto.ethereum.pln_24h_change).toFixed(2)}%
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-[var(--muted)] text-sm">Nie udało się pobrać danych</p>
            )}
          </div>
        </motion.div>

        {/* Quote of the Day */}
        <motion.div variants={itemVariants} className="bento-item-wide">
          <div className="glass-card h-full p-5 bg-purple-50 dark:bg-purple-900/10">
            <div className="flex items-start gap-3">
              <Quote className="w-8 h-8 text-purple-500 flex-shrink-0" />
              <div>
                {loading ? (
                  <>
                    <div className="skeleton h-4 w-full rounded mb-2" />
                    <div className="skeleton h-4 w-3/4 rounded mb-3" />
                    <div className="skeleton h-3 w-1/3 rounded" />
                  </>
                ) : quote ? (
                  <>
                    <p className="text-lg italic mb-2">&ldquo;{quote.content}&rdquo;</p>
                    <p className="text-sm text-[var(--muted)]">— {quote.author}</p>
                  </>
                ) : (
                  <p className="text-[var(--muted)]">Brak cytatu</p>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div variants={itemVariants} className="bento-item-tall">
          <div className="glass-card h-full p-5">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[var(--primary)]" />
              Szybki dostęp
            </h3>
            <div className="space-y-2">
              <Link
                href="/pomodoro"
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-[var(--card-hover)] transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Timer className="w-5 h-5 text-red-500" />
                </div>
                <div>
                  <span className="font-medium block">Pomodoro</span>
                  <span className="text-xs text-[var(--muted)]">Skup się na nauce</span>
                </div>
              </Link>
              <Link
                href="/techniki"
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-[var(--card-hover)] transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Brain className="w-5 h-5 text-amber-500" />
                </div>
                <div>
                  <span className="font-medium block">Techniki</span>
                  <span className="text-xs text-[var(--muted)]">Metody nauki</span>
                </div>
              </Link>
              <Link
                href="/quizy"
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-[var(--card-hover)] transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <FileQuestion className="w-5 h-5 text-purple-500" />
                </div>
                <div>
                  <span className="font-medium block">Quizy</span>
                  <span className="text-xs text-[var(--muted)]">Sprawdź wiedzę</span>
                </div>
              </Link>
              <Link
                href="/kursy-walut"
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-[var(--card-hover)] transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <TrendingUp className="w-5 h-5 text-green-500" />
                </div>
                <div>
                  <span className="font-medium block">Kursy walut</span>
                  <span className="text-xs text-[var(--muted)]">Dane z NBP</span>
                </div>
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Daily Goals */}
        <motion.div variants={itemVariants} className="bento-item">
          <div className="glass-card h-full p-5">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Target className="w-5 h-5 text-[var(--primary)]" />
              Cele dnia
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center ${
                    dueCards.length === 0
                      ? "bg-green-100 dark:bg-green-900/30"
                      : "bg-gray-100 dark:bg-gray-800"
                  }`}
                >
                  {dueCards.length === 0 ? (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  ) : (
                    <Clock className="w-4 h-4 text-gray-400" />
                  )}
                </div>
                <span className={`text-sm ${dueCards.length === 0 ? "line-through text-[var(--muted)]" : ""}`}>
                  Przejrzyj fiszki
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center ${
                    quizHistory.some((q) => q.date.startsWith(new Date().toISOString().split("T")[0]))
                      ? "bg-green-100 dark:bg-green-900/30"
                      : "bg-gray-100 dark:bg-gray-800"
                  }`}
                >
                  {quizHistory.some((q) =>
                    q.date.startsWith(new Date().toISOString().split("T")[0])
                  ) ? (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  ) : (
                    <Clock className="w-4 h-4 text-gray-400" />
                  )}
                </div>
                <span className="text-sm">Rozwiąż quiz</span>
              </div>
              <div className="flex items-center gap-3">
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center ${
                    completedLessons > 0
                      ? "bg-green-100 dark:bg-green-900/30"
                      : "bg-gray-100 dark:bg-gray-800"
                  }`}
                >
                  {completedLessons > 0 ? (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  ) : (
                    <Clock className="w-4 h-4 text-gray-400" />
                  )}
                </div>
                <span className="text-sm">Ukończ lekcję</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Course Progress */}
        <motion.div variants={itemVariants} className="bento-item-featured">
          <div className="glass-card h-full p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[var(--primary)]" />
                Twoje kursy
              </h3>
              <Link
                href="/kursy"
                className="text-[var(--primary)] hover:underline text-sm font-medium"
              >
                Zobacz wszystkie →
              </Link>
            </div>
            <div className="space-y-3">
              {courses.slice(0, 3).map((course) => {
                const courseStyle = getCourseIcon(course.category);
                const IconComponent = courseStyle.icon;
                return (
                <Link
                  key={course.id}
                  href={`/kursy/${course.id}`}
                  className="block"
                >
                  <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-[var(--card-hover)] transition-all">
                    <div className={`w-10 h-10 rounded-xl ${courseStyle.bg} flex items-center justify-center`}>
                      <IconComponent className={`w-5 h-5 ${courseStyle.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium truncate">{course.title}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex-1">
                          <ProgressBar value={course.progress} />
                        </div>
                        <span className="text-xs text-[var(--muted)] w-10 text-right">
                          {course.progress}%
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              )})}
            </div>
          </div>
        </motion.div>

        {/* Quiz Chart */}
        <motion.div variants={itemVariants} className="bento-item-wide">
          <div className="glass-card h-full p-5">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[var(--primary)]" />
              Wyniki quizów (7 dni)
            </h3>
            <div className="h-40">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={last7Days}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="day" stroke="var(--muted)" fontSize={12} />
                  <YAxis stroke="var(--muted)" domain={[0, 100]} fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      background: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="wynik"
                    stroke="url(#gradient)"
                    strokeWidth={3}
                    dot={{ fill: "var(--primary)", strokeWidth: 2 }}
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="var(--primary)" />
                      <stop offset="100%" stopColor="var(--primary)" stopOpacity={0.5} />
                    </linearGradient>
                  </defs>
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </motion.div>

        {/* Achievements Preview */}
        <motion.div variants={itemVariants} className="bento-item">
          <div className="glass-card h-full p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-500" />
                Osiągnięcia
              </h3>
              <span className="text-xs px-2 py-1 rounded-full bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400 font-medium">
                {unlockedAchievements}/{achievements.length}
              </span>
            </div>
            <div className="grid grid-cols-5 gap-2 mb-3">
              {achievements.slice(0, 10).map((achievement) => (
                <div
                  key={achievement.id}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-lg tooltip ${
                    achievement.unlockedAt
                      ? "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400"
                      : "bg-gray-100 dark:bg-gray-800 grayscale opacity-50 text-gray-400"
                  }`}
                  data-tooltip={achievement.title}
                >
                  <DynamicIcon name={achievement.icon} className="w-5 h-5" />
                </div>
              ))}
            </div>
            <Link
              href="/osiagniecia"
              className="text-[var(--primary)] hover:underline text-sm font-medium"
            >
              Zobacz wszystkie →
            </Link>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
