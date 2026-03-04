import { create } from "zustand";
import type { TimerMode } from "@/types";
import { useStatsStore } from "@/stores/statsStore";
import { useMixerStore } from "@/stores/mixerStore";
import { toast } from "@/stores/toastStore";

/** Play a pleasant three-tone ascending chime (C5-E5-G5 major triad) */
function playChime() {
  try {
    const ctx = new AudioContext();
    const masterGain = ctx.createGain();
    masterGain.gain.value = 0.25;
    masterGain.connect(ctx.destination);

    const notes = [523.25, 659.25, 783.99]; // C5, E5, G5
    const delays = [0, 0.18, 0.36];
    const duration = 0.6;

    for (let i = 0; i < notes.length; i++) {
      const freq = notes[i];
      const delay = delays[i];
      if (freq === undefined || delay === undefined) continue;

      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = freq;

      const osc2 = ctx.createOscillator();
      osc2.type = "sine";
      osc2.frequency.value = freq * 2;

      const noteGain = ctx.createGain();
      noteGain.gain.setValueAtTime(0, ctx.currentTime + delay);
      noteGain.gain.linearRampToValueAtTime(0.4, ctx.currentTime + delay + 0.02);
      noteGain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + delay + duration);

      const harmGain = ctx.createGain();
      harmGain.gain.setValueAtTime(0, ctx.currentTime + delay);
      harmGain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + delay + 0.02);
      harmGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration * 0.6);

      osc.connect(noteGain);
      noteGain.connect(masterGain);
      osc2.connect(harmGain);
      harmGain.connect(masterGain);

      osc.start(ctx.currentTime + delay);
      osc.stop(ctx.currentTime + delay + duration + 0.05);
      osc2.start(ctx.currentTime + delay);
      osc2.stop(ctx.currentTime + delay + duration + 0.05);
    }

    setTimeout(() => ctx.close(), 1100);
  } catch {
    // Audio context may fail silently
  }
}

/** Send a browser notification when a timer phase completes */
function sendTimerNotification(completedMode: TimerMode, sessionsCompleted: number) {
  if (!("Notification" in window) || Notification.permission !== "granted") return;

  try {
    const title = completedMode === "work"
      ? "Focus session complete!"
      : "Break is over!";
    const body = completedMode === "work"
      ? `Session #${sessionsCompleted} done. Time for a break.`
      : "Ready to focus again?";

    new Notification(title, {
      body,
      icon: "/favicon.svg",
      tag: "focusdrift-timer",
      silent: true,
    });
  } catch {
    // Notifications may fail silently
  }
}

/** Request notification permission on first timer start */
function requestNotificationPermission() {
  if ("Notification" in window && Notification.permission === "default") {
    Notification.requestPermission();
  }
}

interface CelebrationData {
  sessionNumber: number;
  durationSeconds: number;
}

interface PomodoroStore {
  mode: TimerMode;
  running: boolean;
  remaining: number;
  workDuration: number;
  breakDuration: number;
  sessionsCompleted: number;
  progress: number;
  showCelebration: boolean;
  celebrationData: CelebrationData | null;

  start: () => void;
  pause: () => void;
  reset: () => void;
  setWorkDuration: (seconds: number) => void;
  setBreakDuration: (seconds: number) => void;
  tick: () => void;
  dismissCelebration: () => void;
}

export const usePomodoroStore = create<PomodoroStore>((set, get) => ({
  mode: "work",
  running: false,
  remaining: 25 * 60,
  workDuration: 25 * 60,
  breakDuration: 5 * 60,
  sessionsCompleted: 0,
  progress: 0,
  showCelebration: false,
  celebrationData: null,

  start: () => {
    requestNotificationPermission();
    set({ running: true });
  },

  pause: () => {
    set({ running: false });
  },

  reset: () => {
    const state = get();
    set({
      running: false,
      remaining: state.mode === "work" ? state.workDuration : state.breakDuration,
      progress: 0,
    });
  },

  setWorkDuration: (seconds) => {
    const state = get();
    set({
      workDuration: seconds,
      remaining: state.mode === "work" && !state.running ? seconds : state.remaining,
      progress: state.mode === "work" && !state.running ? 0 : state.progress,
    });
  },

  setBreakDuration: (seconds) => {
    const state = get();
    set({
      breakDuration: seconds,
      remaining: state.mode === "break" && !state.running ? seconds : state.remaining,
      progress: state.mode === "break" && !state.running ? 0 : state.progress,
    });
  },

  tick: () => {
    const state = get();
    if (!state.running) return;

    if (state.remaining <= 1) {
      // Timer completed
      playChime();
      const newSessionCount = state.mode === "work"
        ? state.sessionsCompleted + 1
        : state.sessionsCompleted;
      sendTimerNotification(state.mode, newSessionCount);

      // Record stats for completed work sessions
      if (state.mode === "work") {
        const durationMinutes = Math.round(state.workDuration / 60);
        const activeSoundIds = Object.entries(useMixerStore.getState().sounds)
          .filter(([, s]) => s.active)
          .map(([id]) => id);
        useStatsStore.getState().recordSession(durationMinutes, activeSoundIds);
      }

      const nextMode: TimerMode = state.mode === "work" ? "break" : "work";
      const nextRemaining = nextMode === "work" ? state.workDuration : state.breakDuration;

      if (state.mode === "work") {
        toast(`Focus session #${newSessionCount} complete! Time for a break.`);
        // Show celebration overlay for work session completion
        set({
          mode: nextMode,
          remaining: nextRemaining,
          running: false,
          sessionsCompleted: newSessionCount,
          progress: 0,
          showCelebration: true,
          celebrationData: {
            sessionNumber: newSessionCount,
            durationSeconds: state.workDuration,
          },
        });
        return;
      } else {
        toast("Break over — ready to focus again?", "info");
      }

      set({
        mode: nextMode,
        remaining: nextRemaining,
        running: false,
        sessionsCompleted: newSessionCount,
        progress: 0,
      });
    } else {
      const newRemaining = state.remaining - 1;
      const total = state.mode === "work" ? state.workDuration : state.breakDuration;
      set({
        remaining: newRemaining,
        progress: 1 - newRemaining / total,
      });
    }
  },

  dismissCelebration: () => {
    set({ showCelebration: false, celebrationData: null });
  },
}));
