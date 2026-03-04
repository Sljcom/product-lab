import { create } from "zustand";
import type { Color, HarmonyType, GeneratorMode } from "@/types/palette";
import { generateHarmony, generateRandomPalette } from "@/lib/harmony";
import { generateFromMood } from "@/lib/moods";
import { nearestColorName } from "@/lib/color-names";
import { randomHex } from "@/lib/colors";
import { DEFAULT_COLOR_COUNT } from "@/lib/constants";

function makeColor(hex: string): Color {
  return { hex, name: nearestColorName(hex) };
}

function makeColors(hexes: string[]): Color[] {
  return hexes.map(makeColor);
}

interface GeneratorState {
  colors: Color[];
  locks: boolean[];
  harmony: HarmonyType;
  mode: GeneratorMode;
  colorCount: number;
  history: Color[][];
  historyIndex: number;
  keyword: string;

  setColors: (colors: Color[]) => void;
  setMode: (mode: GeneratorMode) => void;
  setHarmony: (harmony: HarmonyType) => void;
  setColorCount: (count: number) => void;
  setKeyword: (keyword: string) => void;
  toggleLock: (index: number) => void;
  updateColor: (index: number, hex: string) => void;
  generate: () => void;
  generateFromKeyword: (keyword: string) => void;
  loadColors: (hexes: string[]) => void;
  undo: () => void;
  redo: () => void;
  canUndo: () => boolean;
  canRedo: () => boolean;
}

function pushHistory(state: GeneratorState, newColors: Color[]): Partial<GeneratorState> {
  const newHistory = state.history.slice(0, state.historyIndex + 1);
  newHistory.push(newColors);
  return {
    history: newHistory,
    historyIndex: newHistory.length - 1,
  };
}

const initialColors = makeColors(generateRandomPalette(DEFAULT_COLOR_COUNT));

export const useGenerator = create<GeneratorState>((set, get) => ({
  colors: initialColors,
  locks: Array.from<boolean>({ length: DEFAULT_COLOR_COUNT }).fill(false),
  harmony: "analogous",
  mode: "theory",
  colorCount: DEFAULT_COLOR_COUNT,
  history: [initialColors],
  historyIndex: 0,
  keyword: "",

  setColors: (colors) => {
    set((state) => ({
      colors,
      ...pushHistory(state, colors),
    }));
  },

  setMode: (mode) => set({ mode }),

  setHarmony: (harmony) => set({ harmony }),

  setColorCount: (count) => {
    const state = get();
    const currentCount = state.colors.length;
    if (count === currentCount) return;

    let newColors: Color[];
    let newLocks: boolean[];

    if (count > currentCount) {
      const extra = Array.from({ length: count - currentCount }, () =>
        makeColor(randomHex())
      );
      newColors = [...state.colors, ...extra];
      newLocks = [
        ...state.locks,
        ...Array.from<boolean>({ length: count - currentCount }).fill(false),
      ];
    } else {
      newColors = state.colors.slice(0, count);
      newLocks = state.locks.slice(0, count);
    }

    set({
      colors: newColors,
      locks: newLocks,
      colorCount: count,
      ...pushHistory(state, newColors),
    });
  },

  setKeyword: (keyword) => set({ keyword }),

  toggleLock: (index) => {
    set((state) => {
      const newLocks = [...state.locks];
      newLocks[index] = !newLocks[index];
      return { locks: newLocks };
    });
  },

  updateColor: (index, hex) => {
    set((state) => {
      const newColors = [...state.colors];
      newColors[index] = makeColor(hex);
      return {
        colors: newColors,
        ...pushHistory(state, newColors),
      };
    });
  },

  generate: () => {
    const state = get();
    const lockedSet = new Set<number>();
    state.locks.forEach((locked, i) => {
      if (locked) lockedSet.add(i);
    });

    const existingHexes = state.colors.map((c) => c.hex);

    let hexes: string[];
    if (state.mode === "theory") {
      const baseHex =
        state.colors[0]?.hex ?? randomHex();
      hexes = generateHarmony(
        baseHex,
        state.harmony,
        state.colorCount,
        lockedSet,
        existingHexes
      );
    } else if (state.mode === "mood") {
      hexes = generateFromMood(
        state.keyword || "vibrant",
        state.colorCount
      );
      lockedSet.forEach((i) => {
        if (existingHexes[i]) {
          hexes[i] = existingHexes[i]!;
        }
      });
    } else {
      hexes = generateRandomPalette(
        state.colorCount,
        lockedSet,
        existingHexes
      );
    }

    const newColors = makeColors(hexes);
    set({
      colors: newColors,
      ...pushHistory(state, newColors),
    });
  },

  generateFromKeyword: (keyword) => {
    const state = get();
    const hexes = generateFromMood(keyword, state.colorCount);
    const newColors = makeColors(hexes);
    set({
      colors: newColors,
      keyword,
      mode: "mood",
      ...pushHistory(state, newColors),
    });
  },

  loadColors: (hexes) => {
    const newColors = makeColors(hexes);
    const state = get();
    set({
      colors: newColors,
      colorCount: hexes.length,
      locks: Array.from<boolean>({ length: hexes.length }).fill(false),
      ...pushHistory(state, newColors),
    });
  },

  undo: () => {
    set((state) => {
      if (state.historyIndex <= 0) return state;
      const newIndex = state.historyIndex - 1;
      return {
        colors: state.history[newIndex]!,
        historyIndex: newIndex,
      };
    });
  },

  redo: () => {
    set((state) => {
      if (state.historyIndex >= state.history.length - 1) return state;
      const newIndex = state.historyIndex + 1;
      return {
        colors: state.history[newIndex]!,
        historyIndex: newIndex,
      };
    });
  },

  canUndo: () => get().historyIndex > 0,
  canRedo: () => get().historyIndex < get().history.length - 1,
}));
