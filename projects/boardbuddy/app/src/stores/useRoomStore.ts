import { create } from "zustand";
import type { Room } from "@/types/room";

interface RoomState {
  room: Room | null;
  isConnected: boolean;
  isLoading: boolean;
  error: string | null;
  setRoom: (room: Room | null) => void;
  updateRoom: (updates: Partial<Room>) => void;
  setConnected: (connected: boolean) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

export const useRoomStore = create<RoomState>((set) => ({
  room: null,
  isConnected: false,
  isLoading: false,
  error: null,
  setRoom: (room) => set({ room, error: null }),
  updateRoom: (updates) =>
    set((state) => ({
      room: state.room ? { ...state.room, ...updates } : null,
    })),
  setConnected: (isConnected) => set({ isConnected }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  reset: () =>
    set({ room: null, isConnected: false, isLoading: false, error: null }),
}));
