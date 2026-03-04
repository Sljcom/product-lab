import { create } from "zustand";
import { nanoid } from "nanoid";
import type { Pattern, PlaybackState, LocalBeat } from "@/types/beat";
import {
  MAX_STEPS,
  MAX_TRACKS,
  DEFAULT_BPM,
  DEFAULT_KIT_ID,
  MAX_GUEST_SAVES,
  LOCAL_STORAGE_BEATS_KEY,
} from "@/lib/constants";
import { createEmptyPattern } from "@/lib/utils";

interface BeatStore {
  // Current beat state
  pattern: Pattern;
  bpm: number;
  kitId: string;
  playbackState: PlaybackState;
  currentStep: number;
  trackMuted: boolean[];
  trackSolo: number | null;
  masterVolume: number;

  // Saved beats (local storage for guests)
  localBeats: LocalBeat[];

  // Current beat metadata
  currentBeatId: string | null;
  currentBeatName: string;
  isDirty: boolean;

  // Actions
  toggleCell: (trackIndex: number, step: number) => void;
  setPattern: (pattern: Pattern) => void;
  clearPattern: () => void;
  setBpm: (bpm: number) => void;
  setKitId: (kitId: string) => void;
  setPlaybackState: (state: PlaybackState) => void;
  setCurrentStep: (step: number) => void;
  toggleTrackMute: (trackIndex: number) => void;
  setTrackSolo: (trackIndex: number | null) => void;
  setMasterVolume: (volume: number) => void;
  saveBeatLocally: (name: string) => boolean;
  loadBeat: (beat: LocalBeat) => void;
  deleteBeat: (id: string) => void;
  newBeat: () => void;
}

function loadLocalBeats(): LocalBeat[] {
  const stored = localStorage.getItem(LOCAL_STORAGE_BEATS_KEY);
  if (!stored) return [];
  return JSON.parse(stored) as LocalBeat[];
}

function saveLocalBeats(beats: LocalBeat[]): void {
  localStorage.setItem(LOCAL_STORAGE_BEATS_KEY, JSON.stringify(beats));
}

export const useBeatStore = create<BeatStore>((set, get) => ({
  pattern: createEmptyPattern(MAX_TRACKS, MAX_STEPS),
  bpm: DEFAULT_BPM,
  kitId: DEFAULT_KIT_ID,
  playbackState: "stopped",
  currentStep: -1,
  trackMuted: [false, false, false, false],
  trackSolo: null,
  masterVolume: 0,
  localBeats: loadLocalBeats(),
  currentBeatId: null,
  currentBeatName: "",
  isDirty: false,

  toggleCell: (trackIndex, step) =>
    set((state) => {
      const newPattern = state.pattern.map((row, i) =>
        i === trackIndex
          ? row.map((cell, j) => (j === step ? !cell : cell))
          : [...row],
      );
      return { pattern: newPattern, isDirty: true };
    }),

  setPattern: (pattern) => set({ pattern, isDirty: true }),

  clearPattern: () =>
    set({
      pattern: createEmptyPattern(MAX_TRACKS, MAX_STEPS),
      isDirty: true,
    }),

  setBpm: (bpm) => set({ bpm, isDirty: true }),
  setKitId: (kitId) => set({ kitId, isDirty: true }),
  setPlaybackState: (playbackState) => set({ playbackState }),
  setCurrentStep: (currentStep) => set({ currentStep }),

  toggleTrackMute: (trackIndex) =>
    set((state) => ({
      trackMuted: state.trackMuted.map((m, i) =>
        i === trackIndex ? !m : m,
      ),
    })),

  setTrackSolo: (trackIndex) =>
    set((state) => ({
      trackSolo: state.trackSolo === trackIndex ? null : trackIndex,
    })),

  setMasterVolume: (volume) => set({ masterVolume: volume }),

  saveBeatLocally: (name) => {
    const state = get();
    if (state.localBeats.length >= MAX_GUEST_SAVES && !state.currentBeatId) {
      return false;
    }
    const now = new Date().toISOString();
    const id = state.currentBeatId ?? nanoid();

    const beat: LocalBeat = {
      id,
      name,
      bpm: state.bpm,
      kitId: state.kitId,
      pattern: state.pattern,
      createdAt: state.currentBeatId
        ? (state.localBeats.find((b) => b.id === id)?.createdAt ?? now)
        : now,
      updatedAt: now,
    };

    const updated = state.currentBeatId
      ? state.localBeats.map((b) => (b.id === id ? beat : b))
      : [...state.localBeats, beat];

    saveLocalBeats(updated);
    set({
      localBeats: updated,
      currentBeatId: id,
      currentBeatName: name,
      isDirty: false,
    });
    return true;
  },

  loadBeat: (beat) =>
    set({
      pattern: beat.pattern,
      bpm: beat.bpm,
      kitId: beat.kitId,
      currentBeatId: beat.id,
      currentBeatName: beat.name,
      isDirty: false,
    }),

  deleteBeat: (id) => {
    const state = get();
    const updated = state.localBeats.filter((b) => b.id !== id);
    saveLocalBeats(updated);
    set({
      localBeats: updated,
      ...(state.currentBeatId === id
        ? { currentBeatId: null, currentBeatName: "" }
        : {}),
    });
  },

  newBeat: () =>
    set({
      pattern: createEmptyPattern(MAX_TRACKS, MAX_STEPS),
      bpm: DEFAULT_BPM,
      kitId: DEFAULT_KIT_ID,
      currentBeatId: null,
      currentBeatName: "",
      playbackState: "stopped",
      currentStep: -1,
      isDirty: false,
      trackMuted: [false, false, false, false],
      trackSolo: null,
    }),
}));
