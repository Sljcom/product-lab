export interface BingoCell {
  word: string;
  isFreeSpace: boolean;
  row: number;
  col: number;
}

export interface BingoCard {
  id: string;
  theme: string;
  title: string;
  grid: BingoCell[][];
  gridSize: 4 | 5;
}

export interface WordSearchCell {
  letter: string;
  isPartOfWord: boolean;
  wordIndex?: number;
}

export interface PlacedWord {
  word: string;
  startRow: number;
  startCol: number;
  direction: WordDirection;
}

export type WordDirection =
  | "horizontal"
  | "vertical"
  | "diagonal-down"
  | "diagonal-up"
  | "horizontal-reverse"
  | "vertical-reverse";

export interface WordSearch {
  id: string;
  theme: string;
  title: string;
  grid: WordSearchCell[][];
  placedWords: PlacedWord[];
  wordList: string[];
  gridSize: 10 | 15 | 20;
  difficulty: "easy" | "medium" | "hard";
}

export interface GeneratorConfig {
  type: "bingo" | "wordsearch";
  theme: string;
  customWords: string[];
  useThemeWords: boolean;
  gridSize?: 4 | 5 | 10 | 15 | 20;
  difficulty?: "easy" | "medium" | "hard";
  freeSpace?: boolean;
}

export type GeneratorState = {
  config: GeneratorConfig;
  bingoCard: BingoCard | null;
  wordSearch: WordSearch | null;
  isGenerating: boolean;
  generationCount: number;
};
