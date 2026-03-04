import { create } from "zustand";
import type { HabitEntry } from "@/types/sleep-log";

interface LogFormState {
  date: string;
  sleepQuality: number;
  bedtime: string;
  wakeTime: string;
  wakeUps: number;
  restedness: number;
  habits: HabitEntry[];
  notes: string;
  isSaving: boolean;
  setSleepQuality: (v: number) => void;
  setBedtime: (v: string) => void;
  setWakeTime: (v: string) => void;
  setWakeUps: (v: number) => void;
  setRestedness: (v: number) => void;
  setHabitValue: (habitId: string, value: number | boolean) => void;
  setNotes: (v: string) => void;
  setDate: (v: string) => void;
  setIsSaving: (v: boolean) => void;
  reset: (date: string) => void;
}

export const useLogStore = create<LogFormState>((set) => ({
  date: new Date().toISOString().split("T")[0] ?? "",
  sleepQuality: 5,
  bedtime: "23:00",
  wakeTime: "07:00",
  wakeUps: 0,
  restedness: 5,
  habits: [],
  notes: "",
  isSaving: false,
  setSleepQuality: (v) => set({ sleepQuality: v }),
  setBedtime: (v) => set({ bedtime: v }),
  setWakeTime: (v) => set({ wakeTime: v }),
  setWakeUps: (v) => set({ wakeUps: v }),
  setRestedness: (v) => set({ restedness: v }),
  setHabitValue: (habitId, value) =>
    set((state) => {
      const existing = state.habits.findIndex((h) => h.habitId === habitId);
      const updated = [...state.habits];
      if (existing >= 0) {
        updated[existing] = { habitId, value };
      } else {
        updated.push({ habitId, value });
      }
      return { habits: updated };
    }),
  setNotes: (v) => set({ notes: v }),
  setDate: (v) => set({ date: v }),
  setIsSaving: (v) => set({ isSaving: v }),
  reset: (date) =>
    set({
      date,
      sleepQuality: 5,
      bedtime: "23:00",
      wakeTime: "07:00",
      wakeUps: 0,
      restedness: 5,
      habits: [],
      notes: "",
      isSaving: false,
    }),
}));
