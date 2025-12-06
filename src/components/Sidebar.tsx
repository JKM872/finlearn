"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import {
  Home,
  BookOpen,
  Calculator,
  FileSpreadsheet,
  Trophy,
  BarChart3,
  CreditCard,
  Flame,
  GraduationCap,
  Settings,
  TrendingUp,
  Timer,
  Brain,
  Lightbulb,
  Zap,
  Star,
  ChevronRight,
  Sparkles,
  Github,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { getProductivityTip } from "@/lib/api";

function ProgressBar({ value }: { value: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (ref.current) {
      ref.current.style.setProperty("--w", `${value}%`);
    }
  }, [value]);
  return (
    <div className="h-2 bg-[var(--border)] rounded-full overflow-hidden" ref={ref}>
      <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500 progress-bar-fill" />
    </div>
  );
}

const menuItems = [
  { href: "/", icon: Home, label: "Dashboard", color: "from-indigo-500 to-purple-500", bgColor: "bg-indigo-100 dark:bg-indigo-900/30" },
  { href: "/kursy", icon: BookOpen, label: "Kursy", color: "from-emerald-500 to-teal-500", bgColor: "bg-emerald-100 dark:bg-emerald-900/30" },
  { href: "/fiszki", icon: CreditCard, label: "Fiszki", color: "from-violet-500 to-purple-500", bgColor: "bg-violet-100 dark:bg-violet-900/30" },
  { href: "/quizy", icon: GraduationCap, label: "Quizy", color: "from-pink-500 to-rose-500", bgColor: "bg-pink-100 dark:bg-pink-900/30" },
  { href: "/wyzwania", icon: Flame, label: "Wyzwania", color: "from-orange-500 to-red-500", bgColor: "bg-orange-100 dark:bg-orange-900/30", isNew: true },
  { href: "/symulator", icon: TrendingUp, label: "Symulator GPW", color: "from-green-500 to-emerald-500", bgColor: "bg-green-100 dark:bg-green-900/30", isNew: true },
  { href: "/asystent", icon: Brain, label: "AI Coach", color: "from-purple-500 to-pink-500", bgColor: "bg-purple-100 dark:bg-purple-900/30", isNew: true },
  { href: "/ranking", icon: Trophy, label: "Ranking", color: "from-yellow-500 to-amber-500", bgColor: "bg-yellow-100 dark:bg-yellow-900/30", isNew: true },
  { href: "/pomodoro", icon: Timer, label: "Pomodoro", color: "from-red-500 to-orange-500", bgColor: "bg-red-100 dark:bg-red-900/30" },
  { href: "/techniki", icon: Lightbulb, label: "Techniki", color: "from-amber-500 to-yellow-500", bgColor: "bg-amber-100 dark:bg-amber-900/30" },
  { href: "/zasoby", icon: Github, label: "Zasoby", color: "from-gray-600 to-gray-800", bgColor: "bg-gray-100 dark:bg-gray-900/30" },
  { href: "/kalkulatory", icon: Calculator, label: "Kalkulatory", color: "from-cyan-500 to-blue-500", bgColor: "bg-cyan-100 dark:bg-cyan-900/30" },
  { href: "/ksiegowosc", icon: FileSpreadsheet, label: "Księgowość", color: "from-lime-500 to-green-500", bgColor: "bg-lime-100 dark:bg-lime-900/30" },
  { href: "/kursy-walut", icon: TrendingUp, label: "Kursy Walut", color: "from-teal-500 to-cyan-500", bgColor: "bg-teal-100 dark:bg-teal-900/30" },
  { href: "/statystyki", icon: BarChart3, label: "Statystyki", color: "from-blue-500 to-indigo-500", bgColor: "bg-blue-100 dark:bg-blue-900/30" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { streak, xp, level, getDueCards } = useStore();
  const xpProgress = (xp % 100);
  const xpToNextLevel = 100 - xpProgress;
  const dueCards = getDueCards();
  
  // Initialize tip without using effect
  const [tip] = useState(() => getProductivityTip());

  return (
    <aside className="fixed left-0 top-0 h-screen w-72 bg-[var(--card)] border-r border-[var(--border)] flex flex-col z-50 shadow-xl">
      {/* Logo */}
      <div className="p-6 border-b border-[var(--border)]">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:scale-105 transition-transform">
            <GraduationCap className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-xl text-[var(--foreground)] tracking-tight flex items-center gap-1">
              FinLearn
              <Sparkles className="w-4 h-4 text-yellow-500" />
            </h1>
            <p className="text-xs text-[var(--muted)]">Twoja droga do sukcesu</p>
          </div>
        </Link>
      </div>

      {/* User Stats Card */}
      <div className="p-4 border-b border-[var(--border)]">
        <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-2xl p-4 border border-indigo-200/50 dark:border-indigo-800/50">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center shadow-md">
                <Flame className={`w-4 h-4 text-white ${streak > 0 ? 'streak-fire' : ''}`} />
              </div>
              <div>
                <span className="font-bold text-lg">{streak}</span>
                <span className="text-xs text-[var(--muted)] ml-1">dni</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center shadow-md">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <div>
                <span className="font-bold text-lg">{xp}</span>
                <span className="text-xs text-[var(--muted)] ml-1">XP</span>
              </div>
            </div>
          </div>
          
          {/* Level progress */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="font-medium flex items-center gap-1">
                <Star className="w-3 h-3 text-yellow-500" />
                Poziom {level}
              </span>
              <span className="text-[var(--muted)]">{xpToNextLevel} XP do poziomu {level + 1}</span>
            </div>
            <ProgressBar value={xpProgress} />
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 overflow-y-auto scrollbar-thin">
        <p className="text-xs font-semibold text-[var(--muted)] uppercase tracking-wider mb-3 px-2">Menu główne</p>
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group ${
                    isActive
                      ? `bg-gradient-to-r ${item.color} text-white shadow-lg`
                      : "hover:bg-[var(--card-hover)] text-[var(--muted)] hover:text-[var(--foreground)]"
                  }`}
                >
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
                    isActive 
                      ? 'bg-white/20' 
                      : `${item.bgColor} group-hover:scale-110`
                  }`}>
                    {/* icons inherit text color from parent (text-white when active, muted otherwise) */}
                    <Icon className="w-5 h-5 text-current" />
                  </div>
                  <span className="font-medium flex-1">{item.label}</span>
                  {item.isNew && (
                    <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-sm">
                      NEW
                    </span>
                  )}
                  {item.href === "/fiszki" && dueCards.length > 0 && (
                    <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-red-500 text-white">
                      {dueCards.length}
                    </span>
                  )}
                  {isActive && (
                    <ChevronRight className="w-4 h-4 text-white/70" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-[var(--border)] space-y-3">
        <Link
          href="/ustawienia"
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[var(--card-hover)] transition-all group text-[var(--muted)] hover:text-[var(--foreground)]"
        >
          <div className="w-9 h-9 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Settings className="w-5 h-5 text-gray-500 group-hover:rotate-90 transition-transform duration-300" />
          </div>
          <span className="font-medium">Ustawienia</span>
        </Link>
        
        {/* Productivity Tip */}
        <div className="p-4 rounded-xl bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20 border border-amber-200/50 dark:border-amber-800/50">
          <p className="text-xs text-amber-700 dark:text-amber-300 flex items-center gap-1 font-semibold mb-1">
            <Lightbulb className="w-3.5 h-3.5" /> 
            Wskazówka dnia
          </p>
          <p className="text-xs text-amber-600 dark:text-amber-400 leading-relaxed">{tip}</p>
        </div>
      </div>
    </aside>
  );
}
