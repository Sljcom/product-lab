export const APP_NAME = "QuizCraft";

export const FREE_TIER = {
  maxPlayers: 20,
  maxDecks: 5,
  maxAiQuestionsPerDay: 10,
} as const;

export const DEFAULT_TIME_LIMIT = 20;
export const MIN_TIME_LIMIT = 10;
export const MAX_TIME_LIMIT = 30;
export const DEFAULT_QUESTION_COUNT = 10;
export const MAX_QUESTION_COUNT = 30;
export const GAME_CODE_LENGTH = 6;
export const MAX_DISPLAY_NAME_LENGTH = 20;
export const SPEED_BONUS_MAX = 500;
export const BASE_POINTS = 1000;
export const STREAK_BONUS = 100;
export const COUNTDOWN_SECONDS = 3;
export const LEADERBOARD_DISPLAY_SECONDS = 5;

export const QUESTION_COUNTS = [5, 10, 15, 20, 25, 30] as const;
export const DIFFICULTIES = ["easy", "medium", "hard"] as const;
export const TIME_LIMITS = [10, 15, 20, 30] as const;
export const MIN_PLAYERS_TO_START = 1;
export const MAX_PLAYERS_DEFAULT = 50;
export const LEADERBOARD_DISPLAY_COUNT = 10;

export const CATEGORIES = [
  "General Knowledge",
  "Science",
  "History",
  "Geography",
  "Entertainment",
  "Sports",
  "Technology",
  "Music",
  "Art & Literature",
  "Food & Drink",
] as const;
