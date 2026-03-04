import { create } from "zustand";
import type { Score } from "@/types/game";
import type { PlayerScore } from "@/types/player";

interface GameState {
  scores: Score[];
  playerScores: PlayerScore[];
  currentRound: number;
  undoStack: Score[];
  isGameOver: boolean;
  setScores: (scores: Score[]) => void;
  addScore: (score: Score) => void;
  setPlayerScores: (playerScores: PlayerScore[]) => void;
  setCurrentRound: (round: number) => void;
  pushUndo: (score: Score) => void;
  popUndo: () => Score | undefined;
  setGameOver: (over: boolean) => void;
  reset: () => void;
}

export const useGameStore = create<GameState>((set, get) => ({
  scores: [],
  playerScores: [],
  currentRound: 1,
  undoStack: [],
  isGameOver: false,
  setScores: (scores) => set({ scores }),
  addScore: (score) => set((state) => ({ scores: [...state.scores, score] })),
  setPlayerScores: (playerScores) => set({ playerScores }),
  setCurrentRound: (currentRound) => set({ currentRound }),
  pushUndo: (score) =>
    set((state) => ({ undoStack: [...state.undoStack, score] })),
  popUndo: () => {
    const stack = get().undoStack;
    const last = stack[stack.length - 1];
    if (last) {
      set({ undoStack: stack.slice(0, -1) });
    }
    return last;
  },
  setGameOver: (isGameOver) => set({ isGameOver }),
  reset: () =>
    set({
      scores: [],
      playerScores: [],
      currentRound: 1,
      undoStack: [],
      isGameOver: false,
    }),
}));
