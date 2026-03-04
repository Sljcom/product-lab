import { useEffect } from "react";
import { useMixerStore } from "@/stores/mixerStore";
import { usePomodoroStore } from "@/stores/pomodoroStore";
import { SOUND_CATALOG } from "@/lib/sounds";

const BASE_TITLE = "FocusDrift";

function formatTimerCompact(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function useDocumentTitle() {
  const sounds = useMixerStore((s) => s.sounds);
  const binaural = useMixerStore((s) => s.binaural);
  const pausedSnapshot = useMixerStore((s) => s.pausedSnapshot);
  const timerRunning = usePomodoroStore((s) => s.running);
  const timerRemaining = usePomodoroStore((s) => s.remaining);
  const timerMode = usePomodoroStore((s) => s.mode);
  const timerWorkDuration = usePomodoroStore((s) => s.workDuration);
  const timerBreakDuration = usePomodoroStore((s) => s.breakDuration);

  useEffect(() => {
    const activeSoundNames = SOUND_CATALOG
      .filter((s) => sounds[s.id]?.active)
      .map((s) => s.name);
    const hasActiveSounds = activeSoundNames.length > 0 || binaural.active;
    const isPaused = !hasActiveSounds && pausedSnapshot !== null;

    // Timer takes priority when actively counting down
    const timerIsAtStart = timerMode === "work"
      ? timerRemaining === timerWorkDuration
      : timerRemaining === timerBreakDuration;
    const showTimer = timerRunning || (!timerIsAtStart && timerRemaining > 0);

    if (showTimer) {
      const modeLabel = timerMode === "work" ? "Focus" : "Break";
      document.title = `${modeLabel} ${formatTimerCompact(timerRemaining)} | ${BASE_TITLE}`;
      return;
    }

    if (isPaused) {
      document.title = `Paused | ${BASE_TITLE}`;
      return;
    }

    if (hasActiveSounds) {
      const parts: string[] = [];

      // Show up to 3 sound names, then "+ N more"
      const maxShown = 3;
      const shown = activeSoundNames.slice(0, maxShown);
      parts.push(...shown);

      const remaining = activeSoundNames.length - maxShown;
      if (remaining > 0) {
        parts.push(`+${remaining} more`);
      }

      if (binaural.active && activeSoundNames.length === 0) {
        parts.push(`Binaural ${binaural.preset.charAt(0).toUpperCase() + binaural.preset.slice(1)}`);
      }

      document.title = `${parts.join(", ")} | ${BASE_TITLE}`;
      return;
    }

    document.title = BASE_TITLE;
  }, [sounds, binaural, pausedSnapshot, timerRunning, timerRemaining, timerMode, timerWorkDuration, timerBreakDuration]);

  // Restore title on unmount
  useEffect(() => {
    return () => {
      document.title = BASE_TITLE;
    };
  }, []);
}
