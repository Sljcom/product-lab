import { useEffect, useRef, useCallback } from "react";
import { create } from "zustand";
import { useMixerStore } from "@/stores/mixerStore";
import { useStatsStore } from "@/stores/statsStore";
import { SOUND_CATALOG } from "@/lib/sounds";

interface SessionTimerState {
  elapsedSeconds: number;
  isActive: boolean;
  tick: () => void;
  reset: () => void;
  setActive: (active: boolean) => void;
}

export const useSessionTimerStore = create<SessionTimerState>((set) => ({
  elapsedSeconds: 0,
  isActive: false,
  tick: () => set((s) => ({ elapsedSeconds: s.elapsedSeconds + 1 })),
  reset: () => set({ elapsedSeconds: 0 }),
  setActive: (active) => set({ isActive: active }),
}));

const STATS_FLUSH_INTERVAL_SEC = 300; // 5 minutes

/**
 * Tracks how long sounds have been playing in the current session.
 * Automatically starts/stops when sounds are toggled.
 * Flushes accumulated time to the stats store every 5 minutes.
 */
export function useSessionTimer() {
  const tick = useSessionTimerStore((s) => s.tick);
  const reset = useSessionTimerStore((s) => s.reset);
  const setActive = useSessionTimerStore((s) => s.setActive);
  const isActive = useSessionTimerStore((s) => s.isActive);
  const recordSoundUsage = useStatsStore((s) => s.recordSoundUsage);
  const lastFlushRef = useRef(0);

  const getActiveSoundIds = useCallback(() => {
    const sounds = useMixerStore.getState().sounds;
    const binaural = useMixerStore.getState().binaural;
    const ids: string[] = [];
    for (const sound of SOUND_CATALOG) {
      const state = sounds[sound.id];
      if (state?.active) {
        ids.push(sound.id);
      }
    }
    if (binaural.active) {
      ids.push(`binaural-${binaural.preset}`);
    }
    return ids;
  }, []);

  // Watch mixer state for active sounds
  useEffect(() => {
    const unsub = useMixerStore.subscribe((state) => {
      const hasActive =
        Object.values(state.sounds).some((s) => s.active) ||
        state.binaural.active;

      const wasActive = useSessionTimerStore.getState().isActive;

      if (hasActive && !wasActive) {
        // Sounds just started — begin tracking
        setActive(true);
      } else if (!hasActive && wasActive) {
        // All sounds stopped — flush remaining time and reset
        const elapsed = useSessionTimerStore.getState().elapsedSeconds;
        const unflushed = elapsed - lastFlushRef.current;
        if (unflushed > 0) {
          const minutes = Math.round(unflushed / 60);
          if (minutes > 0) {
            const ids = getActiveSoundIds();
            if (ids.length > 0) {
              recordSoundUsage(ids, minutes);
            }
          }
        }
        lastFlushRef.current = 0;
        reset();
        setActive(false);
      }
    });

    return unsub;
  }, [setActive, reset, recordSoundUsage, getActiveSoundIds]);

  // Tick every second when active
  useEffect(() => {
    if (!isActive) return undefined;

    const interval = setInterval(() => {
      tick();

      // Flush to stats every 5 minutes
      const elapsed = useSessionTimerStore.getState().elapsedSeconds;
      const secSinceFlush = elapsed - lastFlushRef.current;
      if (secSinceFlush >= STATS_FLUSH_INTERVAL_SEC) {
        const minutes = Math.round(secSinceFlush / 60);
        if (minutes > 0) {
          const ids = getActiveSoundIds();
          if (ids.length > 0) {
            recordSoundUsage(ids, minutes);
          }
        }
        lastFlushRef.current = elapsed;
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, tick, recordSoundUsage, getActiveSoundIds]);
}

export function formatElapsed(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) {
    return `${h}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  }
  return `${m}:${s.toString().padStart(2, "0")}`;
}
