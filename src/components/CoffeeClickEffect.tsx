import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Coffee } from 'lucide-react';

interface CoffeeCupParticle {
  id: string;
  x: number;
  y: number;
  rotation: number;
}

export const CoffeeClickEffect: React.FC = () => {
  const [particles, setParticles] = useState<CoffeeCupParticle[]>([]);
  const lastClickTimeRef = useRef<number>(0);

  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const now = Date.now();
      // Throttle 250ms minimum between triggers to prevent spam while feeling instant
      if (now - lastClickTimeRef.current < 250) {
        return;
      }

      // Check if target or any ancestor is interactive
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactiveSelector = [
        'button',
        'a',
        'input',
        'select',
        'textarea',
        'label',
        'option',
        'summary',
        '[role="button"]',
        '[role="link"]',
        '[role="tab"]',
        '[role="menuitem"]',
        '[role="checkbox"]',
        '[role="switch"]',
        '[role="option"]',
      ].join(',');

      if (target.closest(interactiveSelector)) {
        return;
      }

      // Also check if cursor style is pointer
      try {
        const computedStyle = window.getComputedStyle(target);
        if (computedStyle.cursor === 'pointer') {
          return;
        }
      } catch {
        // Fallback safely
      }

      lastClickTimeRef.current = now;

      // Add random offset ±5px & random rotation -5° to +5°
      const randomOffsetX = (Math.random() - 0.5) * 10;
      const randomOffsetY = (Math.random() - 0.5) * 10;
      const randomRotation = (Math.random() - 0.5) * 10;

      const newParticle: CoffeeCupParticle = {
        id: `${now}-${Math.random()}`,
        x: e.clientX + randomOffsetX,
        y: e.clientY + randomOffsetY,
        rotation: randomRotation,
      };

      setParticles((prev) => [...prev.slice(-6), newParticle]); // keep max 6 concurrent
    };

    window.addEventListener('click', handleGlobalClick, { capture: true });
    return () => window.removeEventListener('click', handleGlobalClick, { capture: true });
  }, []);

  const handleAnimationComplete = (id: string) => {
    setParticles((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      <AnimatePresence>
        {particles.map((p) => (
          <SingleCoffeePop
            key={p.id}
            particle={p}
            onComplete={() => handleAnimationComplete(p.id)}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

interface SingleCoffeePopProps {
  particle: CoffeeCupParticle;
  onComplete: () => void;
}

const SingleCoffeePop: React.FC<SingleCoffeePopProps> = ({ particle, onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 850);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0, rotate: particle.rotation }}
      animate={{
        opacity: [0, 1, 1, 0],
        scale: [0, 1.15, 1, 0.85],
        y: [0, -4, -8, -14],
      }}
      transition={{
        duration: 0.85,
        times: [0, 0.2, 0.7, 1],
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{
        position: 'fixed',
        left: particle.x - 16,
        top: particle.y - 16,
      }}
      className="pointer-events-none select-none flex flex-col items-center justify-center"
    >
      {/* Soft warm glow behind cup */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: [0, 0.8, 0], scale: [0.5, 1.4, 1.8] }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="absolute w-12 h-12 rounded-full bg-[radial-gradient(circle,rgba(196,154,108,0.45)_0%,rgba(91,99,72,0.2)_50%,transparent_75%)] blur-[2px]"
      />

      {/* Steam Wisps */}
      <div className="absolute -top-3.5 flex items-center justify-center gap-1 pointer-events-none">
        {[
          { delay: 0, driftX: -4 },
          { delay: 0.12, driftX: 1 },
          { delay: 0.24, driftX: 5 },
        ].map((wisp, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 2, x: 0, scale: 0.6 }}
            animate={{
              opacity: [0, 0.75, 0],
              y: [-2, -12, -22],
              x: [0, wisp.driftX * 0.5, wisp.driftX],
              scale: [0.6, 1, 1.4],
            }}
            transition={{
              duration: 0.75,
              delay: wisp.delay,
              ease: 'easeOut',
            }}
            className="w-1.5 h-3.5 bg-[#5B6348]/60 rounded-full blur-[0.8px]"
          />
        ))}
      </div>

      {/* Coffee Cup Icon */}
      <div className="relative w-8 h-8 rounded-full bg-[#FAF8F5] border border-[#2D2926]/20 shadow-[0_4px_12px_rgba(44,29,23,0.18)] flex items-center justify-center text-[#5B6348]">
        <Coffee className="w-4 h-4 text-[#5B6348]" />
      </div>

      {/* Tiny Shadow Beneath */}
      <motion.div
        initial={{ opacity: 0.4, scale: 1 }}
        animate={{ opacity: [0.4, 0.2, 0], scale: [1, 0.6, 0.2] }}
        transition={{ duration: 0.8 }}
        className="w-5 h-1 bg-[#2D2926]/30 rounded-full blur-[0.5px] mt-0.5"
      />
    </motion.div>
  );
};
