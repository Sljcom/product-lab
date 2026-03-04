"use client";

import { useEffect, useState } from "react";
import { cn, getGradeColor } from "@/lib/utils";

interface GradeRingProps {
  grade: string;
  score: number;
  size?: "sm" | "md" | "lg";
  animate?: boolean;
}

const SIZES = {
  sm: { ring: 80, stroke: 6, fontSize: "text-xl", subSize: "text-xs" },
  md: { ring: 120, stroke: 8, fontSize: "text-3xl", subSize: "text-sm" },
  lg: { ring: 180, stroke: 10, fontSize: "text-5xl", subSize: "text-base" },
} as const;

export function GradeRing({
  grade,
  score,
  size = "md",
  animate = true,
}: GradeRingProps) {
  const [animatedScore, setAnimatedScore] = useState(animate ? 0 : score);
  const config = SIZES[size];
  const radius = (config.ring - config.stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = (animatedScore / 100) * circumference;
  const color = getGradeColor(grade);

  useEffect(() => {
    if (!animate) return;
    let frame: number;
    const start = performance.now();
    const duration = 800;

    function step(now: number) {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setAnimatedScore(Math.round(score * eased));
      if (t < 1) {
        frame = requestAnimationFrame(step);
      }
    }

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [score, animate]);

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg
        width={config.ring}
        height={config.ring}
        className="-rotate-90"
      >
        {/* Background circle */}
        <circle
          cx={config.ring / 2}
          cy={config.ring / 2}
          r={radius}
          fill="none"
          stroke="#E2E8F0"
          strokeWidth={config.stroke}
        />
        {/* Progress circle */}
        <circle
          cx={config.ring / 2}
          cy={config.ring / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={config.stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - progress}
          className="transition-[stroke-dashoffset] duration-100"
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span
          className={cn("font-bold leading-none", config.fontSize)}
          style={{ color }}
        >
          {grade}
        </span>
        <span className={cn("mt-0.5 text-gray-400", config.subSize)}>
          {animatedScore}%
        </span>
      </div>
    </div>
  );
}
