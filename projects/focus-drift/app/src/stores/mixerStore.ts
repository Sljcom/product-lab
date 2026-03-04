import { create } from "zustand";
import type { SoundState, BinauralConfig, SavedMix, BinauralPreset } from "@/types";
import { BINAURAL_PRESETS } from "@/types";
import { SOUND_CATALOG } from "@/lib/sounds";
import { toast } from "@/stores/toastStore";

const SAVES_KEY = "focusdrift-saves";
const LAST_MIX_KEY = "focusdrift-last-mix";
const FAVORITES_KEY = "focusdrift-favorites";
const LOCKS_KEY = "focusdrift-locks";

function loadSaves(): SavedMix[] {
  try {
    const stored = localStorage.getItem(SAVES_KEY);
    if (!stored) return [];
    return JSON.parse(stored) as SavedMix[];
  } catch {
    return [];
  }
}

function persistSaves(saves: SavedMix[]) {
  localStorage.setItem(SAVES_KEY, JSON.stringify(saves));
}

function persistLastMix(sounds: Record<string, SoundState>, masterVolume: number, binaural: BinauralConfig) {
  localStorage.setItem(LAST_MIX_KEY, JSON.stringify({ sounds, masterVolume, binaural }));
}

function loadLastMix(): { sounds: Record<string, SoundState>; masterVolume: number; binaural: BinauralConfig } | null {
  try {
    const stored = localStorage.getItem(LAST_MIX_KEY);
    if (!stored) return null;
    return JSON.parse(stored) as { sounds: Record<string, SoundState>; masterVolume: number; binaural: BinauralConfig };
  } catch {
    return null;
  }
}

function loadFavorites(): string[] {
  try {
    const stored = localStorage.getItem(FAVORITES_KEY);
    if (!stored) return [];
    return JSON.parse(stored) as string[];
  } catch {
    return [];
  }
}

