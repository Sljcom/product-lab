'use client';

import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect } from 'react';
import { Flame } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StreakCounterProps {
  days: number;
  habitName: string;
  className?: string;
}

export function StreakCounter({ days, habitName, className }: StreakCounterProps) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    const controls = animate(count, days, {
      duration: 1.2,
      ease: [0.16, 1, 0.3, 1],
    });
    return controls.stop;
  }, [days, count]);

  return (
    <div className={cn('text-center py-4', className)}>
      <div className="flex items-center justify-center gap-2 mb-1">
        <Flame size={20} className="text-[#F5C842]" aria-hidden="true" />
        <span className="text-sm font-semibold text-[#7A7F88] uppercase tracking-widest">
          Day
        </span>
        <Flame size={20} className="text-[#F5C842]" aria-hidden="true" />
      </div>

      <motion.div
        aria-label={`${days} day streak`}
        style={{
          fontFamily: 'Fraunces, Georgia, serif',
          fontWeight: 300,
          fontSize: '6rem',
          lineHeight: 1,
          color: '#4A7C59',
        }}
      >
        {rounded}
      </motion.div>

      <p
        className="text-sm font-semibold text-[#7A7F88] uppercase tracking-widest mt-2"
        aria-label={`${habitName} free`}
      >
        {habitName} free
      </p>
    </div>
  );
}
