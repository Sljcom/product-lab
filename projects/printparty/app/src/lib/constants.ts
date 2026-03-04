export const FREE_TIER_LIMIT = 5;
export const FREE_TIER_SAVED_LISTS = 5;

export const PRICING = {
  PRO_MONTHLY: 4.99,
  PRO_ANNUAL: 39.99,
  PACK: 2.99,
} as const;

export const THEME_SUGGESTIONS = [
  "Unicorn",
  "Minecraft",
  "Dinosaur",
  "Princess",
  "Superhero",
  "Space",
  "Ocean",
  "Jungle",
  "Sports",
  "Harry Potter",
  "Frozen",
  "Paw Patrol",
  "Thanksgiving",
  "Christmas",
  "Halloween",
  "Easter",
  "Back to School",
  "Animals",
] as const;

export type ThemeSuggestion = (typeof THEME_SUGGESTIONS)[number];

export const BINGO_GRID_SIZES = [4, 5] as const;
export const WORDSEARCH_GRID_SIZES = [10, 15, 20] as const;
export const WORDSEARCH_DIFFICULTIES = ["easy", "medium", "hard"] as const;

export const MAX_CUSTOM_WORDS = 30;
export const MIN_BINGO_WORDS = 16; // 4x4 grid needs 16
export const MIN_WORDSEARCH_WORDS = 5;
