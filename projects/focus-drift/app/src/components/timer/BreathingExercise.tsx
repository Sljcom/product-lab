import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Wind, X, ChevronDown } from "lucide-react";
import clsx from "clsx";

interface BreathingPattern {
  id: string;
  name: string;
  description: string;
  /** Array of phases: [label, durationSeconds] */
  phases: [string, number][];
}

const PATTERNS: BreathingPattern[] = [
  {
    id: "box",
    name: "Box Breathing",
    description: "Equal inhale, hold, exhale, hold — calming",
    phases: [
      ["Inhale", 4],
      ["Hold", 4],
      ["Exhale", 4],
      ["Hold", 4],
    ],
  },
  {
    id: "478",
    name: "4-7-8 Relaxing",
    description: "Deep relaxation for stress and sleep",
    phases: [
      ["Inhale", 4],
      ["Hold", 7],
      ["Exhale", 8],
    ],
  },
  {
    id: "coherent",
    name: "Coherent",
    description: "Balanced 5.5s rhythm for heart coherence",
    phases: [
      ["Inhale", 5.5],
      ["Exhale", 5.5],
    ],
  },
  {
    id: "energize",
    name: "Energizing",
    description: "Quick breaths to boost alertness",
    phases: [
      ["Inhale", 2],
      ["Exhale", 2],
    ],
  },
];

type BreathPhase = "idle" | "inhale" | "hold" | "exhale";

function getPhaseType(label: string): BreathPhase {
  const lower = label.toLowerCase();
  if (lower.includes("inhale")) return "inhale";
  if (lower.includes("exhale")) return "exhale";
  if (lower.includes("hold")) return "hold";
  return "idle";
}

const PHASE_COLORS: Record<BreathPhase, { light: string; dark: string }> = {
  inhale: { light: "#1A7A6D", dark: "#2DD4A8" },
  exhale: { light: "#8B7EC8", dark: "#A89FD4" },
  hold: { light: "#D4A847", dark: "#F0C75E" },
  idle: { light: "#9CA3AF", dark: "#9CA3AF" },
};

