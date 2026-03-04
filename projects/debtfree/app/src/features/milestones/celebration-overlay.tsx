'use client';

import { useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/stores/app-store';
import { BADGE_DEFINITIONS } from '@/types/badge';
import type { BadgeId } from '@/types/badge';
import { Button } from '@/components/ui/button';

const CONFETTI_COLORS = ['#10B981', '#F59E0B', '#3B82F6', '#EF4444', '#8B5CF6', '#EC4899'];

function seededRandom(seed: number): number {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export function CelebrationOverlay() {
  const showCelebration = useAppStore((s) => s.showCelebration);
  const celebrationBadgeId = useAppStore((s) => s.celebrationBadgeId);
  const dismissCelebration = useAppStore((s) => s.dismissCelebration);

  const badge = celebrationBadgeId ? BADGE_DEFINITIONS[celebrationBadgeId as BadgeId] : null;

  const confettiParticles = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        left: seededRandom(i * 7 + 1) * 100,
        rotate: seededRandom(i * 7 + 2) * 720,
        x: (seededRandom(i * 7 + 3) - 0.5) * 200,
        duration: 2 + seededRandom(i * 7 + 4) * 2,
        delay: seededRandom(i * 7 + 5) * 0.5,
        color: CONFETTI_COLORS[i % 6],
      })),
    []
  );

  // Auto-dismiss after 6 seconds
  useEffect(() => {
    if (!showCelebration) return;
    const timer = setTimeout(dismissCelebration, 6000);
    return () => clearTimeout(timer);
  }, [showCelebration, dismissCelebration]);

  // Dismiss on Escape key
  useEffect(() => {
    if (!showCelebration) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismissCelebration();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [showCelebration, dismissCelebration]);

  return (
    <AnimatePresence>
      {showCelebration && badge && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={dismissCelebration}
        >
          {/* Confetti particles */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {confettiParticles.map((p, i) => (
              <motion.div
                key={i}
                className="absolute h-3 w-3 rounded-sm"
                style={{
                  left: `${p.left}%`,
                  backgroundColor: p.color,
                }}
                initial={{ top: '-10%', rotate: 0, opacity: 1 }}
                animate={{
                  top: '110%',
                  rotate: p.rotate,
                  opacity: 0,
                  x: p.x,
                }}
                transition={{
                  duration: p.duration,
                  delay: p.delay,
                  ease: 'easeOut',
                }}
              />
            ))}
          </div>

          <motion.div
            initial={{ scale: 0.5, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.5, y: 50 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="relative rounded-2xl bg-white p-8 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <motion.span
              className="inline-block text-6xl"
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.3, 1] }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {badge.icon}
            </motion.span>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <p className="mt-2 text-sm font-medium text-emerald-600">Badge Earned!</p>
              <h2 className="mt-1 text-2xl font-bold text-gray-900">{badge.name}</h2>
              <p className="mt-1 text-sm text-gray-500">{badge.description}</p>
            </motion.div>
            <Button onClick={dismissCelebration} variant="primary" size="lg" className="mt-6">
              Awesome!
            </Button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
