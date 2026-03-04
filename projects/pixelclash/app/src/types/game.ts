export type MatchPhase =
  | "matchmaking"
  | "prompt-reveal"
  | "drawing"
  | "voting"
  | "results";

export type DrawingTool = "pencil" | "eraser" | "fill" | "eyedropper";

export type CanvasGrid = string[][]; // 2D array of hex color strings or "" for empty

export interface MatchState {
  matchId: string | null;
  phase: MatchPhase;
  prompt: string | null;
  promptCategory: string | null;
  timeRemaining: number;
  playerGrid: CanvasGrid;
  opponentGrid: CanvasGrid | null;
  playerVotes: number;
  opponentVotes: number;
  winnerId: string | null;
  isAiOpponent: boolean;
  opponentDisplayName: string | null;
  xpGained: number;
  rpChange: number;
}

export interface PromptData {
  id: string;
  text: string;
  category: string;
  difficulty: "easy" | "medium" | "hard";
}

export interface MatchResult {
  matchId: string;
  winnerId: string | null;
  playerVotes: number;
  opponentVotes: number;
  xpGained: number;
  rpChange: number;
  newRankPoints: number;
  leveledUp: boolean;
  newLevel: number;
}
