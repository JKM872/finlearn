"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Settings,
  Moon,
  Sun,
  Bell,
  Clock,
  Target,
  Trash2,
  Download,
  Upload,
  Palette,
  Volume2,
  Lightbulb,
  BookOpen,
} from "lucide-react";
import { useStore } from "@/lib/store";

export default function UstawieniaPage() {
  const { xp, streak, flashcards, courses, quizHistory, journalEntries } = useStore();
  
  const [theme, setTheme] = useState<"light" | "dark" | "system">(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem("theme") as "light" | "dark" | "system" | null;
      return savedTheme || "system";
    }
    return "system";
  });
  const [dailyGoal, setDailyGoal] = useState(20);
  const [notifications, setNotifications] = useState(true);
  const [reminderTime, setReminderTime] = useState("19:00");
  const [soundEffects, setSoundEffects] = useState(true);
  const [showConfirmReset, setShowConfirmReset] = useState(false);

  // Apply theme
  useEffect(() => {
    const root = document.documentElement;
    
    if (theme === "system") {
      const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      root.classList.toggle("dark", systemDark);
    } else {
      root.classList.toggle("dark", theme === "dark");
    }
    
    localStorage.setItem("theme", theme);
  }, [theme]);

  const handleExportData = () => {
    const data = {
      xp,
      streak,
      flashcards,
      courses,
      quizHistory,
      journalEntries,
      exportedAt: new Date().toISOString(),
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `finlearn-backup-${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleResetProgress = () => {
    localStorage.removeItem("finlearn-storage");
    window.location.reload();
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <Settings className="w-8 h-8 text-[var(--primary)]" />
            Ustawienia
          </h1>
          <p className="text-[var(--muted)]">
            Dostosuj aplikację do swoich potrzeb
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Appearance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card"
        >
          <div className="flex items-center gap-3 mb-6">
            <Palette className="w-6 h-6 text-[var(--primary)]" />
            <h2 className="text-xl font-bold">Wygląd</h2>
          </div>

          <div className="space-y-6">
            {/* Theme */}
            <div>
              <label className="block text-sm font-medium mb-3">Motyw</label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  onClick={() => setTheme("light")}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    theme === "light"
                      ? "border-[var(--primary)] bg-[var(--primary)]/10"
                      : "border-[var(--border)] hover:border-[var(--primary)]/50"
                  }`}
                >
                  <Sun className="w-6 h-6 mx-auto mb-2 text-yellow-500" />
                  <span className="text-sm">Jasny</span>
                </button>
                <button
                  onClick={() => setTheme("dark")}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    theme === "dark"
                      ? "border-[var(--primary)] bg-[var(--primary)]/10"
                      : "border-[var(--border)] hover:border-[var(--primary)]/50"
                  }`}
                >
                  <Moon className="w-6 h-6 mx-auto mb-2 text-blue-500" />
                  <span className="text-sm">Ciemny</span>
                </button>
                <button
                  onClick={() => setTheme("system")}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    theme === "system"
                      ? "border-[var(--primary)] bg-[var(--primary)]/10"
                      : "border-[var(--border)] hover:border-[var(--primary)]/50"
                  }`}
                >
                  <div className="w-6 h-6 mx-auto mb-2 flex">
                    <Sun className="w-3 h-6 text-yellow-500" />
                    <Moon className="w-3 h-6 text-blue-500" />
                  </div>
                  <span className="text-sm">Systemowy</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Learning Goals */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card"
        >
          <div className="flex items-center gap-3 mb-6">
            <Target className="w-6 h-6 text-[var(--primary)]" />
            <h2 className="text-xl font-bold">Cele nauki</h2>
          </div>

          <div className="space-y-6">
            {/* Daily Goal */}
            <div>
              <label className="block text-sm font-medium mb-3">
                Dzienny cel XP: {dailyGoal}
              </label>
              <input
                type="range"
                min="10"
                max="100"
                step="10"
                value={dailyGoal}
                onChange={(e) => setDailyGoal(Number(e.target.value))}
                aria-label="Dzienny cel XP"
                className="w-full h-2 bg-[var(--border)] rounded-lg appearance-none cursor-pointer accent-[var(--primary)]"
              />
              <div className="flex justify-between text-sm text-[var(--muted)] mt-1">
                <span>10 XP</span>
                <span>100 XP</span>
              </div>
            </div>

            <p className="text-sm text-[var(--muted)] flex items-center gap-2">
              <Lightbulb className="w-4 h-4" /> Ustaw realistyczny cel, który możesz osiągać codziennie. 
              20 XP = około 5 fiszek lub 1 lekcja.
            </p>
          </div>
        </motion.div>

        {/* Notifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card"
        >
          <div className="flex items-center gap-3 mb-6">
            <Bell className="w-6 h-6 text-[var(--primary)]" />
            <h2 className="text-xl font-bold">Powiadomienia</h2>
          </div>

          <div className="space-y-6">
            {/* Enable Notifications */}
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Przypomnienia o nauce</p>
                <p className="text-sm text-[var(--muted)]">
                  Otrzymuj codzienne przypomnienia
                </p>
              </div>
              <button
                onClick={() => setNotifications(!notifications)}
                title={notifications ? "Wyłącz powiadomienia" : "Włącz powiadomienia"}
                className={`w-14 h-8 rounded-full transition-colors ${
                  notifications ? "bg-[var(--primary)]" : "bg-[var(--border)]"
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-full bg-white shadow-md transform transition-transform ${
                    notifications ? "translate-x-7" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            {/* Reminder Time */}
            {notifications && (
              <div>
                <label className="block text-sm font-medium mb-2">
                  Godzina przypomnienia
                </label>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[var(--muted)]" />
                  <input
                    type="time"
                    value={reminderTime}
                    onChange={(e) => setReminderTime(e.target.value)}
                    aria-label="Godzina przypomnienia"
                    className="p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)]"
                  />
                </div>
              </div>
            )}

            {/* Sound Effects */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Volume2 className="w-5 h-5 text-[var(--muted)]" />
                <div>
                  <p className="font-medium">Efekty dźwiękowe</p>
                  <p className="text-sm text-[var(--muted)]">
                    Dźwięki przy zdobywaniu XP
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSoundEffects(!soundEffects)}
                title={soundEffects ? "Wyłącz dźwięki" : "Włącz dźwięki"}
                className={`w-14 h-8 rounded-full transition-colors ${
                  soundEffects ? "bg-[var(--primary)]" : "bg-[var(--border)]"
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-full bg-white shadow-md transform transition-transform ${
                    soundEffects ? "translate-x-7" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Data Management */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card"
        >
          <div className="flex items-center gap-3 mb-6">
            <Download className="w-6 h-6 text-[var(--primary)]" />
            <h2 className="text-xl font-bold">Dane</h2>
          </div>

          <div className="space-y-4">
            {/* Export */}
            <button
              onClick={handleExportData}
              className="w-full p-4 rounded-xl border border-[var(--border)] flex items-center gap-3 hover:bg-[var(--card-hover)] transition-colors"
            >
              <Download className="w-5 h-5 text-green-500" />
              <div className="text-left">
                <p className="font-medium">Eksportuj dane</p>
                <p className="text-sm text-[var(--muted)]">
                  Pobierz kopię zapasową postępów
                </p>
              </div>
            </button>

            {/* Import */}
            <label className="w-full p-4 rounded-xl border border-[var(--border)] flex items-center gap-3 hover:bg-[var(--card-hover)] transition-colors cursor-pointer">
              <Upload className="w-5 h-5 text-blue-500" />
              <div className="text-left">
                <p className="font-medium">Importuj dane</p>
                <p className="text-sm text-[var(--muted)]">
                  Przywróć z kopii zapasowej
                </p>
              </div>
              <input type="file" accept=".json" className="hidden" />
            </label>

            {/* Reset */}
            <button
              onClick={() => setShowConfirmReset(true)}
              className="w-full p-4 rounded-xl border border-red-300 dark:border-red-800 text-red-600 flex items-center gap-3 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
            >
              <Trash2 className="w-5 h-5" />
              <div className="text-left">
                <p className="font-medium">Resetuj postępy</p>
                <p className="text-sm opacity-75">
                  Usuń wszystkie dane i zacznij od nowa
                </p>
              </div>
            </button>
          </div>
        </motion.div>

        {/* App Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card text-center"
        >
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-xl font-bold">FinLearn</h2>
          <p className="text-[var(--muted)]">Wersja 1.0.0</p>
          <p className="text-sm text-[var(--muted)] mt-4">
            Aplikacja do nauki bankowości, finansów i rachunkowości
            <br />
            z wykorzystaniem algorytmu FSRS dla optymalnego zapamiętywania.
          </p>
          <div className="flex justify-center gap-4 mt-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-[var(--primary)]">{flashcards.length}</div>
              <p className="text-xs text-[var(--muted)]">Fiszek</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-[var(--primary)]">{courses.length}</div>
              <p className="text-xs text-[var(--muted)]">Kursów</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-[var(--primary)]">{quizHistory.length}</div>
              <p className="text-xs text-[var(--muted)]">Quizów</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Confirm Reset Modal */}
      {showConfirmReset && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[var(--card)] rounded-2xl p-6 max-w-md mx-4"
          >
            <h2 className="text-xl font-bold mb-4 text-red-600">
              Czy na pewno chcesz zresetować postępy?
            </h2>
            <p className="text-[var(--muted)] mb-6">
              Ta akcja usunie wszystkie Twoje dane: fiszki, postępy w kursach,
              historię quizów, wpisy księgowe i osiągnięcia. Tej operacji nie
              można cofnąć.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirmReset(false)}
                className="btn btn-outline flex-1"
              >
                Anuluj
              </button>
              <button
                onClick={handleResetProgress}
                className="btn bg-red-500 hover:bg-red-600 text-white flex-1"
              >
                Resetuj wszystko
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
