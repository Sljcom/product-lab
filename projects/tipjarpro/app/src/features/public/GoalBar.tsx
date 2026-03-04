"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface GoalBarProps {
  current: number;
  goal: number;
  label?: string;
}

function useCountUp(target: number, duration: number = 1500) {
  const [value, setValue] = useState(0);
  const startTime = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    startTime.current = null;

    function tick(now: number) {
      if (!startTime.current) startTime.current = now;
      const elapsed = now - startTime.current;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    }

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [target, duration]);

  return value;
}

export default function GoalBar({ current, goal, label }: GoalBarProps) {
  const pct = goal > 0 ? Math.min(100, (current / goal) * 100) : 0;
  const displayedPct = useCountUp(Math.round(pct));
  const displayedAmount = useCountUp(Math.round(current));
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="w-full">
      <div className="mb-2 flex items-end justify-between">
        <p className="text-sm font-medium text-slate-600">
          {label ?? `Help reach the monthly goal`}
        </p>
        <div className="text-right">
          <span className="font-mono text-base font-semibold text-amber-600">
            ${displayedAmount.toLocaleString()}
          </span>
          <span className="text-sm text-slate-400"> / ${goal.toLocaleString()}</span>
        </div>
      </div>

      <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-500"
          initial={{ width: "0%" }}
          animate={{ width: animated ? `${pct}%` : "0%" }}
          transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        />
      </div>

      <p className="mt-1.5 text-right text-xs text-slate-400">
        <span className="font-mono font-medium text-slate-600">{displayedPct}%</span>
        {" "}of monthly goal
      </p>
    </div>
  );
}
