"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";

interface ProgressBarProps {
  value: number; // 0-100
  max?: number;
  label?: string;
  showPercent?: boolean;
  animate?: boolean;
  size?: "sm" | "md" | "lg";
  color?: "indigo" | "amber" | "emerald";
  className?: string;
}

const sizeClasses = {
  sm: "h-1.5",
  md: "h-2.5",
  lg: "h-4",
};

const colorClasses = {
  indigo: "bg-indigo-600",
  amber: "bg-amber-500",
  emerald: "bg-emerald-500",
};

export default function ProgressBar({
  value,
  max = 100,
  label,
  showPercent = false,
  animate = true,
  size = "md",
  color = "indigo",
  className,
}: ProgressBarProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  const [displayed, setDisplayed] = useState(animate ? 0 : pct);
  const mounted = useRef(false);

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      // Small delay to allow mount animation
      const t = setTimeout(() => setDisplayed(pct), 120);
      return () => clearTimeout(t);
    }
    setDisplayed(pct);
  }, [pct]);

  return (
    <div className={clsx("w-full", className)}>
      {(label || showPercent) && (
        <div className="mb-1.5 flex items-center justify-between text-sm">
          {label && <span className="text-slate-600 font-medium">{label}</span>}
          {showPercent && (
            <span className="font-mono text-slate-500">{Math.round(pct)}%</span>
          )}
        </div>
      )}
      <div
        className={clsx(
          "w-full overflow-hidden rounded-full bg-slate-200",
          sizeClasses[size]
        )}
        role="progressbar"
        aria-valuenow={Math.round(pct)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <motion.div
          className={clsx("h-full rounded-full", colorClasses[color])}
          animate={{ width: `${displayed}%` }}
          transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        />
      </div>
    </div>
  );
}
