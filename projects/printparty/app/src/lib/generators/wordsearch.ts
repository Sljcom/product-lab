import { WordSearch, WordSearchCell, PlacedWord, WordDirection } from "@/types/generator.types";
import { shuffleArray, pickRandom, generateId } from "@/lib/utils";
import { getThemeWords } from "./themes";

interface WordSearchOptions {
  theme: string;
  customWords?: string[];
  useThemeWords?: boolean;
  gridSize?: 10 | 15 | 20;
  difficulty?: "easy" | "medium" | "hard";
}

const DIRECTIONS_EASY: WordDirection[] = ["horizontal", "vertical"];
const DIRECTIONS_MEDIUM: WordDirection[] = [
  "horizontal", "vertical", "diagonal-down", "diagonal-up",
];
const DIRECTIONS_HARD: WordDirection[] = [
  "horizontal", "vertical", "diagonal-down", "diagonal-up",
  "horizontal-reverse", "vertical-reverse",
];

function getDirections(difficulty: "easy" | "medium" | "hard"): WordDirection[] {
  switch (difficulty) {
    case "easy": return DIRECTIONS_EASY;
    case "medium": return DIRECTIONS_MEDIUM;
    case "hard": return DIRECTIONS_HARD;
  }
}

function getStep(direction: WordDirection): [number, number] {
  switch (direction) {
    case "horizontal": return [0, 1];
    case "vertical": return [1, 0];
    case "diagonal-down": return [1, 1];
    case "diagonal-up": return [-1, 1];
    case "horizontal-reverse": return [0, -1];
    case "vertical-reverse": return [-1, 0];
  }
}

function canPlace(
  grid: string[][],
  word: string,
  startRow: number,
  startCol: number,
  direction: WordDirection,
  gridSize: number
): boolean {
  const [dr, dc] = getStep(direction);
  for (let i = 0; i < word.length; i++) {
    const r = startRow + dr * i;
    const c = startCol + dc * i;
    if (r < 0 || r >= gridSize || c < 0 || c >= gridSize) return false;
    const existing = grid[r]?.[c];
    if (existing && existing !== " " && existing !== word[i]) return false;
  }
  return true;
}

function placeWord(
  grid: string[][],
  word: string,
  startRow: number,
  startCol: number,
  direction: WordDirection
): void {
  const [dr, dc] = getStep(direction);
  for (let i = 0; i < word.length; i++) {
    const r = startRow + dr * i;
    const c = startCol + dc * i;
    if (grid[r] && word[i]) {
      grid[r][c] = word[i];
    }
  }
}

export function generateWordSearch(options: WordSearchOptions): WordSearch {
  const {
    theme,
    customWords = [],
    useThemeWords = true,
    gridSize = 15,
    difficulty = "medium",
  } = options;

  // Build word pool
  let wordPool: string[] = [];
  if (customWords.length > 0) {
    wordPool = [...customWords];
  }
  if (useThemeWords || wordPool.length < 8) {
    const themeWords = getThemeWords(theme);
    wordPool = [...new Set([...wordPool, ...themeWords])];
  }

  // Filter: only words that fit in the grid
  const validWords = wordPool
    .map((w) => w.toUpperCase().replace(/[^A-Z]/g, ""))
    .filter((w) => w.length >= 3 && w.length <= gridSize);

  const selectedWords = pickRandom(validWords, Math.min(15, validWords.length));
  const directions = getDirections(difficulty);

  // Initialize empty grid
  const rawGrid: string[][] = Array.from({ length: gridSize }, () =>
    Array(gridSize).fill(" ")
  );

  const placedWords: PlacedWord[] = [];
  const shuffledWords = shuffleArray(selectedWords);

  for (const word of shuffledWords) {
    let placed = false;
    const attempts = 100;

    for (let attempt = 0; attempt < attempts && !placed; attempt++) {
      const direction = directions[Math.floor(Math.random() * directions.length)] as WordDirection;
      const startRow = Math.floor(Math.random() * gridSize);
      const startCol = Math.floor(Math.random() * gridSize);

      if (canPlace(rawGrid, word, startRow, startCol, direction, gridSize)) {
        placeWord(rawGrid, word, startRow, startCol, direction);
        placedWords.push({ word, startRow, startCol, direction });
        placed = true;
      }
    }
  }

  // Fill empty cells with random letters
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  for (let r = 0; r < gridSize; r++) {
    for (let c = 0; c < gridSize; c++) {
      if (rawGrid[r]?.[c] === " ") {
        if (rawGrid[r]) {
          rawGrid[r][c] = alphabet[Math.floor(Math.random() * alphabet.length)] ?? "A";
        }
      }
    }
  }

  // Convert to WordSearchCell grid
  const grid: WordSearchCell[][] = rawGrid.map((row) =>
    row.map((letter) => ({
      letter: letter ?? "A",
      isPartOfWord: false,
    }))
  );

  // Mark placed word cells
  for (let wi = 0; wi < placedWords.length; wi++) {
    const placed = placedWords[wi];
    if (!placed) continue;
    const [dr, dc] = getStep(placed.direction);
    for (let i = 0; i < placed.word.length; i++) {
      const r = placed.startRow + dr * i;
      const c = placed.startCol + dc * i;
      if (grid[r]?.[c]) {
        const cell = grid[r][c];
        if (cell) {
          cell.isPartOfWord = true;
          cell.wordIndex = wi;
        }
      }
    }
  }

  return {
    id: generateId(),
    theme,
    title: `${theme} Word Search`,
    grid,
    placedWords,
    wordList: placedWords.map((p) => p.word),
    gridSize,
    difficulty,
  };
}