function BreathingExercise() {
  const [selectedPattern, setSelectedPattern] = useState<BreathingPattern>(PATTERNS[0] as BreathingPattern);
  const [running, setRunning] = useState(false);
  const [currentPhaseIndex, setCurrentPhaseIndex] = useState(0);
  const [phaseElapsed, setPhaseElapsed] = useState(0);
  const [cycleCount, setCycleCount] = useState(0);
  const [showPicker, setShowPicker] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const currentPhase = selectedPattern.phases[currentPhaseIndex];
  const phaseLabel = currentPhase?.[0] ?? "Inhale";
  const phaseDuration = currentPhase?.[1] ?? 4;
  const phaseType = getPhaseType(phaseLabel);
  const phaseProgress = running ? Math.min(phaseElapsed / phaseDuration, 1) : 0;

  const activeColor = useMemo(() => {
    const isDark = document.documentElement.classList.contains("dark");
    const colors = PHASE_COLORS[phaseType];
    return isDark ? colors.dark : colors.light;
  }, [phaseType]);

  // Derive circle scale: inhale = grow, exhale = shrink, hold = stay
  const circleScale = (() => {
    if (!running) return 0.4;
    switch (phaseType) {
      case "inhale":
        return 0.4 + 0.6 * phaseProgress;
      case "exhale":
        return 1.0 - 0.6 * phaseProgress;
      case "hold": {
        if (currentPhaseIndex > 0) {
          const prevLabel = selectedPattern.phases[currentPhaseIndex - 1]?.[0] ?? "";
          return getPhaseType(prevLabel) === "inhale" ? 1.0 : 0.4;
        }
        return 0.4;
      }
      default:
        return 0.4;
    }
  })();

  const cleanup = useCallback(() => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  // Timer tick
  useEffect(() => {
    if (!running) {
      cleanup();
      return;
    }

    const TICK_MS = 50;
    intervalRef.current = setInterval(() => {
      setPhaseElapsed((prev) => {
        const next = prev + TICK_MS / 1000;
        const duration = selectedPattern.phases[currentPhaseIndex]?.[1] ?? 4;
        if (next >= duration) {
          setCurrentPhaseIndex((pi) => {
            const nextIndex = pi + 1;
            if (nextIndex >= selectedPattern.phases.length) {
              setCycleCount((c) => c + 1);
              return 0;
            }
            return nextIndex;
          });
          return 0;
        }
        return next;
      });
    }, TICK_MS);

    return cleanup;
  }, [running, currentPhaseIndex, selectedPattern, cleanup]);

  const handleStart = () => {
    setCurrentPhaseIndex(0);
    setPhaseElapsed(0);
    setCycleCount(0);
    setRunning(true);
  };

  const handleStop = () => {
    setRunning(false);
    setCurrentPhaseIndex(0);
    setPhaseElapsed(0);
  };

  const handleSelectPattern = (pattern: BreathingPattern) => {
    if (running) handleStop();
    setSelectedPattern(pattern);
    setShowPicker(false);
  };

  // Tailwind class for the phase label color
  const phaseColor = (() => {
    switch (phaseType) {
      case "inhale":
        return "text-primary dark:text-[#2DD4A8]";
      case "exhale":
        return "text-accent dark:text-[#A89FD4]";
      case "hold":
        return "text-secondary dark:text-[#F0C75E]";
      default:
        return "text-text-muted dark:text-[#9CA3AF]";
    }
  })();

  const circumference = 2 * Math.PI * 44;

  return (
    <div className="rounded-xl bg-surface p-4 shadow-sm dark:bg-[#1E1E24]">
      <div className="mb-3 flex items-center gap-2">
        <Wind className="size-4 text-primary dark:text-[#2DD4A8]" />
        <h3 className="font-heading text-sm font-semibold text-text-primary dark:text-[#EDEDEF]">
          Breathe
        </h3>
      </div>

      {/* Pattern picker */}
      <div className="relative mb-3">
        <button
          onClick={() => setShowPicker((v) => !v)}
          className="flex w-full items-center justify-between rounded-lg border border-border px-3 py-2 text-left text-xs transition-colors hover:border-primary/30 dark:border-[#2E2E36] dark:hover:border-[#2DD4A8]/30"
          aria-label="Select breathing pattern"
          aria-expanded={showPicker}
        >
          <span className="font-heading font-semibold text-text-primary dark:text-[#EDEDEF]">
            {selectedPattern.name}
          </span>
          <ChevronDown
            className={clsx(
              "size-3.5 text-text-muted transition-transform dark:text-[#9CA3AF]",
              showPicker && "rotate-180"
            )}
          />
        </button>

        <AnimatePresence>
          {showPicker && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.15 }}
              className="absolute left-0 right-0 top-full z-10 mt-1 rounded-lg border border-border bg-surface p-1.5 shadow-lg dark:border-[#2E2E36] dark:bg-[#1E1E24]"
            >
              {PATTERNS.map((pattern) => (
                <button
                  key={pattern.id}
                  onClick={() => handleSelectPattern(pattern)}
                  className={clsx(
                    "flex w-full flex-col rounded-md px-3 py-2 text-left transition-colors",
                    selectedPattern.id === pattern.id
                      ? "bg-primary/5 dark:bg-[#2DD4A8]/5"
                      : "hover:bg-surface-hover dark:hover:bg-[#28282F]"
                  )}
                >
                  <span
                    className={clsx(
                      "text-xs font-semibold",
                      selectedPattern.id === pattern.id
                        ? "text-primary dark:text-[#2DD4A8]"
                        : "text-text-primary dark:text-[#EDEDEF]"
                    )}
                  >
                    {pattern.name}
                  </span>
                  <span className="text-[10px] text-text-muted dark:text-[#9CA3AF]">
                    {pattern.description}
                  </span>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Breathing circle visualization */}
      <div className="flex flex-col items-center">
        <div className="relative flex size-28 items-center justify-center">
          {/* Background ring */}
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-0 size-full"
            aria-hidden="true"
          >
            <circle
              cx="50"
              cy="50"
              r="44"
              fill="none"
              strokeWidth="1.5"
              className="stroke-border dark:stroke-[#2E2E36]"
            />
            {/* Progress arc */}
            {running && (
              <circle
                cx="50"
                cy="50"
                r="44"
                fill="none"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={circumference * (1 - phaseProgress)}
                className="origin-center -rotate-90"
                style={{
                  stroke: activeColor,
                  transition: "stroke-dashoffset 50ms linear",
                }}
              />
            )}
          </svg>

          {/* Animated breathing circle */}
          <div
            className={clsx(
              "rounded-full transition-all",
              running ? "duration-100" : "duration-300"
            )}
            style={{
              width: `${circleScale * 72}px`,
              height: `${circleScale * 72}px`,
              background: running
                ? `radial-gradient(circle, ${activeColor}40 0%, ${activeColor}15 100%)`
                : undefined,
              opacity: running ? 0.3 + circleScale * 0.4 : 0.15,
            }}
            aria-hidden="true"
          />

          {/* Phase label in center */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            {running ? (
              <>
                <span className={clsx("font-heading text-xs font-bold", phaseColor)}>
                  {phaseLabel}
                </span>
                <span className="mt-0.5 font-mono text-[10px] tabular-nums text-text-muted dark:text-[#9CA3AF]">
                  {Math.ceil(phaseDuration - phaseElapsed)}s
                </span>
              </>
            ) : (
              <span className="text-[10px] text-text-muted dark:text-[#9CA3AF]">
                Ready
              </span>
            )}
          </div>
        </div>

        {/* Cycle counter */}
        {running && cycleCount > 0 && (
          <p className="mt-1 text-[10px] text-text-muted dark:text-[#9CA3AF]">
            {cycleCount} cycle{cycleCount !== 1 ? "s" : ""}
          </p>
        )}

        {/* Start/Stop button */}
        <div className="mt-3">
          {running ? (
            <button
              onClick={handleStop}
              className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-text-secondary transition-colors hover:border-red-300 hover:text-red-500 dark:border-[#2E2E36] dark:text-[#9CA3AF] dark:hover:border-red-800 dark:hover:text-red-400"
              aria-label="Stop breathing exercise"
            >
              <X className="size-3" />
              Stop
            </button>
          ) : (
            <button
              onClick={handleStart}
              className="rounded-lg bg-primary/10 px-4 py-1.5 font-heading text-xs font-semibold text-primary transition-colors hover:bg-primary/15 dark:bg-[#2DD4A8]/10 dark:text-[#2DD4A8] dark:hover:bg-[#2DD4A8]/15"
              aria-label="Start breathing exercise"
            >
              Begin
            </button>
          )}
        </div>

        {/* Phase sequence display */}
        {!running && (
          <div className="mt-2 flex flex-wrap items-center justify-center gap-1">
            {selectedPattern.phases.map((phase, i) => (
              <span
                key={i}
                className="text-[9px] text-text-muted dark:text-[#9CA3AF]"
              >
                {phase[0]} {phase[1]}s{i < selectedPattern.phases.length - 1 ? " ·" : ""}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default BreathingExercise;
