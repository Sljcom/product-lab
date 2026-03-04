import { create } from "zustand";
import { GeneratorConfig, BingoCard, WordSearch } from "@/types/generator.types";

interface GeneratorStore {
  config: GeneratorConfig;
  bingoCard: BingoCard | null;
  wordSearch: WordSearch | null;
  isGenerating: boolean;

  setConfig: (config: Partial<GeneratorConfig>) => void;
  setBingoCard: (card: BingoCard | null) => void;
  setWordSearch: (ws: WordSearch | null) => void;
  setIsGenerating: (loading: boolean) => void;
  reset: () => void;
}

const DEFAULT_CONFIG: GeneratorConfig = {
  type: "bingo",
  theme: "",
  customWords: [],
  useThemeWords: true,
  gridSize: 5,
  difficulty: "medium",
  freeSpace: true,
};

export const useGeneratorStore = create<GeneratorStore>((set) => ({
  config: DEFAULT_CONFIG,
  bingoCard: null,
  wordSearch: null,
  isGenerating: false,

  setConfig: (partial) =>
    set((state) => ({ config: { ...state.config, ...partial } })),
  setBingoCard: (card) => set({ bingoCard: card }),
  setWordSearch: (ws) => set({ wordSearch: ws }),
  setIsGenerating: (loading) => set({ isGenerating: loading }),
  reset: () =>
    set({
      config: DEFAULT_CONFIG,
      bingoCard: null,
      wordSearch: null,
      isGenerating: false,
    }),
}));
