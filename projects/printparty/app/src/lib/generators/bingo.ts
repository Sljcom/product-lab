import { BingoCard, BingoCell } from "@/types/generator.types";
import { shuffleArray, pickRandom, generateId } from "@/lib/utils";
import { getThemeWords } from "./themes";

interface BingoGeneratorOptions {
  theme: string;
  customWords?: string[];
  useThemeWords?: boolean;
  gridSize?: 4 | 5;
  freeSpace?: boolean;
}

export function generateBingoCard(options: BingoGeneratorOptions): BingoCard {
  const { theme, customWords = [], useThemeWords = true, gridSize = 5, freeSpace = true } = options;

  const totalCells = gridSize * gridSize;
  const neededWords = freeSpace ? totalCells - 1 : totalCells;

  // Build word pool
  let wordPool: string[] = [];
  if (customWords.length > 0) {
    wordPool = [...customWords];
  }
  if (useThemeWords || wordPool.length < neededWords) {
    const themeWordList = getThemeWords(theme);
    wordPool = [...new Set([...wordPool, ...themeWordList])];
  }

  // Select words for this card
  const selectedWords = pickRandom(wordPool, neededWords);
  const shuffledWords = shuffleArray(selectedWords);

  // Build grid
  const grid: BingoCell[][] = [];
  let wordIndex = 0;
  const centerRow = Math.floor(gridSize / 2);
  const centerCol = Math.floor(gridSize / 2);

  for (let row = 0; row < gridSize; row++) {
    const rowCells: BingoCell[] = [];
    for (let col = 0; col < gridSize; col++) {
      const isCenter = freeSpace && row === centerRow && col === centerCol;
      if (isCenter) {
        rowCells.push({ word: "FREE", isFreeSpace: true, row, col });
      } else {
        const word = shuffledWords[wordIndex] ?? "?";
        rowCells.push({ word, isFreeSpace: false, row, col });
        wordIndex++;
      }
    }
    grid.push(rowCells);
  }

  return {
    id: generateId(),
    theme,
    title: `${theme} Bingo`,
    grid,
    gridSize,
  };
}
