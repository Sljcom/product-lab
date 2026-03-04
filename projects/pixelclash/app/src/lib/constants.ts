// Canvas settings
export const CANVAS_SIZE = 16; // 16x16 grid
export const CELL_SIZE = 24; // pixels per cell at 1x zoom (desktop)
export const CANVAS_PIXEL_SIZE = CANVAS_SIZE * CELL_SIZE; // 384px

// Timer
export const TIMER_DURATION = 60; // seconds
export const TIMER_WARNING_AT = 10; // seconds remaining
export const TIMER_CRITICAL_AT = 5; // seconds remaining

// Matchmaking
export const MATCHMAKING_TIMEOUT = 10; // seconds before AI backfill
export const MAX_GUEST_MATCHES = 3; // matches before signup prompt

// Voting
export const VOTING_DURATION = 15; // seconds
export const MIN_VOTES_TO_COUNT = 3; // pad with AI votes if below this

// Canvas history
export const MAX_UNDO_STEPS = 20;

// XP rewards
export const XP_MATCH_PLAYED = 10;
export const XP_MATCH_WIN = 15;
export const XP_DAILY_CHALLENGE = 25;
export const XP_GALLERY_VOTE_RECEIVED = 2;

// Rank points
export const RP_WIN = 25;
export const RP_LOSE = -15;

// Rank tier thresholds (RP needed to reach tier)
export const RANK_THRESHOLDS = {
  BRONZE_I: 0,
  BRONZE_II: 75,
  BRONZE_III: 150,
  SILVER_I: 250,
  SILVER_II: 350,
  SILVER_III: 450,
  GOLD_I: 600,
  GOLD_II: 750,
  GOLD_III: 900,
  PLATINUM_I: 1100,
  PLATINUM_II: 1300,
  PLATINUM_III: 1500,
  DIAMOND_I: 1750,
  DIAMOND_II: 2000,
  DIAMOND_III: 2250,
  MASTER: 2500,
  GRANDMASTER: 3000,
} as const;

// XP level thresholds
export const XP_PER_LEVEL = 200; // XP needed per level
export const MAX_LEVEL = 100;

// Default pixel art palette (16 colors)
export const DEFAULT_PALETTE = [
  "#000000", // Black
  "#555555", // Dark Gray
  "#AAAAAA", // Light Gray
  "#FFFFFF", // White
  "#8B0000", // Dark Red
  "#FF0000", // Red
  "#FF8800", // Orange
  "#FFD700", // Yellow/Gold
  "#006400", // Dark Green
  "#00CC00", // Green
  "#000080", // Dark Blue
  "#0066FF", // Blue
  "#66CCFF", // Light Blue
  "#8800CC", // Purple
  "#FF66AA", // Pink
  "#8B4513", // Brown
] as const;

// Prompt categories
export const PROMPT_CATEGORIES = [
  "animals",
  "food",
  "objects",
  "nature",
  "fantasy",
  "abstract",
  "vehicles",
  "buildings",
  "people",
  "sports",
] as const;

// Drawing tools
export const TOOLS = {
  PENCIL: "pencil",
  ERASER: "eraser",
  FILL: "fill",
  EYEDROPPER: "eyedropper",
} as const;

// App routes
export const ROUTES = {
  HOME: "/",
  PLAY: "/play",
  MATCH: "/play/match/:id",
  GALLERY: "/gallery",
  ART_DETAIL: "/gallery/:artId",
  CHALLENGE: "/challenge",
  CHALLENGE_DRAW: "/challenge/draw",
  PROFILE_OWN: "/profile",
  PROFILE_USER: "/profile/:username",
  SHOP: "/shop",
  SETTINGS: "/settings",
  PRIVACY: "/privacy",
  TERMS: "/terms",
} as const;
