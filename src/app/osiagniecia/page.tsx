"use client";

import { useStore } from "@/lib/store";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Lock, CheckCircle, Star, Sparkles, Gift, Lightbulb } from "lucide-react";
import Confetti from "@/components/Confetti";
import { DynamicIcon, getAchievementStyle } from "@/lib/icons";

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

export default function OsiagnieciaPage() {
  const { achievements, xp, streak, flashcards, quizHistory, journalEntries, courses } = useStore();
  const [showConfetti, setShowConfetti] = useState(false);
  const [selectedAchievement, setSelectedAchievement] = useState<typeof achievements[0] | null>(null);
  const [newUnlock, setNewUnlock] = useState<string | null>(null);

  const unlockedCount = achievements.filter((a) => a.unlockedAt).length;
  const totalCount = achievements.length;

  // Check for newly unlocked achievements
  useEffect(() => {
    const recentlyUnlocked = achievements.find(
      (a) => a.unlockedAt && new Date(a.unlockedAt).getTime() > Date.now() - 5000
    );
    if (recentlyUnlocked && recentlyUnlocked.id !== newUnlock) {
      // Use setTimeout to avoid synchronous setState in effect
      const timer = setTimeout(() => {
        setNewUnlock(recentlyUnlocked.id);
        setShowConfetti(true);
      }, 0);
      const hideTimer = setTimeout(() => setShowConfetti(false), 3000);
      return () => {
        clearTimeout(timer);
        clearTimeout(hideTimer);
      };
    }
  }, [achievements, newUnlock]);

  // Calculate actual progress for each achievement
  const getProgress = (achievement: typeof achievements[0]) => {
    switch (achievement.id) {
      case "1": // First lesson
        return courses.reduce((acc, c) => acc + c.lessons.filter((l) => l.completed).length, 0);
      case "2": // 100 XP
      case "8": // 1000 XP
        return xp;
      case "3": // 7-day streak
      case "9": // 30-day streak
        return streak;
      case "4": // 50 flashcards reviewed
        return flashcards.reduce((acc, c) => acc + c.reps, 0);
      case "5": // Perfect quizzes
        return quizHistory.filter((q) => q.score === q.total).length;
      case "6": // Journal entries
        return journalEntries.length;
      case "7": // Calculator calculations (tracking not implemented, use 0)
        return 0;
      case "10": // Complete banking course
        return courses.find((c) => c.category === "banking")?.progress || 0;
      default:
        return achievement.progress;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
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
    <>
      <Confetti active={showConfetti} particleCount={80} />
      
      <motion.div 
        className="max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div 
          variants={itemVariants}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[var(--primary)] flex items-center justify-center">
                <Trophy className="w-6 h-6 text-white" />
              </div>
              Osiągnięcia
            </h1>
            <p className="text-[var(--muted)] mt-2">
              Zdobywaj odznaki za swoją aktywność w nauce
            </p>
          </div>
          <div className="text-right glass-card p-4">
            <div className="text-3xl font-bold bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">
              {unlockedCount}/{totalCount}
            </div>
            <p className="text-sm text-[var(--muted)]">odblokowanych</p>
          </div>
        </motion.div>

        {/* Progress Overview */}
        <motion.div
          variants={itemVariants}
          className="card bg-[var(--primary)] text-white mb-8 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                Twój postęp
              </h2>
              <div className="flex items-center gap-2">
                <Gift className="w-6 h-6" />
                <span className="text-lg font-bold">
                  {Math.round((unlockedCount / totalCount) * 100)}%
                </span>
              </div>
            </div>
            <div className="h-3 bg-white/20 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-white rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${(unlockedCount / totalCount) * 100}%` }}
                transition={{ duration: 1, delay: 0.5 }}
              />
            </div>
            <p className="text-white/80 mt-3 text-sm flex items-center justify-center gap-2">
              {unlockedCount === totalCount 
                ? <><Sparkles className="w-4 h-4" /> Gratulacje! Zdobyłeś wszystkie osiągnięcia!</> 
                : `Jeszcze ${totalCount - unlockedCount} osiągnięć do zdobycia`}
            </p>
          </div>
        </motion.div>

        {/* Achievements Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
          variants={containerVariants}
        >
          {achievements.map((achievement, index) => {
            const isUnlocked = !!achievement.unlockedAt;
            const currentProgress = getProgress(achievement);
            const progressPercent = Math.min(100, (currentProgress / achievement.requirement) * 100);
            const isNew = achievement.id === newUnlock;

            return (
              <motion.div
                key={achievement.id}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedAchievement(achievement)}
                className={`glass-card relative overflow-hidden cursor-pointer ${
                  isUnlocked
                    ? "border-2 border-yellow-400 dark:border-yellow-600"
                    : ""
                } ${isNew ? "animate-celebrate" : ""}`}
              >
                {/* Unlocked Badge */}
                {isUnlocked && (
                  <div className="absolute top-0 right-0">
                    <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 text-xs font-bold rounded-bl-xl shadow-lg">
                      ✨ ODBLOKOWANE
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ rotate: isUnlocked ? [0, -10, 10, -10, 0] : 0 }}
                    transition={{ duration: 0.5 }}
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg ${
                      isUnlocked
                        ? `bg-gradient-to-br ${getAchievementStyle(achievement.icon).gradient} ${getAchievementStyle(achievement.icon).shadow}`
                        : "bg-gray-100 dark:bg-gray-800"
                    }`}
                  >
                    {isUnlocked ? (
                      <DynamicIcon name={achievement.icon} className="w-8 h-8 text-white" />
                    ) : (
                      <Lock className="w-8 h-8 text-gray-400" />
                    )}
                  </motion.div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className={`font-bold text-lg truncate ${!isUnlocked && "text-[var(--muted)]"}`}>
                      {achievement.title}
                    </h3>
                    <p className="text-sm text-[var(--muted)] mb-3 line-clamp-2">
                      {achievement.description}
                    </p>

                    {/* Progress Bar */}
                    {!isUnlocked && (
                      <div>
                        <div className="h-2 bg-[var(--border)] rounded-full overflow-hidden mb-1">
                          <motion.div
                            className="h-full bg-[var(--primary)] rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${progressPercent}%` }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                          />
                        </div>
                        <p className="text-xs text-[var(--muted)]">
                          {currentProgress} / {achievement.requirement}
                        </p>
                      </div>
                    )}

                    {/* Unlock Date */}
                    {isUnlocked && (
                      <motion.div 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-2 text-green-500"
                      >
                        <CheckCircle className="w-4 h-4" />
                        <span className="text-sm">
                          {new Date(achievement.unlockedAt!).toLocaleDateString("pl-PL")}
                        </span>
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          variants={itemVariants}
          className="mt-8"
        >
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Star className="w-5 h-5 text-yellow-500" />
            Twoje statystyki
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { value: xp, label: "Punkty XP", color: "from-indigo-500 to-purple-500" },
              { value: streak, label: "Dni streak", color: "from-orange-500 to-red-500" },
              { value: flashcards.reduce((acc, c) => acc + c.reps, 0), label: "Powtórzonych fiszek", color: "from-green-500 to-emerald-500" },
              { value: quizHistory.length, label: "Ukończonych quizów", color: "from-blue-500 to-cyan-500" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                className="glass-card text-center"
              >
                <motion.div 
                  className={`text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.1, type: "spring" }}
                >
                  {stat.value}
                </motion.div>
                <p className="text-sm text-[var(--muted)] mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tip Section */}
        <motion.div
          variants={itemVariants}
          className="mt-8 glass-card bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-blue-200 dark:border-blue-800"
        >
          <h3 className="font-bold text-blue-700 dark:text-blue-300 mb-2 flex items-center gap-2">
            <Lightbulb className="w-5 h-5" /> Wskazówka
          </h3>
          <p className="text-blue-600 dark:text-blue-400">
            {unlockedCount === 0
              ? "Rozpocznij naukę, aby zdobyć swoje pierwsze osiągnięcie! Ukończ lekcję lub przejrzyj fiszki."
              : unlockedCount < 5
              ? "Świetnie ci idzie! Utrzymuj codzienny streak, aby zdobyć kolejne odznaki."
              : "Jesteś na dobrej drodze! Spróbuj zaliczyć quiz na 100%, aby zdobyć odznakę 'Quiz master'."}
          </p>
        </motion.div>
      </motion.div>

      {/* Achievement Detail Modal */}
      <AnimatePresence>
        {selectedAchievement && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedAchievement(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass-card max-w-md w-full text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className={`w-24 h-24 rounded-3xl mx-auto mb-4 flex items-center justify-center ${
                selectedAchievement.unlockedAt
                  ? `bg-gradient-to-br ${getAchievementStyle(selectedAchievement.icon).gradient} shadow-lg ${getAchievementStyle(selectedAchievement.icon).shadow}`
                  : "bg-gray-100 dark:bg-gray-800"
              }`}>
                {selectedAchievement.unlockedAt 
                  ? <DynamicIcon name={selectedAchievement.icon} className="w-12 h-12 text-white" />
                  : <Lock className="w-12 h-12 text-gray-400" />
                }
              </div>
              <h3 className="text-2xl font-bold mb-2">{selectedAchievement.title}</h3>
              <p className="text-[var(--muted)] mb-4">{selectedAchievement.description}</p>
              {selectedAchievement.unlockedAt ? (
                <div className="flex items-center justify-center gap-2 text-green-500">
                  <CheckCircle className="w-5 h-5" />
                  <span>Odblokowano {new Date(selectedAchievement.unlockedAt).toLocaleDateString("pl-PL")}</span>
                </div>
              ) : (
                <div>
                  <ProgressBar value={Math.min(100, (getProgress(selectedAchievement) / selectedAchievement.requirement) * 100)} />
                  <p className="text-sm text-[var(--muted)] mt-2">
                    Postęp: {getProgress(selectedAchievement)} / {selectedAchievement.requirement}
                  </p>
                </div>
              )}
              <button
                onClick={() => setSelectedAchievement(null)}
                className="mt-6 btn btn-primary w-full"
              >
                Zamknij
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
