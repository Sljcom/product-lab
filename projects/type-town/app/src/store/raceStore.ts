import { create } from "zustand";
import type { RaceStatus, RaceParticipant, RaceResult } from "@/types/race";
import type { TextPassage } from "@/types/text";

interface RaceState {
  // Room state
  roomId: string | null;
  status: RaceStatus;
  passage: TextPassage | null;
  participants: RaceParticipant[];
  results: RaceResult[];
  countdownValue: number | null;

  // Local typing state
  currentCharIndex: number;
  errors: Set<number>;
  startTime: number | null;
  endTime: number | null;
  currentWpm: number;
  isFinished: boolean;

  // Actions
  setRoom: (roomId: string, passage: TextPassage) => void;
  setStatus: (status: RaceStatus) => void;
  addParticipant: (participant: RaceParticipant) => void;
  removeParticipant: (id: string) => void;
  updateParticipantProgress: (id: string, progress: number, wpm: number) => void;
  setCountdown: (value: number | null) => void;
  typeChar: (charIndex: number, isCorrect: boolean) => void;
  finishRace: (result: RaceResult) => void;
  setResults: (results: RaceResult[]) => void;
  setCurrentWpm: (wpm: number) => void;
  reset: () => void;
}

const initialState = {
  roomId: null,
  status: "waiting" as RaceStatus,
  passage: null,
  participants: [],
  results: [],
  countdownValue: null,
  currentCharIndex: 0,
  errors: new Set<number>(),
  startTime: null,
  endTime: null,
  currentWpm: 0,
  isFinished: false,
};

export const useRaceStore = create<RaceState>((set) => ({
  ...initialState,

  setRoom: (roomId, passage) =>
    set({ roomId, passage, status: "waiting", results: [], isFinished: false }),

  setStatus: (status) => set({ status }),

  addParticipant: (participant) =>
    set((state) => ({
      participants: [...state.participants, participant],
    })),

  removeParticipant: (id) =>
    set((state) => ({
      participants: state.participants.filter((p) => p.id !== id),
    })),

  updateParticipantProgress: (id, progress, wpm) =>
    set((state) => ({
      participants: state.participants.map((p) =>
        p.id === id ? { ...p, progress, wpm } : p,
      ),
    })),

  setCountdown: (value) => set({ countdownValue: value }),

  typeChar: (charIndex, isCorrect) =>
    set((state) => {
      const newErrors = new Set(state.errors);
      if (!isCorrect) {
        newErrors.add(charIndex);
      }
      return {
        currentCharIndex: charIndex + 1,
        errors: newErrors,
        startTime: state.startTime ?? Date.now(),
      };
    }),

  finishRace: (result) =>
    set({
      isFinished: true,
      endTime: Date.now(),
      results: [result],
      status: "finished",
    }),

  setResults: (results) => set({ results }),

  setCurrentWpm: (wpm) => set({ currentWpm: wpm }),

  reset: () => set({ ...initialState, errors: new Set() }),
}));
