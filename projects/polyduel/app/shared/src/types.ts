// ---- Grid & Board ----

export type CellState = "empty" | "filled" | "garbage" | "clearing";

export interface Cell {
  state: CellState;
  color: number; // index into PIECE_COLORS
}

export type Grid = Cell[][];

export interface BoardState {
  grid: Grid;
  score: number;
  combo: number;
  linesCleared: number;
  level: number;
  garbagePending: number;
}

// ---- Pieces (Polyominoes) ----

/** A piece shape is a 2D array of booleans: true = filled cell */
export type PieceShape = boolean[][];

export interface PieceDefinition {
  id: string;
  name: string;
  shapes: PieceShape[]; // rotations (0, 90, 180, 270)
  color: number; // index into PIECE_COLORS
}

export interface ActivePiece {
  definitionId: string;
  rotation: number; // 0-3
  x: number; // column position (top-left of bounding box)
  y: number; // row position (top-left of bounding box)
}

// ---- Game State ----

export type GamePhase = "waiting" | "countdown" | "playing" | "paused" | "ended";

export interface GameState {
  board: BoardState;
  activePiece: ActivePiece | null;
  nextPieces: string[]; // piece definition IDs
  heldPiece: string | null;
  canHold: boolean;
  phase: GamePhase;
  startTime: number;
  elapsedMs: number;
}

// ---- Match ----

export type MatchMode = "casual" | "ranked" | "friend" | "daily";

export interface MatchConfig {
  mode: MatchMode;
  seed: number;
  startLevel: number;
  garbageMultiplier: number;
}

export interface MatchState {
  matchId: string;
  config: MatchConfig;
  player1: PlayerMatchState;
  player2: PlayerMatchState;
  phase: GamePhase;
  startedAt: number;
}

export interface PlayerMatchState {
  id: string;
  name: string;
  board: BoardState;
  activePiece: ActivePiece | null;
  alive: boolean;
}

// ---- Player Input ----

export type MoveDirection = "left" | "right";
export type RotateDirection = "cw" | "ccw";

export type PlayerInput =
  | { type: "move"; direction: MoveDirection }
  | { type: "rotate"; direction: RotateDirection }
  | { type: "softDrop" }
  | { type: "hardDrop" }
  | { type: "hold" };

// ---- Daily Challenge ----

export interface DailyChallenge {
  date: string; // YYYY-MM-DD
  seed: number;
}

export interface DailyScore {
  userId: string;
  username: string;
  score: number;
  maxCombo: number;
  timeSeconds: number;
  date: string;
}

// ---- Socket Events ----

export interface ClientToServerEvents {
  "queue:join": (data: { mode: "casual" | "ranked" }) => void;
  "queue:leave": () => void;
  "room:create": () => void;
  "room:join": (data: { roomId: string }) => void;
  "game:input": (data: PlayerInput) => void;
  "daily:submit": (data: { score: number; maxCombo: number; timeSeconds: number }) => void;
}

export interface ServerToClientEvents {
  "match:found": (data: { matchId: string; opponent: { name: string; rating: number } }) => void;
  "match:start": (data: { matchId: string; seed: number; config: MatchConfig }) => void;
  "match:state": (data: { board: BoardState; activePiece: ActivePiece | null; nextPieces: string[] }) => void;
  "match:opponentState": (data: { board: BoardState }) => void;
  "match:garbage": (data: { lines: number }) => void;
  "match:end": (data: { winner: string; stats: MatchEndStats }) => void;
  "room:created": (data: { roomId: string }) => void;
  "room:opponentJoined": (data: { opponent: { name: string } }) => void;
  "error": (data: { code: string; message: string }) => void;
}

export interface MatchEndStats {
  duration: number;
  player1Score: number;
  player2Score: number;
  player1Combos: number;
  player2Combos: number;
}
