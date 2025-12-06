"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, CreditCard, GraduationCap, Trophy, Timer } from "lucide-react";
import { motion } from "framer-motion";

const navItems = [
  { href: "/", icon: Home, label: "Start" },
  { href: "/fiszki", icon: CreditCard, label: "Fiszki" },
  { href: "/pomodoro", icon: Timer, label: "Focus" },
  { href: "/quizy", icon: GraduationCap, label: "Quizy" },
  { href: "/osiagniecia", icon: Trophy, label: "Trofea" },
];

export default function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="mobile-nav md:hidden">
      <div className="flex justify-around items-center">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="relative flex flex-col items-center py-2 px-3 min-w-[60px]"
            >
              <motion.div
                className={`p-2 rounded-xl transition-colors ${
                  isActive
                    ? "bg-[var(--card-hover)] text-[var(--primary)]"
                    : "text-[var(--muted)]"
                }`}
                whileTap={{ scale: 0.9 }}
              >
                <Icon className="w-5 h-5" />
              </motion.div>
              <span
                className={`text-[10px] mt-1 font-medium ${
                  isActive ? "text-[var(--primary)]" : "text-[var(--muted)]"
                }`}
              >
                {item.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="mobile-nav-indicator"
                  className="absolute -top-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[var(--primary)]"
                />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
