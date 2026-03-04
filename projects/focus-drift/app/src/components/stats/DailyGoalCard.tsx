import { useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Target, Settings, Check } from "lucide-react";
import clsx from "clsx";
import { useGoalStore } from "@/stores/goalStore";

interface DailyGoalCardProps {
  todayMinutes: number;
}

const GOAL_PRESETS = [
  { minutes: 30, label: "30m" },
  { minutes: 60, label: "1h" },
  { minutes: 90, label: "1.5h" },
  { minutes: 120, label: "2h" },
  { minutes: 180, label: "3h" },
  { minutes: 240, label: "4h" },
];

function formatGoalTime(minutes: number): string {
  if (minutes < 60) return `${minutes}m`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

function DailyGoalCard({ todayMinutes }: DailyGoalCardProps) {
  const dailyGoalMinutes = useGoalStore((s) => s.dailyGoalMinutes);
  const setDailyGoal = useGoalStore((s) => s.setDailyGoal);
  const [showSettings, setShowSettings] = useState(false);
  const [customInput, setCustomInput] = useState(String(dailyGoalMinutes));

  const progress = useMemo(
    () => Math.min(1, todayMinutes / dailyGoalMinutes),
    [todayMinutes, dailyGoalMinutes]
  );

  const isGoalMet = todayMinutes >= dailyGoalMinutes;
  const remaining = Math.max(0, dailyGoalMinutes - todayMinutes);

  const handlePreset = useCallback(
    (minutes: number) => {
      setDailyGoal(minutes);
      setCustomInput(String(minutes));
    },
    [setDailyGoal]
  );

  const applyCustom = useCallback(() => {
    const parsed = parseInt(customInput, 10);
    if (Number.isFinite(parsed) && parsed > 0) {
      setDailyGoal(parsed);
    } else {
      setCustomInput(String(dailyGoalMinutes));
    }
  }, [customInput, setDailyGoal, dailyGoalMinutes]);

  // SVG circle math
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference * (1 - progress);

  return (
    <div className="rounded-xl bg-surface p-5 shadow-sm dark:bg-[#1E1E24]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Target className="size-4 text-primary dark:text-[#2DD4A8]" />
          <h2 className="font-heading text-sm font-semibold text-text-primary dark:text-[#EDEDEF]">
            Daily Goal
          </h2>
        </div>
        <button
          onClick={() => setShowSettings((v) => !v)}
          className="text-text-muted transition-colors hover:text-text-primary dark:text-[#9CA3AF] dark:hover:text-[#EDEDEF]"
          aria-label="Change daily goal"
        >
          <Settings className="size-4" />
        </button>
      </div>

      <div className="mt-4 flex items-center justify-center">
        <div className="relative flex size-32 items-center justify-center">
          {/* Progress ring */}
          <svg
            className="-rotate-90"
            viewBox="0 0 120 120"
            aria-hidden="true"
          >
            {/* Background track */}
            <circle
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              strokeWidth="6"
              className="stroke-border dark:stroke-[#2E2E36]"
            />
            {/* Progress arc */}
            <motion.circle
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: strokeOffset }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className={clsx(
                isGoalMet
                  ? "stroke-success dark:stroke-[#5DDBA8]"
                  : "stroke-primary dark:stroke-[#2DD4A8]"
              )}
            />
          </svg>
          {/* Center content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            {isGoalMet ? (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="flex size-10 items-center justify-center rounded-full bg-success/10 dark:bg-[#5DDBA8]/10"
              >
                <Check className="size-5 text-success dark:text-[#5DDBA8]" />
              </motion.div>
            ) : (
              <span className="font-mono text-2xl font-bold text-text-primary dark:text-[#EDEDEF]">
                {Math.round(progress * 100)}%
              </span>
            )}
            <span className="mt-0.5 text-[10px] text-text-muted dark:text-[#9CA3AF]">
              {formatGoalTime(todayMinutes)} / {formatGoalTime(dailyGoalMinutes)}
            </span>
          </div>
        </div>
      </div>

      {/* Status text */}
      <p className="mt-3 text-center text-xs text-text-secondary dark:text-[#9CA3AF]">
        {isGoalMet
          ? `Goal reached! You exceeded it by ${formatGoalTime(todayMinutes - dailyGoalMinutes)}.`
          : `${formatGoalTime(remaining)} remaining to reach your goal.`}
      </p>

      {/* Settings panel */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="mt-4 border-t border-border pt-4 dark:border-[#2E2E36]">
              <p className="mb-2 font-heading text-xs font-semibold text-text-secondary dark:text-[#9CA3AF]">
                Set Goal
              </p>
              <div className="flex flex-wrap gap-1.5">
                {GOAL_PRESETS.map((preset) => (
                  <button
                    key={preset.minutes}
                    onClick={() => handlePreset(preset.minutes)}
                    className={clsx(
                      "rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors",
                      dailyGoalMinutes === preset.minutes
                        ? "bg-primary/10 text-primary dark:bg-[#2DD4A8]/10 dark:text-[#2DD4A8]"
                        : "text-text-secondary hover:bg-surface-hover dark:text-[#9CA3AF] dark:hover:bg-[#28282F]"
                    )}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
              <div className="mt-3 flex items-end gap-2">
                <div className="flex-1">
                  <label className="mb-1 block text-[10px] text-text-muted dark:text-[#9CA3AF]">
                    Custom (minutes)
                  </label>
                  <input
                    type="number"
                    min="5"
                    max="480"
                    value={customInput}
                    onChange={(e) => setCustomInput(e.target.value)}
                    onBlur={applyCustom}
                    onKeyDown={(e) => { if (e.key === "Enter") applyCustom(); }}
                    className={clsx(
                      "w-full rounded-lg border bg-transparent px-3 py-1.5 text-center font-mono text-sm tabular-nums outline-none transition-colors",
                      "border-border text-text-primary dark:border-[#2E2E36] dark:text-[#EDEDEF]",
                      "focus-visible:border-primary dark:focus-visible:border-[#2DD4A8]"
                    )}
                    aria-label="Custom daily goal in minutes"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default DailyGoalCard;
