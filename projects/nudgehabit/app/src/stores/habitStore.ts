import { create } from "zustand";
import type { Habit, HabitEntry, GraceDay, MoodEntry } from "@/types/habit";
import * as db from "@/lib/db";
import { today } from "@/lib/dates";
import { GRACE_DAY_LIMIT } from "@/lib/constants";

interface HabitState {
  habits: Habit[];
  entries: HabitEntry[];
  graceDays: GraceDay[];
  moodEntries: MoodEntry[];
  isLoaded: boolean;

  loadAll: () => Promise<void>;
  addHabit: (habit: Habit) => Promise<void>;
  updateHabit: (habit: Habit) => Promise<void>;
  removeHabit: (id: string) => Promise<void>;
  archiveHabit: (id: string) => Promise<void>;
  reorderHabits: (habits: Habit[]) => Promise<void>;

  toggleEntry: (habitId: string, date: string) => Promise<void>;

  addGraceDay: (date: string) => Promise<boolean>;
  removeGraceDay: (id: string) => Promise<void>;
  getGraceDayCount30: () => number;

  addMoodEntry: (date: string, rating: 1 | 2 | 3 | 4 | 5) => Promise<void>;
}

export const useHabitStore = create<HabitState>((set, get) => ({
  habits: [],
  entries: [],
  graceDays: [],
  moodEntries: [],
  isLoaded: false,

  loadAll: async () => {
    const [habits, entries, graceDays, moodEntries] = await Promise.all([
      db.getAllHabits(),
      db.getAllEntries(),
      db.getAllGraceDays(),
      db.getAllMoodEntries(),
    ]);
    set({ habits, entries, graceDays, moodEntries, isLoaded: true });
  },

  addHabit: async (habit) => {
    await db.putHabit(habit);
    set((state) => ({ habits: [...state.habits, habit] }));
  },

  updateHabit: async (habit) => {
    await db.putHabit(habit);
    set((state) => ({
      habits: state.habits.map((h) => (h.id === habit.id ? habit : h)),
    }));
  },

  removeHabit: async (id) => {
    await db.deleteHabit(id);
    set((state) => ({
      habits: state.habits.filter((h) => h.id !== id),
      entries: state.entries.filter((e) => e.habitId !== id),
    }));
  },

  archiveHabit: async (id) => {
    const habit = get().habits.find((h) => h.id === id);
    if (!habit) return;
    const archived = { ...habit, archivedAt: new Date().toISOString() };
    await db.putHabit(archived);
    set((state) => ({
      habits: state.habits.map((h) => (h.id === id ? archived : h)),
    }));
  },

  reorderHabits: async (habits) => {
    const reordered = habits.map((h, i) => ({ ...h, order: i }));
    await Promise.all(reordered.map((h) => db.putHabit(h)));
    set({ habits: reordered });
  },

  toggleEntry: async (habitId, date) => {
    const existing = get().entries.find(
      (e) => e.habitId === habitId && e.date === date,
    );

    if (existing?.completed) {
      await db.deleteEntry(existing.id);
      set((state) => ({
        entries: state.entries.filter((e) => e.id !== existing.id),
      }));
    } else {
      const entry: HabitEntry = {
        id: existing?.id ?? crypto.randomUUID(),
        habitId,
        date,
        completed: true,
        completedAt: new Date().toISOString(),
      };
      await db.putEntry(entry);
      set((state) => ({
        entries: existing
          ? state.entries.map((e) => (e.id === existing.id ? entry : e))
          : [...state.entries, entry],
      }));
    }
  },

  addGraceDay: async (date) => {
    const count = get().getGraceDayCount30();
    if (count >= GRACE_DAY_LIMIT) return false;

    const existing = get().graceDays.find((g) => g.date === date);
    if (existing) return false;

    const graceDay: GraceDay = {
      id: crypto.randomUUID(),
      date,
      createdAt: new Date().toISOString(),
    };
    await db.putGraceDay(graceDay);
    set((state) => ({ graceDays: [...state.graceDays, graceDay] }));
    return true;
  },

  removeGraceDay: async (id) => {
    await db.deleteGraceDay(id);
    set((state) => ({
      graceDays: state.graceDays.filter((g) => g.id !== id),
    }));
  },

  getGraceDayCount30: () => {
    const now = today();
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const cutoff = thirtyDaysAgo.toISOString().slice(0, 10);
    return get().graceDays.filter((g) => g.date >= cutoff && g.date <= now).length;
  },

  addMoodEntry: async (date, rating) => {
    const existing = get().moodEntries.find((m) => m.date === date);
    const entry: MoodEntry = {
      id: existing?.id ?? crypto.randomUUID(),
      date,
      rating,
      createdAt: new Date().toISOString(),
    };
    await db.putMoodEntry(entry);
    set((state) => ({
      moodEntries: existing
        ? state.moodEntries.map((m) => (m.id === existing.id ? entry : m))
        : [...state.moodEntries, entry],
    }));
  },
}));
