import { create } from "zustand";

interface AppState {
  activeSprintId: string | null;
  sessionXP: number;
  showCelebration: boolean;
  celebrationType: "level_up" | "badge" | "sprint_complete" | null;
  celebrationMessage: string;

  setActiveSprintId: (id: string | null) => void;
  addSessionXP: (xp: number) => void;
  resetSessionXP: () => void;
  showCelebrationModal: (
    type: "level_up" | "badge" | "sprint_complete",
    message: string
  ) => void;
  hideCelebration: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  activeSprintId: null,
  sessionXP: 0,
  showCelebration: false,
  celebrationType: null,
  celebrationMessage: "",

  setActiveSprintId: (id) => set({ activeSprintId: id }),
  addSessionXP: (xp) => set((s) => ({ sessionXP: s.sessionXP + xp })),
  resetSessionXP: () => set({ sessionXP: 0 }),
  showCelebrationModal: (type, message) =>
    set({ showCelebration: true, celebrationType: type, celebrationMessage: message }),
  hideCelebration: () =>
    set({ showCelebration: false, celebrationType: null, celebrationMessage: "" }),
}));
