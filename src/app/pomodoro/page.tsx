"use client";

import { useState, useEffect, useCallback } from "react";
import { useStore } from "@/lib/store";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Pause,
  RotateCcw,
  Coffee,
  Brain,
  Volume2,
  VolumeX,
  Settings,
  Zap,
  Target,
  CheckCircle,
  Timer,
  Book,
  Flame,
  SkipForward,
} from "lucide-react";

// Pomodoro settings presets
const presets = {
  classic: { work: 25, shortBreak: 5, longBreak: 15, sessions: 4, name: "Klasyczny" },
  short: { work: 15, shortBreak: 3, longBreak: 10, sessions: 4, name: "Krótki" },
  long: { work: 50, shortBreak: 10, longBreak: 30, sessions: 2, name: "Długi" },
  desktime: { work: 52, shortBreak: 17, longBreak: 17, sessions: 4, name: "52/17" },
};

type TimerMode = "work" | "shortBreak" | "longBreak";

const modeConfig = {
  work: {
    label: "Skupienie",
    icon: Brain,
    gradient: "from-indigo-500 to-purple-600",
    bgClass: "bg-indigo-500/10",
    color: "#6366f1",
  },
  shortBreak: {
    label: "Krótka przerwa",
    icon: Coffee,
    gradient: "from-emerald-500 to-green-600",
    bgClass: "bg-emerald-500/10",
    color: "#10b981",
  },
  longBreak: {
    label: "Długa przerwa",
    icon: Zap,
    gradient: "from-orange-500 to-amber-600",
    bgClass: "bg-orange-500/10",
    color: "#f59e0b",
  },
};

