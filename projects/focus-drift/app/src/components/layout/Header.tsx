import { Link, useLocation } from "react-router-dom";
import { useState, useCallback, useMemo } from "react";
import { Save, Square, Share2, Check, BarChart3, Play, Pause, Timer, Undo2, Flame } from "lucide-react";
import clsx from "clsx";
import Logo from "@/components/illustrations/Logo";
import ThemeToggle from "@/components/ui/ThemeToggle";
import LoadMenu from "@/components/saves/LoadMenu";
import SaveDialog from "@/components/saves/SaveDialog";
import { useMixerStore } from "@/stores/mixerStore";
import { usePomodoroStore } from "@/stores/pomodoroStore";
import { useStatsStore } from "@/stores/statsStore";
import { useSessionTimerStore, formatElapsed } from "@/hooks/useSessionTimer";
import { buildShareUrl } from "@/lib/shareUrl";
import type { ThemeMode } from "@/types";

function formatTimerCompact(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

interface HeaderProps {
  themeMode: ThemeMode;
  onToggleTheme: () => void;
}

function Header({ themeMode, onToggleTheme }: HeaderProps) {
  const [saveOpen, setSaveOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const location = useLocation();
  const isMixer = location.pathname === "/mix";
  const stopAll = useMixerStore((s) => s.stopAll);
  const undoMix = useMixerStore((s) => s.undoMix);
  const canUndo = useMixerStore((s) => s.mixHistory.length > 0);
  const sounds = useMixerStore((s) => s.sounds);
  const masterVolume = useMixerStore((s) => s.masterVolume);
  const binaural = useMixerStore((s) => s.binaural);

  // Pomodoro timer state for mini indicator
  const timerRunning = usePomodoroStore((s) => s.running);
  const timerRemaining = usePomodoroStore((s) => s.remaining);
  const timerMode = usePomodoroStore((s) => s.mode);
  const timerProgress = usePomodoroStore((s) => s.progress);
  const timerStart = usePomodoroStore((s) => s.start);
  const timerPause = usePomodoroStore((s) => s.pause);

  // Show mini timer when it's actively running or paused mid-countdown (not at full duration)
  const timerWorkDuration = usePomodoroStore((s) => s.workDuration);
  const timerBreakDuration = usePomodoroStore((s) => s.breakDuration);
  const timerIsAtStart = timerMode === "work"
    ? timerRemaining === timerWorkDuration
    : timerRemaining === timerBreakDuration;
  const showMiniTimer = timerRunning || (!timerIsAtStart && timerProgress > 0);

  // Session elapsed timer
  const sessionElapsed = useSessionTimerStore((s) => s.elapsedSeconds);
  const sessionActive = useSessionTimerStore((s) => s.isActive);

  const hasActiveSounds = Object.values(sounds).some((s) => s.active) || binaural.active;

  // Focus streak and today's stats for the header badge
  const currentStreak = useStatsStore((s) => s.currentStreak);
  const dailyStats = useStatsStore((s) => s.dailyStats);
  const todayFocusMinutes = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    const todayData = dailyStats.find((d) => d.date === today);
    return todayData?.focusMinutes ?? 0;
  }, [dailyStats]);

  const handleShare = useCallback(async () => {
    const url = buildShareUrl(sounds, masterVolume, binaural);
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const input = document.createElement("input");
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [sounds, masterVolume, binaural]);

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-border bg-cream/80 backdrop-blur-md dark:border-[#2E2E36] dark:bg-[#141418]/80">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <Link to="/" className="flex items-center">
            <Logo className="h-8" />
          </Link>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Mini Pomodoro timer indicator */}
            {showMiniTimer && (
              <Link
                to="/mix"
                className={clsx(
                  "group flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 transition-all",
                  timerMode === "work"
                    ? "border-primary/30 bg-primary/5 hover:border-primary/50 hover:bg-primary/10 dark:border-[#2DD4A8]/30 dark:bg-[#2DD4A8]/5 dark:hover:border-[#2DD4A8]/50 dark:hover:bg-[#2DD4A8]/10"
                    : "border-secondary/30 bg-secondary/5 hover:border-secondary/50 hover:bg-secondary/10 dark:border-[#F0C75E]/30 dark:bg-[#F0C75E]/5 dark:hover:border-[#F0C75E]/50 dark:hover:bg-[#F0C75E]/10"
                )}
                aria-label={`${timerMode === "work" ? "Focus" : "Break"} timer: ${formatTimerCompact(timerRemaining)} remaining. Click to go to mixer.`}
              >
                {/* Mini progress ring */}
                <svg className="size-5 -rotate-90" viewBox="0 0 20 20" aria-hidden="true">
                  <circle
                    cx="10"
                    cy="10"
                    r="8"
                    fill="none"
                    strokeWidth="2"
                    className={clsx(
                      timerMode === "work"
                        ? "stroke-primary/15 dark:stroke-[#2DD4A8]/15"
                        : "stroke-secondary/15 dark:stroke-[#F0C75E]/15"
                    )}
                  />
                  <circle
                    cx="10"
                    cy="10"
                    r="8"
                    fill="none"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray={2 * Math.PI * 8}
                    strokeDashoffset={2 * Math.PI * 8 * (1 - timerProgress)}
                    className={clsx(
                      "transition-[stroke-dashoffset] duration-1000 ease-linear",
                      timerMode === "work"
                        ? "stroke-primary dark:stroke-[#2DD4A8]"
                        : "stroke-secondary dark:stroke-[#F0C75E]"
                    )}
                  />
                </svg>
                <span
                  className={clsx(
                    "font-mono text-xs font-semibold tabular-nums",
                    timerMode === "work"
                      ? "text-primary dark:text-[#2DD4A8]"
                      : "text-secondary dark:text-[#F0C75E]"
                  )}
                >
                  {formatTimerCompact(timerRemaining)}
                </span>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (timerRunning) {
                      timerPause();
                    } else {
                      timerStart();
                    }
                  }}
                  className={clsx(
                    "flex size-5 items-center justify-center rounded-full transition-colors",
                    timerMode === "work"
                      ? "text-primary hover:bg-primary/15 dark:text-[#2DD4A8] dark:hover:bg-[#2DD4A8]/15"
                      : "text-secondary hover:bg-secondary/15 dark:text-[#F0C75E] dark:hover:bg-[#F0C75E]/15"
                  )}
                  aria-label={timerRunning ? "Pause timer" : "Resume timer"}
                >
                  {timerRunning ? (
                    <Pause className="size-3" />
                  ) : (
                    <Play className="ml-px size-3" />
                  )}
                </button>
              </Link>
            )}
            {/* Session elapsed timer — shows when sounds are active and Pomodoro isn't running */}
            {sessionActive && !showMiniTimer && (
              <div
                className="flex items-center gap-1.5 rounded-lg border border-accent/20 bg-accent/5 px-2.5 py-1.5 dark:border-[#A89FD4]/20 dark:bg-[#A89FD4]/5"
                aria-label={`Session time: ${formatElapsed(sessionElapsed)}`}
                title="Free-form session time"
              >
                <Timer className="size-3.5 text-accent dark:text-[#A89FD4]" />
                <span className="font-mono text-xs font-semibold tabular-nums text-accent dark:text-[#A89FD4]">
                  {formatElapsed(sessionElapsed)}
                </span>
              </div>
            )}
            {isMixer && (
              <>
                {canUndo && (
                  <button
                    onClick={undoMix}
                    className="flex items-center gap-1.5 rounded-lg border border-border px-2 py-2 text-sm text-text-secondary transition-colors hover:bg-surface-hover sm:px-3 dark:border-[#2E2E36] dark:text-[#9CA3AF] dark:hover:bg-[#28282F]"
                    aria-label="Undo last mix change (Ctrl+Z)"
                    title="Undo (Ctrl+Z)"
                  >
                    <Undo2 className="size-3.5" />
                    <span className="hidden sm:inline">Undo</span>
                  </button>
                )}
                <button
                  onClick={stopAll}
                  className="flex items-center gap-1.5 rounded-lg border border-border px-2 py-2 text-sm text-text-secondary transition-colors hover:bg-surface-hover sm:px-3 dark:border-[#2E2E36] dark:text-[#9CA3AF] dark:hover:bg-[#28282F]"
                  aria-label="Stop all sounds"
                >
                  <Square className="size-3.5" />
                  <span className="hidden sm:inline">Stop</span>
                </button>
                <LoadMenu />
                <button
                  onClick={handleShare}
                  disabled={!hasActiveSounds}
                  className="flex items-center gap-1.5 rounded-lg border border-border px-2 py-2 text-sm text-text-secondary transition-colors hover:bg-surface-hover disabled:cursor-not-allowed disabled:opacity-40 sm:px-3 dark:border-[#2E2E36] dark:text-[#9CA3AF] dark:hover:bg-[#28282F]"
                  aria-label={copied ? "Link copied" : "Share mix via URL"}
                >
                  {copied ? (
                    <Check className="size-3.5 text-success dark:text-[#5DDBA8]" />
                  ) : (
                    <Share2 className="size-3.5" />
                  )}
                  <span className="hidden sm:inline">{copied ? "Copied!" : "Share"}</span>
                </button>
                <button
                  onClick={() => setSaveOpen(true)}
                  className="flex items-center gap-1.5 rounded-lg bg-primary px-2 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-hover sm:px-3 dark:bg-[#2DD4A8] dark:text-[#141418] dark:hover:bg-[#25B890]"
                  aria-label="Save current mix"
                >
                  <Save className="size-3.5" />
                  <span className="hidden sm:inline">Save</span>
                </button>
              </>
            )}
            <Link
              to="/stats"
              className="flex items-center gap-1.5 rounded-lg border border-border px-2 py-2 text-sm text-text-secondary transition-colors hover:bg-surface-hover sm:px-3 dark:border-[#2E2E36] dark:text-[#9CA3AF] dark:hover:bg-[#28282F]"
              aria-label={`Focus stats${currentStreak > 0 ? `. ${currentStreak} day streak` : ""}${todayFocusMinutes > 0 ? `. ${todayFocusMinutes} minutes today` : ""}`}
            >
              {currentStreak > 0 ? (
                <span className="flex items-center gap-0.5">
                  <Flame className="size-3.5 text-secondary dark:text-[#F0C75E]" />
                  <span className="font-mono text-[11px] font-bold tabular-nums text-secondary dark:text-[#F0C75E]">
                    {currentStreak}
                  </span>
                </span>
              ) : (
                <BarChart3 className="size-3.5" />
              )}
              <span className="hidden sm:inline">
                {todayFocusMinutes > 0
                  ? todayFocusMinutes < 60
                    ? `${todayFocusMinutes}m`
                    : `${Math.floor(todayFocusMinutes / 60)}h${todayFocusMinutes % 60 > 0 ? ` ${todayFocusMinutes % 60}m` : ""}`
                  : "Stats"}
              </span>
            </Link>
            <ThemeToggle themeMode={themeMode} onToggle={onToggleTheme} />
          </div>
        </div>
      </header>
      <SaveDialog open={saveOpen} onClose={() => setSaveOpen(false)} />
    </>
  );
}

export default Header;
