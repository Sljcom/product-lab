import { create } from "zustand";
import type { Player } from "@/types/player";

interface PlayerState {
  currentPlayer: Player | null;
  players: Player[];
  setCurrentPlayer: (player: Player | null) => void;
  setPlayers: (players: Player[]) => void;
  addPlayer: (player: Player) => void;
  removePlayer: (playerId: string) => void;
  updatePlayer: (playerId: string, updates: Partial<Player>) => void;
  reset: () => void;
}

export const usePlayerStore = create<PlayerState>((set) => ({
  currentPlayer: null,
  players: [],
  setCurrentPlayer: (currentPlayer) => set({ currentPlayer }),
  setPlayers: (players) => set({ players }),
  addPlayer: (player) =>
    set((state) => {
      const exists = state.players.some((p) => p.id === player.id);
      if (exists) {
        return {
          players: state.players.map((p) =>
            p.id === player.id ? player : p
          ),
        };
      }
      return { players: [...state.players, player] };
    }),
  removePlayer: (playerId) =>
    set((state) => ({
      players: state.players.filter((p) => p.id !== playerId),
    })),
  updatePlayer: (playerId, updates) =>
    set((state) => ({
      players: state.players.map((p) =>
        p.id === playerId ? { ...p, ...updates } : p
      ),
    })),
  reset: () => set({ currentPlayer: null, players: [] }),
}));
