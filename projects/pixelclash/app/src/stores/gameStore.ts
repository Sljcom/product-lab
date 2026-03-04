import { create } from "zustand";
import type { MatchPhase, CanvasGrid } from "@/types/game";
import { createEmptyGrid } from "@/lib/canvas-utils";
import { CANVAS_SIZE } from "@/lib/constants";

interface GameState {
  matchId: string | null;
  phase: MatchPhase;
  prompt: string | null;
  promptCategory: string | null;
  timeRemaining: number;
  playerGrid: CanvasGrid;
  opponentGrid: CanvasGrid | null;
  playerVotes: number;
  opponentVotes: number;
  winnerId: string | null;
  isAiOpponent: boolean;
  opponentDisplayName: string | null;
  opponentId: string | null;
  xpGained: number;
  rpChange: number;
  // Actions
  setMatchId: (id: string | null) => void;
  setPhase: (phase: MatchPhase) => void;
  setPrompt: (text: string, category: string) => void;
  setTimeRemaining: (t: number) => void;
  setPlayerGrid: (grid: CanvasGrid) => void;
  setOpponentGrid: (grid: CanvasGrid | null) => void;
  setVotes: (player: number, opponent: number) => void;
  setWinner: (id: string | null) => void;
  setOpponent: (isAi: boolean, displayName: string, opponentId: string | null) => void;
  setRewards: (xp: number, rp: number) => void;
  reset: () => void;
}

const initialState = {
  matchId: null,
  phase: "matchmaking" as MatchPhase,
  prompt: null,
  promptCategory: null,
  timeRemaining: 60,
  playerGrid: createEmptyGrid(),
  opponentGrid: null,
  playerVotes: 0,
  opponentVotes: 0,
  winnerId: null,
  isAiOpponent: false,
  opponentDisplayName: null,
  opponentId: null,
  xpGained: 0,
  rpChange: 0,
};

export const useGameStore = create<GameState>((set) => ({
  ...initialState,
  setMatchId: (id) => set({ matchId: id }),
  setPhase: (phase) => set({ phase }),
  setPrompt: (prompt, promptCategory) => set({ prompt, promptCategory }),
  setTimeRemaining: (timeRemaining) => set({ timeRemaining }),
  setPlayerGrid: (playerGrid) => set({ playerGrid }),
  setOpponentGrid: (opponentGrid) => set({ opponentGrid }),
  setVotes: (playerVotes, opponentVotes) => set({ playerVotes, opponentVotes }),
  setWinner: (winnerId) => set({ winnerId }),
  setOpponent: (isAiOpponent, opponentDisplayName, opponentId) =>
    set({ isAiOpponent, opponentDisplayName, opponentId }),
  setRewards: (xpGained, rpChange) => set({ xpGained, rpChange }),
  reset: () => set({ ...initialState, playerGrid: createEmptyGrid() }),
}));

// Selector for canvas size (simple helper)
export const GRID_SIZE = CANVAS_SIZE;
