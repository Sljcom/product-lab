import { create } from 'zustand';
import type { HabitCategory } from '@/types/habit.types';

interface OnboardingState {
  step: 1 | 2 | 3;
  habitName: string;
  habitCategory: HabitCategory;
  quitDate: string;
  dailyCostUsd: number | null;
  username: string;

  setStep: (step: 1 | 2 | 3) => void;
  setHabitName: (name: string) => void;
  setHabitCategory: (category: HabitCategory) => void;
  setQuitDate: (date: string) => void;
  setDailyCostUsd: (cost: number | null) => void;
  setUsername: (username: string) => void;
  reset: () => void;
}

const today = new Date().toISOString().split('T')[0] ?? new Date().toDateString();

export const useOnboardingStore = create<OnboardingState>((set) => ({
  step: 1,
  habitName: '',
  habitCategory: 'other',
  quitDate: today,
  dailyCostUsd: null,
  username: '',

  setStep: (step) => set({ step }),
  setHabitName: (habitName) => set({ habitName }),
  setHabitCategory: (habitCategory) => set({ habitCategory }),
  setQuitDate: (quitDate) => set({ quitDate }),
  setDailyCostUsd: (dailyCostUsd) => set({ dailyCostUsd }),
  setUsername: (username) => set({ username }),
  reset: () =>
    set({
      step: 1,
      habitName: '',
      habitCategory: 'other',
      quitDate: today,
      dailyCostUsd: null,
      username: '',
    }),
}));
