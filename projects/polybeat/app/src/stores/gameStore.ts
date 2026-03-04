import { create } from "zustand";
import type { Difficulty, GameScore } from "@/types/game.ts";

interface GameState {
  difficulty: Difficulty;
  volume: number;
  lastScore: GameScore | null;
  lastSeed: number | null;
  setDifficulty: (d: Difficulty) => void;
  setVolume: (v: number) => void;
  setLastResult: (score: GameScore, seed: number) => void;
  clearLastResult: () => void;
}

export const useGameStore = create<GameState>((set) => ({
  difficulty: "medium",
  volume: 0.7,
  lastScore: null,
  lastSeed: null,
  setDifficulty: (difficulty) => set({ difficulty }),
  setVolume: (volume) => set({ volume }),
  setLastResult: (lastScore, lastSeed) => set({ lastScore, lastSeed }),
  clearLastResult: () => set({ lastScore: null, lastSeed: null }),
}));
