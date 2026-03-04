import { useMemo } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import { useStatsStore } from "@/stores/statsStore";
import { SOUND_CATALOG } from "@/lib/sounds";
import { CATEGORY_TEXT } from "@/lib/categoryColors";
import type { SoundCategory } from "@/types";

const CATEGORY_LABELS: Record<SoundCategory, string> = {
  nature: "Nature",
  urban: "Urban",
  ambient: "Ambient",
  music: "Music",
  focus: "Focus",
};

// Raw hex colors for SVG stroke rendering (light mode)
const CATEGORY_HEX: Record<SoundCategory, string> = {
  nature: "#4CAF8A",
  urban: "#D4A847",
  ambient: "#C27A5B",
  music: "#7C6DB8",
  focus: "#5A8EC2",
};

interface CategoryData {
  category: SoundCategory;
  minutes: number;
  percentage: number;
}

function formatMinutes(minutes: number): string {
  if (minutes < 60) return `${minutes}m`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

function CategoryBreakdown() {
  const lifetimeSoundUsage = useStatsStore((s) => s.lifetimeSoundUsage);

  const categoryData = useMemo(() => {
    const totals: Record<SoundCategory, number> = {
      nature: 0,
      urban: 0,
      ambient: 0,
      music: 0,
      focus: 0,
    };

    for (const [soundId, minutes] of Object.entries(lifetimeSoundUsage)) {
      if (minutes <= 0) continue;
      const sound = SOUND_CATALOG.find((s) => s.id === soundId);
      if (sound) {
        totals[sound.category] += minutes;
      }
    }

    const total = Object.values(totals).reduce((a, b) => a + b, 0);
    if (total === 0) return [];

    return (Object.entries(totals) as [SoundCategory, number][])
      .filter(([, mins]) => mins > 0)
      .sort((a, b) => b[1] - a[1])
      .map(([category, minutes]): CategoryData => ({
        category,
        minutes,
        percentage: Math.round((minutes / total) * 100),
      }));
  }, [lifetimeSoundUsage]);

  if (categoryData.length === 0) return null;

  const totalMinutes = categoryData.reduce((sum, d) => sum + d.minutes, 0);

  // SVG donut chart parameters
  const size = 140;
  const strokeWidth = 16;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  // Build arc segments
  let cumulativePercent = 0;
  const segments = categoryData.map((d) => {
    const segmentLength = (d.percentage / 100) * circumference;
    const offset = circumference - (cumulativePercent / 100) * circumference;
    cumulativePercent += d.percentage;
    return {
      ...d,
      dashArray: `${segmentLength} ${circumference - segmentLength}`,
      dashOffset: offset,
    };
  });

  return (
    <div className="rounded-xl bg-surface p-5 shadow-sm dark:bg-[#1E1E24]">
      <h2 className="mb-4 font-heading text-sm font-semibold text-text-primary dark:text-[#EDEDEF]">
        Category Breakdown
      </h2>

      <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-start">
        {/* Donut chart */}
        <div className="relative flex-shrink-0">
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            className="-rotate-90"
            aria-hidden="true"
          >
            {/* Background ring */}
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              strokeWidth={strokeWidth}
              className="stroke-border dark:stroke-[#2E2E36]"
            />
            {/* Category segments */}
            {segments.map((seg, i) => (
              <motion.circle
                key={seg.category}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                strokeWidth={strokeWidth}
                stroke={CATEGORY_HEX[seg.category]}
                strokeLinecap="round"
                strokeDasharray={seg.dashArray}
                strokeDashoffset={seg.dashOffset}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 * i, duration: 0.4 }}
              />
            ))}
          </svg>
          {/* Center text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-lg font-bold text-text-primary dark:text-[#EDEDEF]">
              {formatMinutes(totalMinutes)}
            </span>
            <span className="text-[10px] text-text-muted dark:text-[#9CA3AF]">
              total
            </span>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-1 flex-col gap-2">
          {categoryData.map((d, i) => (
            <motion.div
              key={d.category}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.08 * i }}
              className="flex items-center gap-2.5"
            >
              <span
                className="size-2.5 flex-shrink-0 rounded-full"
                style={{ backgroundColor: CATEGORY_HEX[d.category] }}
              />
              <span className={clsx("flex-shrink-0 text-xs font-semibold", CATEGORY_TEXT[d.category])}>
                {CATEGORY_LABELS[d.category]}
              </span>
              <div className="mx-1 h-px flex-1 bg-border dark:bg-[#2E2E36]" />
              <span className="text-xs tabular-nums text-text-secondary dark:text-[#9CA3AF]">
                {formatMinutes(d.minutes)}
              </span>
              <span className="w-8 text-right text-[10px] tabular-nums text-text-muted dark:text-[#9CA3AF]">
                {d.percentage}%
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CategoryBreakdown;
