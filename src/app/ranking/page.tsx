"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Trophy,
  Medal,
  Crown,
  Flame,
  Star,
  TrendingUp,
  Users,
  User,
  ArrowUp,
  ArrowDown,
  Minus,
  RefreshCw,
  LogIn,
} from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { getLeaderboard, getUserRank, type LeaderboardEntry } from "@/lib/supabase";
import { useStore } from "@/lib/store";

// Symulowany ranking dla trybu offline
const mockLeaderboard: LeaderboardEntry[] = [
  { user_id: "1", username: "finansista_pro", avatar_url: null, xp: 15420, level: 12, streak: 45, rank: 1 },
  { user_id: "2", username: "bank_master", avatar_url: null, xp: 12890, level: 11, streak: 32, rank: 2 },
  { user_id: "3", username: "crypto_queen", avatar_url: null, xp: 11250, level: 10, streak: 28, rank: 3 },
  { user_id: "4", username: "excel_wizard", avatar_url: null, xp: 9870, level: 9, streak: 21, rank: 4 },
  { user_id: "5", username: "tax_expert", avatar_url: null, xp: 8540, level: 9, streak: 19, rank: 5 },
  { user_id: "6", username: "investment_guru", avatar_url: null, xp: 7320, level: 8, streak: 15, rank: 6 },
  { user_id: "7", username: "budget_hero", avatar_url: null, xp: 6180, level: 7, streak: 12, rank: 7 },
  { user_id: "8", username: "stock_trader", avatar_url: null, xp: 5440, level: 7, streak: 10, rank: 8 },
  { user_id: "9", username: "finance_nerd", avatar_url: null, xp: 4890, level: 6, streak: 8, rank: 9 },
  { user_id: "10", username: "money_saver", avatar_url: null, xp: 4120, level: 6, streak: 5, rank: 10 },
];

// Kolory dla top 3
const rankColors = {
  1: "from-yellow-400 to-amber-500",
  2: "from-gray-300 to-gray-400",
  3: "from-orange-400 to-orange-500",
};

const rankIcons = {
  1: Crown,
  2: Medal,
  3: Medal,
};