export default function PomodoroPage() {
  const { addXP, updateStreak } = useStore();

  const [preset, setPreset] = useState<keyof typeof presets>("classic");
  const [settings, setSettings] = useState(presets.classic);
  const [mode, setMode] = useState<TimerMode>("work");
  const [timeLeft, setTimeLeft] = useState(settings.work * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [sessionsCompleted, setSessionsCompleted] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [currentTask, setCurrentTask] = useState("");
  const [dailyStats, setDailyStats] = useState({
    pomodoros: 0,
    focusMinutes: 0,
    breaks: 0,
  });

  // Get time for current mode
  const getTimeForMode = useCallback(
    (m: TimerMode) => {
      switch (m) {
        case "work":
          return settings.work * 60;
        case "shortBreak":
          return settings.shortBreak * 60;
        case "longBreak":
          return settings.longBreak * 60;
      }
    },
    [settings]
  );

  const playSound = useCallback(() => {
    if (soundEnabled && typeof window !== "undefined") {
      // Create simple beep sound using Web Audio API
      try {
        const audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = 800;
        oscillator.type = "sine";
        gainNode.gain.value = 0.3;

        oscillator.start();
        setTimeout(() => oscillator.stop(), 200);
      } catch {
        console.log("Audio not available");
      }
    }
  }, [soundEnabled]);

  const handleTimerComplete = useCallback(() => {
    setIsRunning(false);
    playSound();

    if (mode === "work") {
      setSessionsCompleted((prev) => {
        const newSessions = prev + 1;
        // Determine next break type
        if (newSessions % settings.sessions === 0) {
          setMode("longBreak");
          setTimeLeft(settings.longBreak * 60);
        } else {
          setMode("shortBreak");
          setTimeLeft(settings.shortBreak * 60);
        }
        return newSessions;
      });
      setDailyStats((prev) => ({
        ...prev,
        pomodoros: prev.pomodoros + 1,
        focusMinutes: prev.focusMinutes + settings.work,
      }));

      // Add XP for completing a pomodoro
      addXP(15);
      updateStreak();
    } else {
      setDailyStats((prev) => ({
        ...prev,
        breaks: prev.breaks + 1,
      }));
      setMode("work");
      setTimeLeft(settings.work * 60);
    }
  }, [mode, settings, playSound, addXP, updateStreak]);

  // Timer logic
  useEffect(() => {
    if (!isRunning) return;
    
    if (timeLeft === 0) {
      // Use setTimeout to avoid sync setState
      const timeout = setTimeout(() => {
        handleTimerComplete();
      }, 0);
      return () => clearTimeout(timeout);
    }

    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, timeLeft, handleTimerComplete]);

  // Update settings when preset changes
  useEffect(() => {
    const newSettings = presets[preset];
    // Use setTimeout to avoid sync setState warning
    const timeout = setTimeout(() => {
      setSettings(newSettings);
      setTimeLeft(newSettings.work * 60);
      setMode("work");
      setIsRunning(false);
    }, 0);
    return () => clearTimeout(timeout);
  }, [preset]);

  const toggleTimer = () => setIsRunning(!isRunning);

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(getTimeForMode(mode));
  };

  const skipToNext = () => {
    setIsRunning(false);
    if (mode === "work") {
      if ((sessionsCompleted + 1) % settings.sessions === 0) {
        setMode("longBreak");
        setTimeLeft(settings.longBreak * 60);
      } else {
        setMode("shortBreak");
        setTimeLeft(settings.shortBreak * 60);
      }
    } else {
      setMode("work");
      setTimeLeft(settings.work * 60);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const progress = 1 - timeLeft / getTimeForMode(mode);
  const config = modeConfig[mode];
  const Icon = config.icon;
  const circumference = 2 * Math.PI * 120;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Timer className="w-6 h-6 text-white" />
            </div>
            Pomodoro Timer
          </h1>
          <p className="text-[var(--muted)] mt-1">
            Zwiększ produktywność z techniką Pomodoro
          </p>
        </div>
        <button
          onClick={() => setShowSettings(!showSettings)}
          className={`btn ${showSettings ? "btn-primary" : "btn-outline"}`}
          title="Ustawienia"
        >
          <Settings className="w-5 h-5" />
        </button>
      </div>

      {/* Stats Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
      >
        <div className="stat-card">
          <div className="text-3xl mb-1">🍅</div>
          <div className="stat-value">{dailyStats.pomodoros}</div>
          <p className="text-sm text-[var(--muted)]">Pomodoro dzisiaj</p>
        </div>
        <div className="stat-card">
          <div className="text-3xl mb-1">⏱️</div>
          <div className="stat-value">{dailyStats.focusMinutes}</div>
          <p className="text-sm text-[var(--muted)]">Min. skupienia</p>
        </div>
        <div className="stat-card">
          <div className="text-3xl mb-1"><Flame className="w-8 h-8 text-orange-500" /></div>
          <div className="stat-value">{sessionsCompleted}</div>
          <p className="text-sm text-[var(--muted)]">Ta seria</p>
        </div>
        <div className="stat-card">
          <div className="text-3xl mb-1">☕</div>
          <div className="stat-value">{dailyStats.breaks}</div>
          <p className="text-sm text-[var(--muted)]">Przerwy</p>
        </div>
      </motion.div>

      {/* Settings Panel */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="glass-card mb-8 overflow-hidden"
          >
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Settings className="w-5 h-5" />
              Wybierz preset
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {(Object.keys(presets) as Array<keyof typeof presets>).map((p) => (
                <button
                  key={p}
                  onClick={() => setPreset(p)}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    preset === p
                      ? "border-[var(--primary)] bg-[var(--primary)]/10 glow-primary"
                      : "border-[var(--border)] hover:border-[var(--primary)]/50"
                  }`}
                >
                  <div className="font-bold">{presets[p].name}</div>
                  <div className="text-sm text-[var(--muted)]">
                    {presets[p].work}/{presets[p].shortBreak}/{presets[p].longBreak} min
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Task Input */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card mb-8"
      >
        <div className="flex items-center gap-3">
          <Target className="w-5 h-5 text-[var(--primary)]" />
          <input
            type="text"
            value={currentTask}
            onChange={(e) => setCurrentTask(e.target.value)}
            placeholder="Nad czym pracujesz? (np. Rozdział 5 - Bilans)"
            className="flex-1 bg-transparent outline-none text-lg placeholder:text-[var(--muted)]"
          />
        </div>
      </motion.div>

      {/* Main Timer */}
      <motion.div
        key={mode}
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className={`glass-card mb-8 ${config.bgClass}`}
      >
        {/* Mode Tabs */}
        <div className="flex justify-center gap-2 mb-8">
          {(Object.keys(modeConfig) as TimerMode[]).map((m) => {
            const ModeIcon = modeConfig[m].icon;
            const isActive = mode === m;
            return (
              <button
                key={m}
                onClick={() => {
                  setMode(m);
                  setTimeLeft(getTimeForMode(m));
                  setIsRunning(false);
                }}
                className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-all ${
                  isActive
                    ? `bg-gradient-to-r ${modeConfig[m].gradient} text-white shadow-lg`
                    : "bg-white/50 dark:bg-white/10 hover:bg-white/70 dark:hover:bg-white/20"
                }`}
              >
                <ModeIcon className="w-4 h-4" />
                <span className="hidden sm:inline text-sm font-medium">
                  {modeConfig[m].label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Circular Timer */}
        <div className="relative w-64 h-64 mx-auto mb-8">
          {/* SVG Circle */}
          <svg className="w-full h-full" viewBox="0 0 256 256">
            <defs>
              <linearGradient id="timerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={config.color} />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            
            {/* Background circle */}
            <circle
              cx="128"
              cy="128"
              r="120"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              className="text-gray-200 dark:text-gray-700"
            />
            
            {/* Progress circle */}
            <motion.circle
              cx="128"
              cy="128"
              r="120"
              fill="none"
              stroke="url(#timerGradient)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              style={{ 
                transform: "rotate(-90deg)",
                transformOrigin: "center",
                filter: "url(#glow)"
              }}
            />
          </svg>

          {/* Timer Display */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="flex items-center gap-2 mb-2">
              <Icon className="w-5 h-5" style={{ color: config.color }} />
              <span className="text-sm font-medium text-[var(--muted)]">
                {config.label}
              </span>
            </div>
            <motion.div
              key={timeLeft}
              initial={{ scale: 1.05 }}
              animate={{ scale: 1 }}
              className="text-5xl font-bold font-mono tracking-tight"
            >
              {formatTime(timeLeft)}
            </motion.div>
            {currentTask && (
              <p className="text-sm text-[var(--muted)] mt-2 truncate max-w-[180px] text-center">
                {currentTask}
              </p>
            )}
          </div>
        </div>

        {/* Controls */}
        <div className="flex justify-center items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={resetTimer}
            className="w-14 h-14 rounded-full bg-white/20 dark:bg-white/10 hover:bg-white/30 flex items-center justify-center transition-all"
          >
            <RotateCcw className="w-5 h-5" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleTimer}
            className={`w-20 h-20 rounded-full bg-gradient-to-r ${config.gradient} text-white flex items-center justify-center shadow-xl`}
            style={{ boxShadow: `0 8px 32px ${config.color}40` }}
          >
            {isRunning ? (
              <Pause className="w-8 h-8" />
            ) : (
              <Play className="w-8 h-8 ml-1" />
            )}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={skipToNext}
            className="w-14 h-14 rounded-full bg-white/20 dark:bg-white/10 hover:bg-white/30 flex items-center justify-center transition-all"
          >
            <SkipForward className="w-5 h-5" />
          </motion.button>
        </div>

        {/* Sound Toggle */}
        <div className="flex justify-center mt-6">
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4" />
            ) : (
              <VolumeX className="w-4 h-4" />
            )}
            {soundEnabled ? "Dźwięk włączony" : "Dźwięk wyłączony"}
          </button>
        </div>

        {/* Sessions Progress */}
        <div className="flex justify-center gap-3 mt-6">
          {Array.from({ length: settings.sessions }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className={`w-4 h-4 rounded-full transition-all ${
                i < sessionsCompleted % settings.sessions
                  ? `bg-gradient-to-r ${config.gradient}`
                  : "bg-gray-200 dark:bg-gray-700"
              }`}
            />
          ))}
        </div>
      </motion.div>

      {/* Tips Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card"
        >
          <h3 className="font-bold flex items-center gap-2 mb-4">
            <Flame className="w-5 h-5 text-orange-500" />
            Zasady Pomodoro
          </h3>
          <ul className="space-y-3">
            {[
              "Pracuj bez przerwy przez 25 minut",
              "Krótka przerwa 5 minut po każdej sesji",
              "Długa przerwa 15-30 min co 4 sesje",
              "Nie przerywaj rozpoczętego pomodoro",
            ].map((tip, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--muted)]">{tip}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card"
        >
          <h3 className="font-bold flex items-center gap-2 mb-4">
            <Book className="w-5 h-5 text-blue-500" />
            Porady do nauki
          </h3>
          <ul className="space-y-3">
            {[
              "Usuń wszystkie rozpraszacze (telefon, social media)",
              "Przygotuj materiały przed startem",
              "Notuj przerywające myśli na później",
              "Używaj przerw na ruch i nawodnienie",
            ].map((tip, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--muted)]">{tip}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  );
}
