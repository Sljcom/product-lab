import { useState, useEffect, useRef, useCallback } from "react";
import { useMixerStore } from "@/stores/mixerStore";

const FADE_DURATION_MS = 10_000; // 10 second fade out
const FADE_STEPS = 50;

interface SleepTimerState {
  /** Remaining seconds, 0 when inactive */
  remaining: number;
  /** Whether the sleep timer is actively counting down */
  active: boolean;
  /** Start the sleep timer with a duration in minutes */
  start: (minutes: number) => void;
  /** Cancel the sleep timer */
  cancel: () => void;
}

export function useSleepTimer(): SleepTimerState {
  const [remaining, setRemaining] = useState(0);
  const [active, setActive] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const fadeRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const cleanup = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (fadeRef.current) {
      clearInterval(fadeRef.current);
      fadeRef.current = null;
    }
  }, []);

  const fadeOutAndStop = useCallback(() => {
    const store = useMixerStore.getState();
    const startVolume = store.masterVolume;
    if (startVolume === 0) {
      store.stopAll();
      return;
    }

    let step = 0;
    const stepInterval = FADE_DURATION_MS / FADE_STEPS;
    const volumeDecrement = startVolume / FADE_STEPS;

    fadeRef.current = setInterval(() => {
      step++;
      const newVolume = Math.max(0, startVolume - volumeDecrement * step);
      useMixerStore.getState().setMasterVolume(newVolume);

      if (step >= FADE_STEPS) {
        if (fadeRef.current) clearInterval(fadeRef.current);
        fadeRef.current = null;
        useMixerStore.getState().setMasterVolume(0);
        useMixerStore.getState().stopAll();
        // Restore volume for next session so it's not stuck at 0
        setTimeout(() => {
          useMixerStore.getState().setMasterVolume(startVolume);
        }, 500);
      }
    }, stepInterval);
  }, []);

  const start = useCallback(
    (minutes: number) => {
      cleanup();
      const totalSeconds = minutes * 60;
      setRemaining(totalSeconds);
      setActive(true);

      intervalRef.current = setInterval(() => {
        setRemaining((prev) => {
          if (prev <= 1) {
            cleanup();
            setActive(false);
            fadeOutAndStop();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    },
    [cleanup, fadeOutAndStop]
  );

  const cancel = useCallback(() => {
    cleanup();
    setRemaining(0);
    setActive(false);
  }, [cleanup]);

  // Cleanup on unmount
  useEffect(() => {
    return () => cleanup();
  }, [cleanup]);

  return { remaining, active, start, cancel };
}