export default function RankingPage() {
  const { user, profile, isConfigured } = useAuth();
  const store = useStore();
  
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [userRank, setUserRank] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"global" | "weekly" | "friends">("global");

  // Pobierz ranking
  useEffect(() => {
    const fetchLeaderboard = async () => {
      setIsLoading(true);
      
      if (isConfigured) {
        try {
          const data = await getLeaderboard(100);
          if (data.length > 0) {
            setLeaderboard(data);
          } else {
            setLeaderboard(mockLeaderboard);
          }
          
          if (user) {
            const rank = await getUserRank(user.id);
            setUserRank(rank);
          }
        } catch (error) {
          console.error("Error fetching leaderboard:", error);
          setLeaderboard(mockLeaderboard);
        }
      } else {
        // Tryb offline - użyj mocka i dodaj użytkownika lokalnego
        const localUser: LeaderboardEntry = {
          user_id: "local",
          username: "Ty",
          avatar_url: null,
          xp: store.xp,
          level: store.level,
          streak: store.streak,
          rank: undefined,
        };
        
        // Znajdź pozycję użytkownika
        const allUsers = [...mockLeaderboard, localUser].sort((a, b) => b.xp - a.xp);
        const ranked = allUsers.map((u, i) => ({ ...u, rank: i + 1 }));
        setLeaderboard(ranked.slice(0, 10));
        
        const localRank = ranked.find(u => u.user_id === "local")?.rank;
        setUserRank(localRank || null);
      }
      
      setIsLoading(false);
    };

    fetchLeaderboard();
  }, [isConfigured, user, store.xp, store.level, store.streak]);

  // Aktualne XP i poziom użytkownika
  const currentXP = profile?.xp || store.xp;
  const currentLevel = profile?.level || store.level;
  const currentStreak = profile?.streak || store.streak;

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <Trophy className="w-8 h-8 text-yellow-500" />
          Ranking
        </h1>
        <p className="text-[var(--muted)] mt-1">
          Rywalizuj z innymi i wspinaj się na szczyt!
        </p>
      </div>

      {/* User Stats Card */}
      <div className="card mb-6 bg-gradient-to-br from-[var(--primary)]/10 to-[var(--secondary)]/10 border-[var(--primary)]/20">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] flex items-center justify-center text-white text-2xl font-bold">
              {user ? (profile?.username?.[0]?.toUpperCase() || "U") : "👤"}
            </div>
            <div>
              <h2 className="text-xl font-bold">
                {user ? (profile?.username || "Użytkownik") : "Gość"}
              </h2>
              <p className="text-[var(--muted)]">
                {userRank ? `Pozycja #${userRank}` : "Nieznana pozycja"}
              </p>
            </div>
          </div>
          
          <div className="flex gap-6">
            <div className="text-center">
              <div className="flex items-center gap-1 text-2xl font-bold text-[var(--primary)]">
                <Star className="w-6 h-6" />
                {currentXP.toLocaleString()}
              </div>
              <p className="text-sm text-[var(--muted)]">XP</p>
            </div>
            <div className="text-center">
              <div className="flex items-center gap-1 text-2xl font-bold text-purple-500">
                <TrendingUp className="w-6 h-6" />
                {currentLevel}
              </div>
              <p className="text-sm text-[var(--muted)]">Poziom</p>
            </div>
            <div className="text-center">
              <div className="flex items-center gap-1 text-2xl font-bold text-orange-500">
                <Flame className="w-6 h-6" />
                {currentStreak}
              </div>
              <p className="text-sm text-[var(--muted)]">Pasek</p>
            </div>
          </div>
        </div>

        {!user && (
          <div className="mt-4 pt-4 border-t border-[var(--border)]">
            <Link href="/logowanie" className="btn btn-primary flex items-center gap-2 w-fit">
              <LogIn className="w-4 h-4" />
              Zaloguj się, aby śledzić swój postęp
            </Link>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        {[
          { id: "global", label: "Globalny", icon: Trophy },
          { id: "weekly", label: "Tygodniowy", icon: Star },
          { id: "friends", label: "Znajomi", icon: Users },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all ${
              activeTab === tab.id
                ? "bg-[var(--primary)] text-white"
                : "bg-[var(--card)] hover:bg-[var(--card-hover)]"
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Top 3 Podium */}
      {!isLoading && leaderboard.length >= 3 && (
        <div className="grid grid-cols-3 gap-4 mb-8">
          {/* 2nd Place */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="card text-center pt-8"
          >
            <div className={`w-16 h-16 mx-auto mb-3 rounded-full bg-gradient-to-br ${rankColors[2]} flex items-center justify-center`}>
              <Medal className="w-8 h-8 text-white" />
            </div>
            <div className="text-2xl font-bold">#2</div>
            <div className="font-medium truncate px-2">{leaderboard[1]?.username}</div>
            <div className="text-sm text-[var(--muted)]">{leaderboard[1]?.xp.toLocaleString()} XP</div>
            <div className="flex items-center justify-center gap-1 text-sm text-orange-500 mt-1">
              <Flame className="w-4 h-4" />
              {leaderboard[1]?.streak}
            </div>
          </motion.div>

          {/* 1st Place */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card text-center pt-4 -mt-4 border-2 border-yellow-400/50 bg-gradient-to-b from-yellow-50 to-transparent dark:from-yellow-900/20"
          >
            <div className={`w-20 h-20 mx-auto mb-3 rounded-full bg-gradient-to-br ${rankColors[1]} flex items-center justify-center shadow-lg`}>
              <Crown className="w-10 h-10 text-white" />
            </div>
            <div className="text-3xl font-bold text-yellow-500">#1</div>
            <div className="font-bold text-lg truncate px-2">{leaderboard[0]?.username}</div>
            <div className="text-[var(--muted)]">{leaderboard[0]?.xp.toLocaleString()} XP</div>
            <div className="flex items-center justify-center gap-1 text-orange-500 mt-1">
              <Flame className="w-5 h-5" />
              {leaderboard[0]?.streak} dni
            </div>
          </motion.div>

          {/* 3rd Place */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="card text-center pt-8"
          >
            <div className={`w-16 h-16 mx-auto mb-3 rounded-full bg-gradient-to-br ${rankColors[3]} flex items-center justify-center`}>
              <Medal className="w-8 h-8 text-white" />
            </div>
            <div className="text-2xl font-bold">#3</div>
            <div className="font-medium truncate px-2">{leaderboard[2]?.username}</div>
            <div className="text-sm text-[var(--muted)]">{leaderboard[2]?.xp.toLocaleString()} XP</div>
            <div className="flex items-center justify-center gap-1 text-sm text-orange-500 mt-1">
              <Flame className="w-4 h-4" />
              {leaderboard[2]?.streak}
            </div>
          </motion.div>
        </div>
      )}

      {/* Full Leaderboard */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Pełny ranking</h2>
          <button
            onClick={() => window.location.reload()}
            className="btn btn-outline btn-sm flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Odśwież
          </button>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <RefreshCw className="w-12 h-12 mx-auto text-[var(--primary)] animate-spin mb-4" />
            <p className="text-[var(--muted)]">Ładowanie rankingu...</p>
          </div>
        ) : (
          <div className="space-y-2">
            {leaderboard.map((entry, index) => {
              const isCurrentUser = user?.id === entry.user_id || entry.user_id === "local";
              const RankIcon = index < 3 ? rankIcons[index + 1 as keyof typeof rankIcons] : null;

              return (
                <motion.div
                  key={entry.user_id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`flex items-center gap-4 p-4 rounded-xl ${
                    isCurrentUser
                      ? "bg-[var(--primary)]/10 border border-[var(--primary)]/30"
                      : "bg-[var(--card-hover)]"
                  }`}
                >
                  {/* Rank */}
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                    index < 3
                      ? `bg-gradient-to-br ${rankColors[(index + 1) as keyof typeof rankColors]} text-white`
                      : "bg-[var(--card)] text-[var(--muted)]"
                  }`}>
                    {RankIcon ? <RankIcon className="w-5 h-5" /> : entry.rank}
                  </div>

                  {/* Avatar & Name */}
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] flex items-center justify-center text-white font-bold">
                      {entry.username[0]?.toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <div className="font-medium truncate flex items-center gap-2">
                        {entry.username}
                        {isCurrentUser && (
                          <span className="text-xs bg-[var(--primary)] text-white px-2 py-0.5 rounded-full">
                            Ty
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-[var(--muted)]">Poziom {entry.level}</div>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1 text-orange-500">
                      <Flame className="w-4 h-4" />
                      <span className="font-medium">{entry.streak}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">{entry.xp.toLocaleString()}</div>
                      <div className="text-xs text-[var(--muted)]">XP</div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Info Box */}
      <div className="card mt-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border-purple-200 dark:border-purple-800">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-500 flex items-center justify-center flex-shrink-0">
            <Trophy className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-purple-700 dark:text-purple-300 mb-1">Jak zdobywać XP?</h3>
            <ul className="text-sm text-purple-600 dark:text-purple-400 space-y-1">
              <li>• Ukończ lekcje w kursach (+20 XP)</li>
              <li>• Rozwiązuj quizy (+10-50 XP)</li>
              <li>• Przeglądaj fiszki (+5 XP)</li>
              <li>• Wykonuj dzienne wyzwania (+25-100 XP)</li>
              <li>• Utrzymuj pasek dni (+10 XP dziennie)</li>
              <li>• Handluj na symulatorze GPW (+10 XP)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
