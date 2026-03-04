import { create } from "zustand";

const GOAL_KEY = "focusdrift-daily-goal";
const DEFAULT_GOAL = 60; // 60 minutes

interface GoalState {
  dailyGoalMinutes: number;
  setDailyGoal: (minutes: number) => void;
}

function loadGoal(): number {
  try {
    const stored = localStorage.getItem(GOAL_KEY);
    if (!stored) return DEFAULT_GOAL;
    const parsed = parseInt(stored, 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : DEFAULT_GOAL;
  } catch {
    return DEFAULT_GOAL;
  }
}

export const useGoalStore = create<GoalState>((set) => ({
  dailyGoalMinutes: loadGoal(),
  setDailyGoal: (minutes: number) => {
    const clamped = Math.max(5, Math.min(480, minutes));
    localStorage.setItem(GOAL_KEY, String(clamped));
    set({ dailyGoalMinutes: clamped });
  },
}));
