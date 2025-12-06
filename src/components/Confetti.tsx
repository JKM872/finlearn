"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  rotation: number;
  scale: number;
  type: "circle" | "square" | "star";
  rotationDirection: number;
  animationDuration: number;
}

const colors = [
  "#6366f1", // primary
  "#8b5cf6", // purple
  "#10b981", // green
  "#f59e0b", // yellow
  "#ec4899", // pink
  "#ef4444", // red
  "#3b82f6", // blue
];

function generateParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: -10 - Math.random() * 20,
    color: colors[Math.floor(Math.random() * colors.length)],
    rotation: Math.random() * 360,
    scale: 0.5 + Math.random() * 0.5,
    type: ["circle", "square", "star"][Math.floor(Math.random() * 3)] as Particle["type"],
    rotationDirection: Math.random() > 0.5 ? 1 : -1,
    animationDuration: 2 + Math.random() * 2,
  }));
}

interface ConfettiProps {
  active: boolean;
  duration?: number;
  particleCount?: number;
  onComplete?: () => void;
}

export default function Confetti({
  active,
  duration = 3000,
  particleCount = 50,
  onComplete,
}: ConfettiProps) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isActive, setIsActive] = useState(false);
  const wasActive = useRef(false);

  useEffect(() => {
    if (active && !wasActive.current) {
      wasActive.current = true;
      // Use setTimeout to avoid sync setState warning
      const initTimeout = setTimeout(() => {
        setIsActive(true);
        setParticles(generateParticles(particleCount));
      }, 0);

      const timer = setTimeout(() => {
        setIsActive(false);
        setParticles([]);
        wasActive.current = false;
        onComplete?.();
      }, duration);

      return () => {
        clearTimeout(initTimeout);
        clearTimeout(timer);
      };
    } else if (!active) {
      wasActive.current = false;
    }
  }, [active, duration, particleCount, onComplete]);

  const renderShape = (type: Particle["type"], color: string) => {
    // Use data attribute to set color via CSS
    switch (type) {
      case "circle":
        return (
          <div
            className="w-3 h-3 rounded-full confetti-shape"
            data-color={color}
          />
        );
      case "square":
        return (
          <div
            className="w-3 h-3 rounded-sm confetti-shape"
            data-color={color}
          />
        );
      case "star":
        return (
          <svg viewBox="0 0 24 24" className="w-4 h-4 confetti-shape" data-color={color}>
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        );
    }
  };

  return (
    <AnimatePresence>
      {isActive && (
        <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden">
          {particles.map((particle) => (
            <motion.div
              key={particle.id}
              initial={{
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                rotate: 0,
                scale: 0,
              }}
              animate={{
                top: "110%",
                rotate: particle.rotation + 360 * particle.rotationDirection,
                scale: particle.scale,
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: particle.animationDuration,
                ease: "easeOut",
              }}
              className="absolute"
            >
              {renderShape(particle.type, particle.color)}
            </motion.div>
          ))}
        </div>
      )}
    </AnimatePresence>
  );
}

interface CSSParticle {
  id: number;
  left: number;
  color: string;
  delay: number;
  duration: number;
}

function generateCSSParticles(): CSSParticle[] {
  return Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    color: colors[Math.floor(Math.random() * colors.length)],
    delay: Math.random() * 0.5,
    duration: 2 + Math.random() * 2,
  }));
}

// Simple CSS-only confetti for lighter usage
export function CSSConfetti({ active }: { active: boolean }) {
  const [particles, setParticles] = useState<CSSParticle[]>([]);
  const wasActive = useRef(false);
  
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    
    if (active && !wasActive.current) {
      wasActive.current = true;
      // Use setTimeout to avoid sync setState warning
      timeout = setTimeout(() => {
        setParticles(generateCSSParticles());
      }, 0);
    } else if (!active && wasActive.current) {
      wasActive.current = false;
      // Also use setTimeout for cleanup
      timeout = setTimeout(() => {
        setParticles([]);
      }, 0);
    }
    
    return () => {
      if (timeout) clearTimeout(timeout);
    };
  }, [active]);

  if (!active || particles.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[100]">
      {particles.map((p) => (
        <CSSConfettiParticle key={p.id} particle={p} />
      ))}
    </div>
  );
}

function CSSConfettiParticle({ particle }: { particle: CSSParticle }) {
  const ref = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (ref.current) {
      ref.current.style.setProperty('--left', `${particle.left}%`);
      ref.current.style.setProperty('--bg', particle.color);
      ref.current.style.setProperty('--delay', `${particle.delay}s`);
      ref.current.style.setProperty('--duration', `${particle.duration}s`);
    }
  }, [particle]);

  return (
    <div
      ref={ref}
      className="absolute w-2 h-2 rounded-sm animate-confetti-fall confetti-particle"
    />
  );
}
