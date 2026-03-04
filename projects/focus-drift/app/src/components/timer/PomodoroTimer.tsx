import { Play, Pause, RotateCcw, Settings } from "lucide-react";
import { useState, useMemo, useCallback } from "react";
import clsx from "clsx";
import { usePomodoro } from "@/hooks/usePomodoro";
import { usePomodoroStore } from "@/stores/pomodoroStore";
import TimerRing from "./TimerRing";

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}

function formatTimeSpoken(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  if (m > 0 && s > 0) return `${m} minute${m !== 1 ? "s" : ""} and ${s} second${s !== 1 ? "s" : ""}`;
  if (m > 0) return `${m} minute${m !== 1 ? "s" : ""}`;
  return `${s} second${s !== 1 ? "s" : ""}`;
}

const TIMER_PRESETS = [
  { label: "Pomodoro", work: 25, break: 5 },
  { label: "Long Focus", work: 50, break: 10 },
  { label: "Sprint", work: 15, break: 3 },
];

function PomodoroTimer() {
  // Drive the timer interval (this is the single mount point)
  usePomodoro();

  // Read state from global store
  const mode = usePomodoroStore((s) => s.mode);
  const running = usePomodoroStore((s) => s.running);
  const remaining = usePomodoroStore((s) => s.remaining);
  const progress = usePomodoroStore((s) => s.progress);
  const sessionsCompleted = usePomodoroStore((s) => s.sessionsCompleted);
  const workDuration = usePomodoroStore((s) => s.workDuration);
  const breakDuration = usePomodoroStore((s) => s.breakDuration);
  const start = usePomodoroStore((s) => s.start);
  const pause = usePomodoroStore((s) => s.pause);
  const reset = usePomodoroStore((s) => s.reset);
  const setWorkDuration = usePomodoroStore((s) => s.setWorkDuration);
  const setBreakDuration = usePomodoroStore((s) => s.setBreakDuration);

  const [showSettings, setShowSettings] = useState(false);

  const liveAnnouncement = useMemo(() => {
    if (!running) {
      return `${mode === "work" ? "Focus" : "Break"} timer paused at ${formatTimeSpoken(remaining)}`;
    }
    if (remaining % 30 === 0 || remaining === 10) {
      return `${mode === "work" ? "Focus" : "Break"}: ${formatTimeSpoken(remaining)} remaining`;
    }
    return undefined;
  }, [remaining, running, mode]);

  return (
    <div className="flex flex-col items-center rounded-xl bg-surface p-6 shadow-sm dark:bg-[#1E1E24]">
      {/* Screen reader live region — announces timer at 30s intervals */}
      <div className="sr-only" role="timer" aria-live="polite" aria-atomic="true">
        {liveAnnouncement}
      </div>

      <div className="mb-4 flex items-center justify-between self-stretch">
        <span
          className={clsx(
            "rounded-full px-3 py-1 font-heading text-xs font-semibold uppercase tracking-wider",
            mode === "work"
              ? "bg-primary/10 text-primary dark:bg-[#2DD4A8]/10 dark:text-[#2DD4A8]"
              : "bg-secondary/10 text-secondary dark:bg-[#F0C75E]/10 dark:text-[#F0C75E]"
          )}
        >
          {mode === "work" ? "Focus" : "Break"}
        </span>
        <button
          onClick={() => setShowSettings((v) => !v)}
          className="text-text-muted transition-colors hover:text-text-primary dark:text-[#9CA3AF] dark:hover:text-[#EDEDEF]"
          aria-label="Timer settings"
        >
          <Settings className="size-4" />
        </button>
      </div>

      <TimerRing progress={progress} isBreak={mode === "break"}>
        <span className="font-mono text-4xl font-semibold text-text-primary dark:text-[#EDEDEF]">
          {formatTime(remaining)}
        </span>
      </TimerRing>

      <div className="mt-4 flex items-center gap-3">
        <button
          onClick={running ? pause : start}
          className={clsx(
            "flex items-center gap-2 rounded-lg px-5 py-2.5 font-heading text-sm font-semibold transition-colors",
            mode === "work"
              ? "bg-primary text-white hover:bg-primary-hover dark:bg-[#2DD4A8] dark:text-[#141418] dark:hover:bg-[#25B890]"
              : "bg-secondary text-white hover:bg-secondary-hover dark:bg-[#F0C75E] dark:text-[#141418] dark:hover:bg-[#DDB745]"
          )}
        >
          {running ? <Pause className="size-4" /> : <Play className="size-4" />}
          {running ? "Pause" : "Start"}
        </button>
        <button
          onClick={reset}
          className="rounded-lg border border-border p-2.5 text-text-secondary transition-colors hover:bg-surface-hover dark:border-[#2E2E36] dark:text-[#9CA3AF] dark:hover:bg-[#28282F]"
          aria-label="Reset timer"
        >
          <RotateCcw className="size-4" />
        </button>
      </div>

      {sessionsCompleted > 0 && (
        <p className="mt-3 text-xs text-text-muted dark:text-[#9CA3AF]">
          {sessionsCompleted} session{sessionsCompleted !== 1 ? "s" : ""} completed
        </p>
      )}

      {showSettings && (
        <TimerSettings
          workDuration={workDuration}
          breakDuration={breakDuration}
          onSetWork={setWorkDuration}
          onSetBreak={setBreakDuration}
        />
      )}
    </div>
  );
}

