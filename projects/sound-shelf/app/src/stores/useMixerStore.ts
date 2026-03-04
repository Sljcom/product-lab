import { create } from "zustand";
import type { ActiveSound } from "@/types/audio";

interface MixerState {
  activeSounds: Record<string, ActiveSound>; // soundId → ActiveSound
  isMasterPlaying: boolean;
  addSound: (soundId: string, volume?: number) => void;
  removeSound: (soundId: string) => void;
  setVolume: (soundId: string, volume: number) => void;
  toggleMaster: () => void;
  loadShelf: (sounds: Array<{ id: string; volume: number }>) => void;
  clearAll: () => void;
}

export const useMixerStore = create<MixerState>((set) => ({
  activeSounds: {},
  isMasterPlaying: false,

  addSound: (soundId, volume = 0.6) =>
    set((state) => ({
      activeSounds: {
        ...state.activeSounds,
        [soundId]: { soundId, volume, isPlaying: true },
      },
      isMasterPlaying: true,
    })),

  removeSound: (soundId) =>
    set((state) => {
      const next = { ...state.activeSounds };
      delete next[soundId];
      return {
        activeSounds: next,
        isMasterPlaying: Object.keys(next).length > 0,
      };
    }),

  setVolume: (soundId, volume) =>
    set((state) => ({
      activeSounds: {
        ...state.activeSounds,
        [soundId]: { ...state.activeSounds[soundId]!, volume },
      },
    })),

  toggleMaster: () =>
    set((state) => ({ isMasterPlaying: !state.isMasterPlaying })),

  loadShelf: (sounds) =>
    set(() => ({
      activeSounds: Object.fromEntries(
        sounds.map(({ id, volume }) => [
          id,
          { soundId: id, volume, isPlaying: true },
        ])
      ),
      isMasterPlaying: sounds.length > 0,
    })),

  clearAll: () => set({ activeSounds: {}, isMasterPlaying: false }),
}));
