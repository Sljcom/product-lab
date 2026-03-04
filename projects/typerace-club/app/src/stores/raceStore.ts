import { create } from 'zustand';
import type { RaceStatus, CharState, RacerProgress } from '@/types/race';
import { buildCharStates, calculateWPM, calculateAccuracy } from '@/lib/wpm';

interface RaceState {
  // Text
  text: string;
  textId: string | null;

  // Typing state
  input: string;
  charStates: CharState[];
  charIndex: number; // current cursor position
  errorCount: number;
  totalKeystrokes: number;

  // Race state
  status: RaceStatus;
  startTime: number | null;
  endTime: number | null;
  liveWPM: number;
  finalWPM: number;
  finalAccuracy: number;
  countdownSeconds: number;

  // Multiplayer
  racers: RacerProgress[];

  // Actions
  setText: (text: string, textId: string) => void;
  startCountdown: () => void;
  startRace: () => void;
  onKeyPress: (key: string) => void;
  updateLiveWPM: () => void;
  finishRace: () => void;
  resetRace: () => void;
  setCountdown: (seconds: number) => void;
  updateRacer: (progress: RacerProgress) => void;
  setRacers: (racers: RacerProgress[]) => void;
}

export const useRaceStore = create<RaceState>((set, get) => ({
  text: '',
  textId: null,
  input: '',
  charStates: [],
  charIndex: 0,
  errorCount: 0,
  totalKeystrokes: 0,
  status: 'idle',
  startTime: null,
  endTime: null,
  liveWPM: 0,
  finalWPM: 0,
  finalAccuracy: 0,
  countdownSeconds: 3,
  racers: [],

  setText: (text, textId) =>
    set({
      text,
      textId,
      input: '',
      charStates: buildCharStates(text, ''),
      charIndex: 0,
      errorCount: 0,
      totalKeystrokes: 0,
      status: 'idle',
      startTime: null,
      endTime: null,
      liveWPM: 0,
      finalWPM: 0,
      finalAccuracy: 0,
    }),

  startCountdown: () => set({ status: 'countdown' }),

  startRace: () =>
    set({
      status: 'active',
      startTime: Date.now(),
    }),

  onKeyPress: (key: string) => {
    const { text, input, status, startTime } = get();
    if (status !== 'active') return;

    let newInput = input;
    let newErrorCount = get().errorCount;
    const newTotalKeystrokes = get().totalKeystrokes + 1;

    if (key === 'Backspace') {
      newInput = input.slice(0, -1);
    } else if (key.length === 1 && newInput.length < text.length) {
      newInput = input + key;
      if (key !== text[input.length]) {
        newErrorCount++;
      }
    }

    const newCharStates = buildCharStates(text, newInput);
    const newCharIndex = newInput.length;

    // Calculate live WPM
    const elapsed = startTime ? Date.now() - startTime : 0;
    const correctChars = newInput.split('').filter((c, i) => c === text[i]).length;
    const liveWPM = calculateWPM(correctChars, elapsed);

    set({
      input: newInput,
      charStates: newCharStates,
      charIndex: newCharIndex,
      errorCount: newErrorCount,
      totalKeystrokes: newTotalKeystrokes,
      liveWPM,
    });

    // Auto-finish when text is fully typed
    if (newInput.length === text.length) {
      get().finishRace();
    }
  },

  updateLiveWPM: () => {
    const { text, input, startTime } = get();
    if (!startTime) return;
    const elapsed = Date.now() - startTime;
    const correctChars = input.split('').filter((c, i) => c === text[i]).length;
    set({ liveWPM: calculateWPM(correctChars, elapsed) });
  },

  finishRace: () => {
    const { text, input, startTime, errorCount, totalKeystrokes } = get();
    const endTime = Date.now();
    const elapsed = startTime ? endTime - startTime : 0;
    const correctChars = input.split('').filter((c, i) => c === text[i]).length;
    const finalWPM = calculateWPM(correctChars, elapsed);
    const finalAccuracy = calculateAccuracy(
      totalKeystrokes,
      totalKeystrokes - errorCount,
    );

    set({
      status: 'finished',
      endTime,
      finalWPM,
      finalAccuracy,
    });
  },

  resetRace: () =>
    set({
      input: '',
      charStates: [],
      charIndex: 0,
      errorCount: 0,
      totalKeystrokes: 0,
      status: 'idle',
      startTime: null,
      endTime: null,
      liveWPM: 0,
      finalWPM: 0,
      finalAccuracy: 0,
    }),

  setCountdown: (countdownSeconds) => set({ countdownSeconds }),

  updateRacer: (progress) => {
    const { racers } = get();
    const existing = racers.findIndex((r) => r.userId === progress.userId);
    if (existing >= 0) {
      const updated = [...racers];
      updated[existing] = progress;
      set({ racers: updated });
    } else {
      set({ racers: [...racers, progress] });
    }
  },

  setRacers: (racers) => set({ racers }),
}));