interface TimerSettingsProps {
  workDuration: number;
  breakDuration: number;
  onSetWork: (seconds: number) => void;
  onSetBreak: (seconds: number) => void;
}

function TimerSettings({ workDuration, breakDuration, onSetWork, onSetBreak }: TimerSettingsProps) {
  const [customWork, setCustomWork] = useState(String(Math.round(workDuration / 60)));
  const [customBreak, setCustomBreak] = useState(String(Math.round(breakDuration / 60)));
  const isCustom = !TIMER_PRESETS.some(
    (p) => p.work * 60 === workDuration && p.break * 60 === breakDuration
  );

  const applyCustom = useCallback(() => {
    const w = Math.max(1, Math.min(180, parseInt(customWork, 10) || 25));
    const b = Math.max(1, Math.min(60, parseInt(customBreak, 10) || 5));
    setCustomWork(String(w));
    setCustomBreak(String(b));
    onSetWork(w * 60);
    onSetBreak(b * 60);
  }, [customWork, customBreak, onSetWork, onSetBreak]);

  return (
    <div className="mt-4 w-full border-t border-border pt-4 dark:border-[#2E2E36]">
      <p className="mb-2 font-heading text-xs font-semibold text-text-secondary dark:text-[#9CA3AF]">
        Presets
      </p>
      <div className="flex gap-2">
        {TIMER_PRESETS.map((preset) => (
          <button
            key={preset.label}
            onClick={() => {
              onSetWork(preset.work * 60);
              onSetBreak(preset.break * 60);
              setCustomWork(String(preset.work));
              setCustomBreak(String(preset.break));
            }}
            className={clsx(
              "flex-1 rounded-lg px-2 py-2 text-center text-xs transition-colors",
              workDuration === preset.work * 60 && breakDuration === preset.break * 60
                ? "bg-primary/10 text-primary dark:bg-[#2DD4A8]/10 dark:text-[#2DD4A8]"
                : "text-text-secondary hover:bg-surface-hover dark:text-[#9CA3AF] dark:hover:bg-[#28282F]"
            )}
          >
            <span className="block font-heading font-semibold">{preset.label}</span>
            <span className="opacity-70">
              {preset.work}/{preset.break}
            </span>
          </button>
        ))}
      </div>

      {/* Custom duration inputs */}
      <p className="mb-2 mt-4 font-heading text-xs font-semibold text-text-secondary dark:text-[#9CA3AF]">
        Custom
      </p>
      <div className="flex items-end gap-2">
        <div className="flex-1">
          <label className="mb-1 block text-[10px] text-text-muted dark:text-[#9CA3AF]">
            Focus (min)
          </label>
          <input
            type="number"
            min="1"
            max="180"
            value={customWork}
            onChange={(e) => setCustomWork(e.target.value)}
            onBlur={applyCustom}
            onKeyDown={(e) => { if (e.key === "Enter") applyCustom(); }}
            className={clsx(
              "w-full rounded-lg border px-3 py-1.5 text-center font-mono text-sm tabular-nums transition-colors",
              "bg-transparent outline-none",
              isCustom
                ? "border-primary/40 text-primary dark:border-[#2DD4A8]/40 dark:text-[#2DD4A8]"
                : "border-border text-text-primary dark:border-[#2E2E36] dark:text-[#EDEDEF]",
              "focus-visible:border-primary dark:focus-visible:border-[#2DD4A8]"
            )}
            aria-label="Custom focus duration in minutes"
          />
        </div>
        <div className="flex-1">
          <label className="mb-1 block text-[10px] text-text-muted dark:text-[#9CA3AF]">
            Break (min)
          </label>
          <input
            type="number"
            min="1"
            max="60"
            value={customBreak}
            onChange={(e) => setCustomBreak(e.target.value)}
            onBlur={applyCustom}
            onKeyDown={(e) => { if (e.key === "Enter") applyCustom(); }}
            className={clsx(
              "w-full rounded-lg border px-3 py-1.5 text-center font-mono text-sm tabular-nums transition-colors",
              "bg-transparent outline-none",
              isCustom
                ? "border-primary/40 text-primary dark:border-[#2DD4A8]/40 dark:text-[#2DD4A8]"
                : "border-border text-text-primary dark:border-[#2E2E36] dark:text-[#EDEDEF]",
              "focus-visible:border-primary dark:focus-visible:border-[#2DD4A8]"
            )}
            aria-label="Custom break duration in minutes"
          />
        </div>
      </div>
    </div>
  );
}

export default PomodoroTimer;
