"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils/cn";
import { getScoreLabel, getScoreHex } from "@/lib/utils/grades";

interface ShipConfidenceScoreProps {
  score: number;
  previousScore?: number | null;
  animate?: boolean;
}

function ShipConfidenceScore({
  score,
  previousScore,
  animate = true,
}: ShipConfidenceScoreProps) {
  const [displayScore, setDisplayScore] = useState(animate ? 0 : score);

  const radius = 80;
  const strokeWidth = 10;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const scoreColor = getScoreHex(score);
  const label = getScoreLabel(score);

  const delta = previousScore !== null && previousScore !== undefined
    ? score - previousScore
    : null;

  useEffect(() => {
    if (!animate) {
      setDisplayScore(score);
      return;
    }
    let frame: number;
    const duration = 800;
    const start = performance.now();
    const from = 0;

    function step(now: number) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayScore(Math.round(from + (score - from) * eased));
      if (progress < 1) {
        frame = requestAnimationFrame(step);
      }
    }

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [score, animate]);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative">
        <svg
          width="200"
          height="200"
          viewBox="0 0 200 200"
          className="drop-shadow-lg"
        >
          {/* Background ring */}
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke="#1F2937"
            strokeWidth={strokeWidth}
          />
          {/* Score ring */}
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke={scoreColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={animate ? undefined : offset}
            className={cn(animate && "animate-draw-ring")}
            style={
              {
                "--ring-circumference": circumference,
                "--ring-offset": offset,
                transform: "rotate(-90deg)",
                transformOrigin: "center",
              } as React.CSSProperties
            }
          />
        </svg>
        {/* Score number */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className="score-display text-6xl"
            style={{ color: scoreColor }}
          >
            {displayScore}
          </span>
          <span className="mt-1 text-xs font-medium uppercase tracking-wider text-text-muted">
            Ship Confidence
          </span>
        </div>
      </div>

      <div className="text-center">
        <p className="text-base font-semibold text-text-primary">{label}</p>
        {delta !== null && (
          <p
            className={cn(
              "mt-1 text-sm font-medium",
              delta > 0 && "text-grade-a",
              delta < 0 && "text-grade-f",
              delta === 0 && "text-text-muted",
            )}
          >
            {delta > 0 ? "+" : ""}
            {delta} from last scan
          </p>
        )}
      </div>
    </div>
  );
}

export default ShipConfidenceScore;
