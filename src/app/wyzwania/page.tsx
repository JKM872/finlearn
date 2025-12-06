"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Target,
  Flame,
  Trophy,
  Star,
  Zap,
  Gift,
  Calendar,
  CheckCircle,
  Lock,
  Clock,
  TrendingUp,
  Award,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import { useStore } from "@/lib/store";

interface DailyChallenge {
  id: string;
  title: string;
  description: string;
  type: "flashcards" | "quiz" | "lesson" | "streak" | "xp";
  target: number;
  current: number;
  xpReward: number;
  completed: boolean;
  icon: typeof Target;
}

interface WeeklyChallenge {
  id: string;
  title: string;
  description: string;
  target: number;
  current: number;
  xpReward: number;
  completed: boolean;
  daysLeft: number;
}

const DAILY_CHALLENGES_KEY = "finlearn-daily-challenges";
const WEEKLY_CHALLENGE_KEY = "finlearn-weekly-challenge";

export default function WyzwaniaPage() {
  const { xp, streak, flashcards, quizHistory, courses, addXP } = useStore();
  const [dailyChallenges, setDailyChallenges] = useState<DailyChallenge[]>([]);
  const [weeklyChallenge, setWeeklyChallenge] = useState<WeeklyChallenge | null>(null);
  const [showReward, setShowReward] = useState(false);
  const [rewardXP, setRewardXP] = useState(0);
  const [dailyXPEarned, setDailyXPEarned] = useState(0);
  const [dailyGoal] = useState(50);

  // Generuj dzienne wyzwania
  useEffect(() => {
    const today = new Date().toDateString();
    const stored = localStorage.getItem(DAILY_CHALLENGES_KEY);
    
    if (stored) {
      const { date, challenges, xpEarned } = JSON.parse(stored);
      if (date === today) {
        setDailyChallenges(challenges);
        setDailyXPEarned(xpEarned || 0);
        return;
      }
    }

    // Nowy dzień - generuj nowe wyzwania
    const newChallenges: DailyChallenge[] = [
      {
        id: "daily-1",
        title: "Powtórz fiszki",
        description: "Przejrzyj 10 fiszek",
        type: "flashcards",
        target: 10,
        current: 0,
        xpReward: 30,
        completed: false,
        icon: Zap,
      },
      {
        id: "daily-2",
        title: "Quiz dnia",
        description: "Ukończ quiz z min. 70% wynikiem",
        type: "quiz",
        target: 1,
        current: 0,
        xpReward: 40,
        completed: false,
        icon: Target,
      },
      {
        id: "daily-3",
        title: "Ucz się dalej",
        description: "Ukończ 1 lekcję",
        type: "lesson",
        target: 1,
        current: 0,
        xpReward: 25,
        completed: false,
        icon: Star,
      },
      {
        id: "daily-4",
        title: "Zdobywaj XP",
        description: "Zdobądź 50 XP",
        type: "xp",
        target: 50,
        current: 0,
        xpReward: 20,
        completed: false,
        icon: TrendingUp,
      },
    ];

    setDailyChallenges(newChallenges);
    setDailyXPEarned(0);
    localStorage.setItem(DAILY_CHALLENGES_KEY, JSON.stringify({
      date: today,
      challenges: newChallenges,
      xpEarned: 0,
    }));
  }, []);

  // Generuj tygodniowe wyzwanie
  useEffect(() => {
    const stored = localStorage.getItem(WEEKLY_CHALLENGE_KEY);
    const now = new Date();
    const dayOfWeek = now.getDay();
    const daysUntilSunday = dayOfWeek === 0 ? 0 : 7 - dayOfWeek;

    if (stored) {
      const challenge = JSON.parse(stored);
      // Sprawdź czy wyzwanie jest z tego tygodnia
      const challengeDate = new Date(challenge.startDate);
      const weekDiff = Math.floor((now.getTime() - challengeDate.getTime()) / (7 * 24 * 60 * 60 * 1000));
      
      if (weekDiff < 1) {
        setWeeklyChallenge({ ...challenge, daysLeft: daysUntilSunday });
        return;
      }
    }

    // Nowy tydzień - nowe wyzwanie
    const weeklyOptions: Omit<WeeklyChallenge, "daysLeft" | "startDate">[] = [
      {
        id: "weekly-1",
        title: "Mistrz Fiszek",
        description: "Przejrzyj 100 fiszek w tym tygodniu",
        target: 100,
        current: 0,
        xpReward: 200,
        completed: false,
      },
      {
        id: "weekly-2",
        title: "Quiz Champion",
        description: "Ukończ 10 quizów z min. 80% wynikiem",
        target: 10,
        current: 0,
        xpReward: 250,
        completed: false,
      },
      {
        id: "weekly-3",
        title: "Seria zwycięstw",
        description: "Utrzymaj 7-dniowy streak",
        target: 7,
        current: streak,
        xpReward: 300,
        completed: false,
      },
    ];

    const randomChallenge = weeklyOptions[Math.floor(Math.random() * weeklyOptions.length)];
    const newWeeklyChallenge = {
      ...randomChallenge,
      daysLeft: daysUntilSunday,
      startDate: now.toISOString(),
    };

    setWeeklyChallenge(newWeeklyChallenge);
    localStorage.setItem(WEEKLY_CHALLENGE_KEY, JSON.stringify(newWeeklyChallenge));
  }, [streak]);

  // Aktualizuj postęp wyzwań
  useEffect(() => {
    const today = new Date().toDateString();
    const todayQuizzes = quizHistory.filter((q) => 
      new Date(q.date).toDateString() === today && (q.score / q.total) >= 0.7
    );
    const todayLessons = courses.reduce((acc, c) => 
      acc + c.lessons.filter((l) => l.completed).length, 0
    );
    const reviewedToday = flashcards.filter((f) => 
      f.lastReview && new Date(f.lastReview).toDateString() === today
    ).length;

    setDailyChallenges((prev) => {
      const updated = prev.map((challenge) => {
        let current = challenge.current;
        
        switch (challenge.type) {
          case "flashcards":
            current = reviewedToday;
            break;
          case "quiz":
            current = todayQuizzes.length;
            break;
          case "lesson":
            current = todayLessons;
            break;
          case "xp":
            current = dailyXPEarned;
            break;
        }

        const completed = current >= challenge.target;
        return { ...challenge, current, completed };
      });

      // Zapisz do localStorage
      const stored = localStorage.getItem(DAILY_CHALLENGES_KEY);
      if (stored) {
        const data = JSON.parse(stored);
        if (data.date === today) {
          localStorage.setItem(DAILY_CHALLENGES_KEY, JSON.stringify({
            ...data,
            challenges: updated,
          }));
        }
      }

      return updated;
    });

    // Aktualizuj tygodniowe wyzwanie
    if (weeklyChallenge) {
      let current = weeklyChallenge.current;
      
      if (weeklyChallenge.id === "weekly-3") {
        current = streak;
      }
      // Inne typy można dodać później

      if (current !== weeklyChallenge.current) {
        const updated = { ...weeklyChallenge, current };
        setWeeklyChallenge(updated);
        localStorage.setItem(WEEKLY_CHALLENGE_KEY, JSON.stringify(updated));
      }
    }
  }, [flashcards, quizHistory, courses, streak, dailyXPEarned, weeklyChallenge]);

  const claimReward = (challenge: DailyChallenge) => {
    if (!challenge.completed) return;
    
    // Sprawdź czy już odebrano
    const stored = localStorage.getItem(DAILY_CHALLENGES_KEY);
    if (stored) {
      const data = JSON.parse(stored);
      const updatedChallenges = data.challenges.map((c: DailyChallenge) => 
        c.id === challenge.id ? { ...c, claimed: true } : c
      );
      
      const alreadyClaimed = data.challenges.find((c: DailyChallenge & { claimed?: boolean }) => 
        c.id === challenge.id && c.claimed
      );
      
      if (alreadyClaimed) return;

      localStorage.setItem(DAILY_CHALLENGES_KEY, JSON.stringify({
        ...data,
        challenges: updatedChallenges,
        xpEarned: (data.xpEarned || 0) + challenge.xpReward,
      }));
      
      setDailyXPEarned((prev) => prev + challenge.xpReward);
    }

    addXP(challenge.xpReward);
    setRewardXP(challenge.xpReward);
    setShowReward(true);
    setTimeout(() => setShowReward(false), 2000);
  };

  const completedCount = dailyChallenges.filter((c) => c.completed).length;
  const dailyProgress = (dailyXPEarned / dailyGoal) * 100;

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <Target className="w-8 h-8 text-[var(--primary)]" />
          Wyzwania
        </h1>
        <p className="text-[var(--muted)] mt-1">
          Wykonuj codzienne wyzwania i zdobywaj dodatkowe XP!
        </p>
      </div>

      {/* Daily Progress */}
      <div className="card mb-8 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border-indigo-200 dark:border-indigo-800">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center">
              <Flame className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Dzienny cel XP</h2>
              <p className="text-sm text-[var(--muted)]">
                {dailyXPEarned} / {dailyGoal} XP
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-2">
              <Flame className={`w-5 h-5 ${streak > 0 ? "text-orange-500" : "text-gray-400"}`} />
              <span className="font-bold text-xl">{streak}</span>
              <span className="text-sm text-[var(--muted)]">dni streak</span>
            </div>
          </div>
        </div>
        
        <div className="h-4 bg-[var(--border)] rounded-full overflow-hidden mb-2">
          <motion.div
            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(dailyProgress, 100)}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-[var(--muted)]">
            {completedCount} z {dailyChallenges.length} wyzwań ukończonych
          </span>
          {dailyProgress >= 100 && (
            <span className="text-green-500 flex items-center gap-1">
              <CheckCircle className="w-4 h-4" />
              Cel osiągnięty!
            </span>
          )}
        </div>
      </div>

      {/* Daily Challenges */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-5 h-5 text-[var(--primary)]" />
          <h2 className="text-xl font-bold">Dzienne wyzwania</h2>
          <span className="text-sm text-[var(--muted)]">
            (resetują się o północy)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {dailyChallenges.map((challenge, index) => {
            const Icon = challenge.icon;
            const progress = Math.min((challenge.current / challenge.target) * 100, 100);
            
            return (
              <motion.div
                key={challenge.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`card ${challenge.completed ? "border-green-500 bg-green-50/50 dark:bg-green-900/20" : ""}`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    challenge.completed 
                      ? "bg-green-500" 
                      : "bg-gradient-to-r from-indigo-500/20 to-purple-500/20"
                  }`}>
                    {challenge.completed ? (
                      <CheckCircle className="w-6 h-6 text-white" />
                    ) : (
                      <Icon className="w-6 h-6 text-[var(--primary)]" />
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="font-bold">{challenge.title}</h3>
                    <p className="text-sm text-[var(--muted)] mb-3">{challenge.description}</p>
                    
                    <div className="h-2 bg-[var(--border)] rounded-full overflow-hidden mb-2">
                      <motion.div
                        className={`h-full ${
                          challenge.completed ? "bg-green-500" : "bg-[var(--primary)]"
                        }`}
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[var(--muted)]">
                        {challenge.current} / {challenge.target}
                      </span>
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-yellow-500" />
                        <span className="font-medium">+{challenge.xpReward} XP</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {challenge.completed && (
                  <button
                    onClick={() => claimReward(challenge)}
                    className="btn btn-primary w-full mt-4"
                  >
                    <Gift className="w-4 h-4" />
                    Odbierz nagrodę
                  </button>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Weekly Challenge */}
      {weeklyChallenge && (
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Trophy className="w-5 h-5 text-yellow-500" />
            <h2 className="text-xl font-bold">Wyzwanie tygodnia</h2>
          </div>

          <div className="card bg-gradient-to-r from-yellow-500/10 to-amber-500/10 border-yellow-500/30">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-r from-yellow-500 to-amber-500 flex items-center justify-center">
                <Trophy className="w-8 h-8 text-white" />
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-xl font-bold">{weeklyChallenge.title}</h3>
                  <span className="px-2 py-0.5 text-xs font-bold rounded-full bg-yellow-500 text-white">
                    PREMIUM
                  </span>
                </div>
                <p className="text-[var(--muted)] mb-4">{weeklyChallenge.description}</p>
                
                <div className="h-3 bg-[var(--border)] rounded-full overflow-hidden mb-2">
                  <motion.div
                    className="h-full bg-gradient-to-r from-yellow-500 to-amber-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${(weeklyChallenge.current / weeklyChallenge.target) * 100}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[var(--muted)]">
                    {weeklyChallenge.current} / {weeklyChallenge.target}
                  </span>
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1 text-sm text-[var(--muted)]">
                      <Clock className="w-4 h-4" />
                      {weeklyChallenge.daysLeft} dni pozostało
                    </span>
                    <span className="flex items-center gap-1 font-bold text-yellow-500">
                      <Sparkles className="w-4 h-4" />
                      +{weeklyChallenge.xpReward} XP
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Achievement Streaks */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Award className="w-5 h-5 text-purple-500" />
          <h2 className="text-xl font-bold">Nagrody za streak</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { days: 3, xp: 50, icon: "🔥" },
            { days: 7, xp: 150, icon: "⭐" },
            { days: 14, xp: 300, icon: "💎" },
            { days: 30, xp: 500, icon: "👑" },
          ].map((milestone) => {
            const achieved = streak >= milestone.days;
            return (
              <motion.div
                key={milestone.days}
                whileHover={{ scale: achieved ? 1 : 1.02 }}
                className={`card text-center ${
                  achieved 
                    ? "bg-gradient-to-br from-purple-500/20 to-pink-500/20 border-purple-500" 
                    : "opacity-60"
                }`}
              >
                <div className={`text-4xl mb-2 ${achieved ? "" : "grayscale"}`}>
                  {milestone.icon}
                </div>
                <p className="font-bold">{milestone.days} dni</p>
                <p className="text-sm text-[var(--muted)]">+{milestone.xp} XP</p>
                {achieved ? (
                  <CheckCircle className="w-5 h-5 text-green-500 mx-auto mt-2" />
                ) : (
                  <Lock className="w-5 h-5 text-[var(--muted)] mx-auto mt-2" />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Quick Links */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { href: "/fiszki", label: "Ucz się fiszek", icon: Zap, color: "from-violet-500 to-purple-500" },
          { href: "/quizy", label: "Rozwiąż quiz", icon: Target, color: "from-pink-500 to-rose-500" },
          { href: "/kursy", label: "Kontynuuj kurs", icon: Star, color: "from-emerald-500 to-teal-500" },
        ].map((link) => (
          <motion.a
            key={link.href}
            href={link.href}
            whileHover={{ scale: 1.02 }}
            className={`card flex items-center gap-4 bg-gradient-to-r ${link.color} text-white`}
          >
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
              <link.icon className="w-6 h-6" />
            </div>
            <span className="font-bold flex-1">{link.label}</span>
            <ChevronRight className="w-5 h-5" />
          </motion.a>
        ))}
      </div>

      {/* Reward Animation */}
      <AnimatePresence>
        {showReward && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="fixed inset-0 flex items-center justify-center z-50 bg-black/50"
          >
            <div className="bg-white dark:bg-[var(--card)] rounded-3xl p-8 text-center">
              <motion.div
                initial={{ rotate: 0 }}
                animate={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-yellow-400 to-amber-500 flex items-center justify-center"
              >
                <Gift className="w-10 h-10 text-white" />
              </motion.div>
              <h2 className="text-2xl font-bold mb-2">Nagroda odebrana!</h2>
              <p className="text-3xl font-bold text-yellow-500">+{rewardXP} XP</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
