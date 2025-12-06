import {
  Target,
  Star,
  Flame,
  Layers,
  Trophy,
  BookOpen,
  Calculator,
  Gem,
  Medal,
  Landmark,
  BarChart3,
  Wallet,
  Cpu,
  TrendingUp,
  CreditCard,
  PiggyBank,
  Banknote,
  LineChart,
  PieChart,
  Briefcase,
  GraduationCap,
  Brain,
  Lightbulb,
  Zap,
  Award,
  Crown,
  Shield,
  type LucideIcon,
} from "lucide-react";

// Map string names to Lucide icon components
const iconMap: Record<string, LucideIcon> = {
  Target,
  Star,
  Flame,
  Layers,
  Trophy,
  BookOpen,
  Calculator,
  Gem,
  Medal,
  Landmark,
  BarChart3,
  Wallet,
  Cpu,
  TrendingUp,
  CreditCard,
  PiggyBank,
  Banknote,
  LineChart,
  PieChart,
  Briefcase,
  GraduationCap,
  Brain,
  Lightbulb,
  Zap,
  Award,
  Crown,
  Shield,
};

interface IconProps {
  name: string;
  className?: string;
  size?: number;
}

export function DynamicIcon({ name, className = "", size = 24 }: IconProps) {
  const IconComponent = iconMap[name];
  
  if (!IconComponent) {
    // Fallback for unknown icons
    return <Star className={className} size={size} />;
  }
  
  return <IconComponent className={className} size={size} />;
}

// Course category icons with colors
export const categoryIcons: Record<string, { icon: LucideIcon; color: string; bg: string }> = {
  accounting: { 
    icon: BarChart3, 
    color: "text-emerald-600", 
    bg: "bg-emerald-100 dark:bg-emerald-900/30" 
  },
  banking: { 
    icon: Landmark, 
    color: "text-blue-600", 
    bg: "bg-blue-100 dark:bg-blue-900/30" 
  },
  finance: { 
    icon: Wallet, 
    color: "text-purple-600", 
    bg: "bg-purple-100 dark:bg-purple-900/30" 
  },
  fintech: { 
    icon: Cpu, 
    color: "text-orange-600", 
    bg: "bg-orange-100 dark:bg-orange-900/30" 
  },
};

// Achievement icons with gradient colors
export const achievementStyles: Record<string, { gradient: string; shadow: string }> = {
  Target: { gradient: "from-blue-500 to-cyan-500", shadow: "shadow-blue-500/30" },
  Star: { gradient: "from-yellow-400 to-amber-500", shadow: "shadow-yellow-500/30" },
  Flame: { gradient: "from-orange-500 to-red-500", shadow: "shadow-orange-500/30" },
  Layers: { gradient: "from-purple-500 to-pink-500", shadow: "shadow-purple-500/30" },
  Trophy: { gradient: "from-yellow-500 to-orange-500", shadow: "shadow-yellow-500/30" },
  BookOpen: { gradient: "from-green-500 to-emerald-500", shadow: "shadow-green-500/30" },
  Calculator: { gradient: "from-slate-500 to-zinc-600", shadow: "shadow-slate-500/30" },
  Gem: { gradient: "from-indigo-500 to-purple-600", shadow: "shadow-indigo-500/30" },
  Medal: { gradient: "from-amber-500 to-yellow-600", shadow: "shadow-amber-500/30" },
  Landmark: { gradient: "from-blue-600 to-indigo-600", shadow: "shadow-blue-500/30" },
};

export function getCourseIcon(category: string) {
  return categoryIcons[category] || categoryIcons.finance;
}

export function getAchievementStyle(iconName: string) {
  return achievementStyles[iconName] || { gradient: "from-gray-500 to-gray-600", shadow: "shadow-gray-500/30" };
}