function persistFavorites(favorites: string[]) {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

function loadLocks(): string[] {
  try {
    const stored = localStorage.getItem(LOCKS_KEY);
    if (!stored) return [];
    return JSON.parse(stored) as string[];
  } catch {
    return [];
  }
}

function persistLocks(locks: string[]) {
  localStorage.setItem(LOCKS_KEY, JSON.stringify(locks));
}

function createDefaultSounds(): Record<string, SoundState> {
  const sounds: Record<string, SoundState> = {};
  for (const sound of SOUND_CATALOG) {
    sounds[sound.id] = { active: false, volume: 0.5 };
  }
  return sounds;
}

interface PausedSnapshot {
  sounds: Record<string, SoundState>;
  binaural: BinauralConfig;
}

interface MixSnapshot {
  sounds: Record<string, SoundState>;
  masterVolume: number;
  binaural: BinauralConfig;
}

const MAX_HISTORY = 10;

interface SoloState {
  soundId: string;
  previousSounds: Record<string, SoundState>;
  previousBinaural: BinauralConfig;
}

interface MixerStore {
  sounds: Record<string, SoundState>;
  masterVolume: number;
  binaural: BinauralConfig;
  savedMixes: SavedMix[];
  pausedSnapshot: PausedSnapshot | null;
  favorites: string[];
  lockedSounds: string[];
  mixHistory: MixSnapshot[];
  soloState: SoloState | null;

  toggleSound: (id: string) => void;
  setSoundVolume: (id: string, volume: number) => void;
  setMasterVolume: (volume: number) => void;
  setBinaural: (config: Partial<BinauralConfig>) => void;
  toggleBinaural: () => void;
  saveMix: (name: string) => void;
  loadMix: (mix: SavedMix) => void;
  deleteMix: (id: string) => void;
  muteAll: () => void;
  stopAll: () => void;
  togglePlayPause: () => void;
  toggleFavorite: (id: string) => void;
  toggleLock: (id: string) => void;
  soloSound: (id: string) => void;
  randomizeMix: () => void;
  loadScenePreset: (sceneSounds: Record<string, number>, sceneBinaural?: { preset: "alpha" | "beta" | "theta" | "delta" }) => void;
  updateMix: (id: string) => void;
  loadSharedMix: (shared: {
    sounds: Record<string, { active: boolean; volume: number }>;
    masterVolume: number;
    binaural: { active: boolean; preset: BinauralPreset } | null;
  }) => void;
  undoMix: () => void;
}

export const useMixerStore = create<MixerStore>((set, get) => {
  const lastMix = loadLastMix();
  const initialSounds = lastMix?.sounds ?? createDefaultSounds();
  const initialMasterVolume = lastMix?.masterVolume ?? 0.7;
  // Default binaural volume to 0.3 if not set (backward compat with old saves)
  const loadedBinaural = lastMix?.binaural;
  const initialBinaural: BinauralConfig = loadedBinaural
    ? { ...loadedBinaural, volume: loadedBinaural.volume ?? 0.3 }
    : { active: false, preset: "alpha", baseFrequency: 200, beatFrequency: 10, volume: 0.3 };

  return {
    sounds: initialSounds,
    masterVolume: initialMasterVolume,
    binaural: initialBinaural,
    savedMixes: loadSaves(),
    pausedSnapshot: null,
    favorites: loadFavorites(),
    lockedSounds: loadLocks(),
    mixHistory: [],
    soloState: null,

    toggleSound: (id) => {
      set((state) => {
        const current = state.sounds[id];
        if (!current) return state;
        const updated = { ...state.sounds, [id]: { ...current, active: !current.active } };
        persistLastMix(updated, state.masterVolume, state.binaural);
        // Clear solo state when manually toggling sounds — the mix has changed
        return { sounds: updated, pausedSnapshot: null, soloState: null };
      });
    },

    setSoundVolume: (id, volume) => {
      set((state) => {
        const current = state.sounds[id];
        if (!current) return state;
        const updated = { ...state.sounds, [id]: { ...current, volume } };
        persistLastMix(updated, state.masterVolume, state.binaural);
        return { sounds: updated };
      });
    },

    setMasterVolume: (volume) => {
      set((state) => {
        persistLastMix(state.sounds, volume, state.binaural);
        return { masterVolume: volume };
      });
    },

    setBinaural: (config) => {
      set((state) => {
        const updated = { ...state.binaural, ...config };
        persistLastMix(state.sounds, state.masterVolume, updated);
        return { binaural: updated };
      });
    },

    toggleBinaural: () => {
      set((state) => {
        const updated = { ...state.binaural, active: !state.binaural.active };
        persistLastMix(state.sounds, state.masterVolume, updated);
        return { binaural: updated };
      });
    },

    saveMix: (name) => {
      const state = get();
      const mix: SavedMix = {
        id: crypto.randomUUID(),
        name,
        sounds: { ...state.sounds },
        binaural: { ...state.binaural },
        masterVolume: state.masterVolume,
        createdAt: new Date().toISOString(),
      };
      const updated = [...state.savedMixes, mix].slice(-5);
      persistSaves(updated);
      set({ savedMixes: updated });
      toast(`Saved "${name}"`);
    },

    loadMix: (mix) => {
      const state = get();
      const snapshot: MixSnapshot = { sounds: { ...state.sounds }, masterVolume: state.masterVolume, binaural: { ...state.binaural } };
      const locks = new Set(state.lockedSounds);

      // Merge: locked sounds keep their current state, unlocked sounds come from the saved mix
      const mergedSounds: Record<string, SoundState> = {};
      for (const sound of SOUND_CATALOG) {
        if (locks.has(sound.id)) {
          mergedSounds[sound.id] = { ...state.sounds[sound.id] ?? { active: false, volume: 0.5 } };
        } else {
          mergedSounds[sound.id] = { ...mix.sounds[sound.id] ?? { active: false, volume: 0.5 } };
        }
      }

      persistLastMix(mergedSounds, mix.masterVolume, mix.binaural);
      set({
        sounds: mergedSounds,
        binaural: { ...mix.binaural },
        masterVolume: mix.masterVolume,
        pausedSnapshot: null,
        soloState: null,
        mixHistory: [...state.mixHistory, snapshot].slice(-MAX_HISTORY),
      });
      toast(`Loaded "${mix.name}"`, "info");
    },

    updateMix: (id) => {
      const state = get();
      const existing = state.savedMixes.find((m) => m.id === id);
      if (!existing) return;
      const updated = state.savedMixes.map((m) =>
        m.id === id
          ? {
              ...m,
              sounds: { ...state.sounds },
              binaural: { ...state.binaural },
              masterVolume: state.masterVolume,
              createdAt: new Date().toISOString(),
            }
          : m
      );
      persistSaves(updated);
      set({ savedMixes: updated });
      toast(`Updated "${existing.name}"`);
    },

    deleteMix: (id) => {
      set((state) => {
        const deleted = state.savedMixes.find((m) => m.id === id);
        const updated = state.savedMixes.filter((m) => m.id !== id);
        persistSaves(updated);
        if (deleted) {
          toast(`Deleted "${deleted.name}"`, "warning");
        }
        return { savedMixes: updated };
      });
    },

    muteAll: () => {
      set((state) => {
        persistLastMix(state.sounds, 0, state.binaural);
        return { masterVolume: 0 };
      });
    },

    stopAll: () => {
      set((state) => {
        const hasActive = Object.values(state.sounds).some((s) => s.active) || state.binaural.active;
        const snapshot: MixSnapshot = { sounds: { ...state.sounds }, masterVolume: state.masterVolume, binaural: { ...state.binaural } };
        const locks = new Set(state.lockedSounds);
        const updated: Record<string, SoundState> = {};
        for (const [id, s] of Object.entries(state.sounds)) {
          // Locked sounds keep playing
          updated[id] = locks.has(id) ? { ...s } : { ...s, active: false };
        }
        const binaural = { ...state.binaural, active: false };
        persistLastMix(updated, state.masterVolume, binaural);
        return {
          sounds: updated,
          binaural,
          pausedSnapshot: null,
          soloState: null,
          mixHistory: hasActive ? [...state.mixHistory, snapshot].slice(-MAX_HISTORY) : state.mixHistory,
        };
      });
    },

    togglePlayPause: () => {
      set((state) => {
        const hasActive = Object.values(state.sounds).some((s) => s.active) || state.binaural.active;

        if (hasActive) {
          // Pause: save current state, deactivate all
          const snapshot: PausedSnapshot = {
            sounds: { ...state.sounds },
            binaural: { ...state.binaural },
          };
          const silenced: Record<string, SoundState> = {};
          for (const [id, s] of Object.entries(state.sounds)) {
            silenced[id] = { ...s, active: false };
          }
          const binaural = { ...state.binaural, active: false };
          persistLastMix(silenced, state.masterVolume, binaural);
          return { sounds: silenced, binaural, pausedSnapshot: snapshot };
        }

        if (state.pausedSnapshot) {
          // Resume: restore from snapshot
          const restored = state.pausedSnapshot;
          persistLastMix(restored.sounds, state.masterVolume, restored.binaural);
          return { sounds: { ...restored.sounds }, binaural: { ...restored.binaural }, pausedSnapshot: null };
        }

        // Nothing to do
        return state;
      });
    },

    toggleFavorite: (id) => {
      set((state) => {
        const isFav = state.favorites.includes(id);
        const updated = isFav
          ? state.favorites.filter((f) => f !== id)
          : [...state.favorites, id];
        persistFavorites(updated);
        return { favorites: updated };
      });
    },

    toggleLock: (id) => {
      set((state) => {
        const isLocked = state.lockedSounds.includes(id);
        const updated = isLocked
          ? state.lockedSounds.filter((l) => l !== id)
          : [...state.lockedSounds, id];
        persistLocks(updated);
        return { lockedSounds: updated };
      });
    },

    soloSound: (id) => {
      set((state) => {
        // If already soloing this sound, un-solo: restore previous mix
        if (state.soloState?.soundId === id) {
          const restored = state.soloState.previousSounds;
          const restoredBinaural = state.soloState.previousBinaural;
          persistLastMix(restored, state.masterVolume, restoredBinaural);
          toast("Solo off — mix restored", "info");
          return { sounds: restored, binaural: restoredBinaural, soloState: null };
        }

        // If soloing a different sound while already in solo mode, switch solo target
        // Restore from original pre-solo state, then solo the new sound
        const baseSounds = state.soloState ? state.soloState.previousSounds : state.sounds;
        const baseBinaural = state.soloState ? state.soloState.previousBinaural : state.binaural;

        // Check if the target sound is active in the base mix
        const targetState = baseSounds[id];
        if (!targetState?.active) {
          // Can't solo an inactive sound — activate it first
          toast("Activate a sound before soloing it", "warning");
          return state;
        }

        // Mute all other sounds, keep only the soloed sound active
        const soloedSounds: Record<string, SoundState> = {};
        for (const sound of SOUND_CATALOG) {
          const base = baseSounds[sound.id] ?? { active: false, volume: 0.5 };
          soloedSounds[sound.id] = sound.id === id
            ? { ...base }
            : { ...base, active: false };
        }

        const soloedBinaural = { ...baseBinaural, active: false };

        persistLastMix(soloedSounds, state.masterVolume, soloedBinaural);

        const soundName = SOUND_CATALOG.find((s) => s.id === id)?.name ?? id;
        toast(`Solo: ${soundName}`, "info");

        return {
          sounds: soloedSounds,
          binaural: soloedBinaural,
          soloState: {
            soundId: id,
            previousSounds: { ...baseSounds },
            previousBinaural: { ...baseBinaural },
          },
          pausedSnapshot: null,
        };
      });
    },

    randomizeMix: () => {
      set((state) => {
        const snapshot: MixSnapshot = { sounds: { ...state.sounds }, masterVolume: state.masterVolume, binaural: { ...state.binaural } };
        const locks = new Set(state.lockedSounds);

        // Pick 2-5 random sounds from different categories for variety
        // Exclude locked sounds from the randomization pool
        const unlocked = SOUND_CATALOG.filter((s) => !locks.has(s.id));
        const shuffled = [...unlocked].sort(() => Math.random() - 0.5);
        const count = 2 + Math.floor(Math.random() * 4); // 2-5 sounds
        const picked = new Set<string>();
        const usedCategories = new Set<string>();

        // First pass: pick one from each category for variety
        for (const sound of shuffled) {
          if (picked.size >= count) break;
          if (!usedCategories.has(sound.category)) {
            picked.add(sound.id);
            usedCategories.add(sound.category);
          }
        }
        // Fill remaining slots if needed
        for (const sound of shuffled) {
          if (picked.size >= count) break;
          if (!picked.has(sound.id)) {
            picked.add(sound.id);
          }
        }

        const newSounds: Record<string, SoundState> = {};
        for (const sound of SOUND_CATALOG) {
          const existing = state.sounds[sound.id];
          // Locked sounds keep their current state untouched
          if (locks.has(sound.id)) {
            newSounds[sound.id] = { ...existing ?? { active: false, volume: 0.5 } };
          } else if (picked.has(sound.id)) {
            // Random volume between 0.25 and 0.75
            const volume = 0.25 + Math.random() * 0.5;
            newSounds[sound.id] = { active: true, volume: Math.round(volume * 100) / 100 };
          } else {
            newSounds[sound.id] = { active: false, volume: existing?.volume ?? 0.5 };
          }
        }

        // 30% chance of adding binaural beats
        const presetKeys: BinauralPreset[] = ["alpha", "beta", "theta", "delta"];
        const addBinaural = Math.random() < 0.3;
        const randomPreset = presetKeys[Math.floor(Math.random() * presetKeys.length)] ?? "alpha";
        const presetConfig = BINAURAL_PRESETS[randomPreset];
        const binaural: BinauralConfig = addBinaural
          ? { active: true, preset: randomPreset, baseFrequency: presetConfig.baseFrequency, beatFrequency: presetConfig.beatFrequency, volume: state.binaural.volume ?? 0.3 }
          : { ...state.binaural, active: false };

        persistLastMix(newSounds, state.masterVolume, binaural);
        const activeCount = Object.values(newSounds).filter((s) => s.active).length;
        const lockCount = locks.size;
        toast(`Random mix: ${activeCount} sounds${addBinaural ? " + binaural" : ""}${lockCount > 0 ? ` (${lockCount} locked)` : ""}`, "info");
        return { sounds: newSounds, binaural, pausedSnapshot: null, soloState: null, mixHistory: [...state.mixHistory, snapshot].slice(-MAX_HISTORY) };
      });
    },

    loadScenePreset: (sceneSounds, sceneBinaural) => {
      set((state) => {
        const snapshot: MixSnapshot = { sounds: { ...state.sounds }, masterVolume: state.masterVolume, binaural: { ...state.binaural } };
        const locks = new Set(state.lockedSounds);
        const newSounds: Record<string, SoundState> = {};
        for (const sound of SOUND_CATALOG) {
          // Locked sounds keep their current state
          if (locks.has(sound.id)) {
            newSounds[sound.id] = { ...state.sounds[sound.id] ?? { active: false, volume: 0.5 } };
          } else {
            const sceneVolume = sceneSounds[sound.id];
            newSounds[sound.id] = {
              active: sceneVolume !== undefined,
              volume: sceneVolume ?? (state.sounds[sound.id]?.volume ?? 0.5),
            };
          }
        }

        const newBinaural: BinauralConfig = sceneBinaural
          ? {
              active: true,
              preset: sceneBinaural.preset,
              baseFrequency: BINAURAL_PRESETS[sceneBinaural.preset].baseFrequency,
              beatFrequency: BINAURAL_PRESETS[sceneBinaural.preset].beatFrequency,
              volume: state.binaural.volume ?? 0.3,
            }
          : { ...state.binaural, active: false };

        persistLastMix(newSounds, state.masterVolume, newBinaural);
        return { sounds: newSounds, binaural: newBinaural, pausedSnapshot: null, soloState: null, mixHistory: [...state.mixHistory, snapshot].slice(-MAX_HISTORY) };
      });
    },

    loadSharedMix: (shared) => {
      set((state) => {
        const snapshot: MixSnapshot = { sounds: { ...state.sounds }, masterVolume: state.masterVolume, binaural: { ...state.binaural } };
        const locks = new Set(state.lockedSounds);
        // Start from default sounds, then overlay shared active sounds
        const newSounds: Record<string, SoundState> = {};
        for (const sound of SOUND_CATALOG) {
          // Locked sounds keep their current state
          if (locks.has(sound.id)) {
            newSounds[sound.id] = { ...state.sounds[sound.id] ?? { active: false, volume: 0.5 } };
            continue;
          }
          const sharedState = shared.sounds[sound.id];
          if (sharedState) {
            newSounds[sound.id] = { active: sharedState.active, volume: sharedState.volume };
          } else {
            // Keep existing volume but deactivate
            const existing = state.sounds[sound.id];
            newSounds[sound.id] = { active: false, volume: existing?.volume ?? 0.5 };
          }
        }

        let binaural: BinauralConfig;
        if (shared.binaural) {
          const presetConfig = BINAURAL_PRESETS[shared.binaural.preset];
          binaural = {
            active: true,
            preset: shared.binaural.preset,
            baseFrequency: presetConfig.baseFrequency,
            beatFrequency: presetConfig.beatFrequency,
            volume: state.binaural.volume ?? 0.3,
          };
        } else {
          binaural = { ...state.binaural, active: false };
        }

        persistLastMix(newSounds, shared.masterVolume, binaural);
        return { sounds: newSounds, binaural, masterVolume: shared.masterVolume, pausedSnapshot: null, soloState: null, mixHistory: [...state.mixHistory, snapshot].slice(-MAX_HISTORY) };
      });
    },

    undoMix: () => {
      set((state) => {
        if (state.mixHistory.length === 0) return state;
        const history = [...state.mixHistory];
        const previous = history.pop();
        if (!previous) return state;
        persistLastMix(previous.sounds, previous.masterVolume, previous.binaural);
        toast("Mix restored", "info");
        return {
          sounds: { ...previous.sounds },
          binaural: { ...previous.binaural },
          masterVolume: previous.masterVolume,
          pausedSnapshot: null,
          mixHistory: history,
        };
      });
    },
  };
});
