// ---- Board Dimensions ----
export const BOARD_COLS = 10;
export const BOARD_ROWS = 20;
export const BOARD_VISIBLE_ROWS = 20;
export const BOARD_BUFFER_ROWS = 4; // hidden rows above visible area for spawning

// ---- Timing ----
export const TICK_RATE = 60; // game updates per second
export const INITIAL_DROP_INTERVAL_MS = 1000; // ms between auto-drops at level 1
export const MIN_DROP_INTERVAL_MS = 50; // fastest auto-drop speed
export const SOFT_DROP_MULTIPLIER = 20; // how much faster soft drop is vs normal
export const LOCK_DELAY_MS = 500; // time before piece locks after landing
export const MAX_LOCK_RESETS = 15; // max times lock delay can be reset by moves
export const COUNTDOWN_SECONDS = 3;
export const RECONNECT_GRACE_MS = 15_000;

// ---- Scoring ----
export const POINTS_PER_LINE = 100;
export const COMBO_MULTIPLIER = 0.5; // each combo level adds 50% more points
export const LEVEL_LINES = 10; // lines to clear per level
export const SPEED_INCREASE_PER_LEVEL = 0.85; // multiply drop interval by this each level

// ---- Garbage ----
export const GARBAGE_PER_LINE: Record<number, number> = {
  1: 0, // single clear sends 0 garbage
  2: 1, // double clear sends 1
  3: 2, // triple sends 2
  4: 4, // quad (the big clear) sends 4
};
export const COMBO_GARBAGE_BONUS = 1; // extra garbage line per combo beyond 1

// ---- Pieces / Colors ----
export const PIECE_COLORS = [
  "#00f0f0", // cyan (I-piece)
  "#f0f000", // yellow (O-piece)
  "#a000f0", // purple (T-piece)
  "#00f000", // green (S-piece)
  "#f00000", // red (Z-piece)
  "#0000f0", // blue (J-piece)
  "#f0a000", // orange (L-piece)
] as const;

export const GARBAGE_COLOR = "#808080";
export const EMPTY_COLOR = "#1a1a2e";
export const GRID_LINE_COLOR = "#2a2a4e";
export const GHOST_ALPHA = 0.3;

// ---- Cell Size ----
export const CELL_SIZE = 30; // pixels per cell
export const CELL_GAP = 1; // pixel gap between cells

// ---- Matchmaking ----
export const MATCHMAKING_TIMEOUT_MS = 60_000;
export const ELO_DEFAULT = 1000;
export const ELO_K_FACTOR = 32;
export const ELO_RANGE_INITIAL = 100; // match within +/- 100 ELO
export const ELO_RANGE_EXPANSION_PER_SEC = 10; // widen range by 10 ELO/sec

// ---- Daily Challenge ----
export const DAILY_SEED_PREFIX = "polyduel-daily-";

// ---- Next Piece Preview ----
export const NEXT_PIECES_SHOWN = 3;

// ---- Bag System ----
export const BAG_SIZE = 7; // 7-bag randomizer (one of each piece per bag)
