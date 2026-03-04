export interface Note {
  id: number;
  lane: number;
  time: number; // in seconds from level start
  type: "normal" | "hold";
}

export type HitGrade = "perfect" | "great" | "good" | "miss";

export interface HitResult {
  noteId: number;
  grade: HitGrade;
  timeDelta: number; // ms offset from perfect
}

export type Difficulty = "easy" | "medium" | "hard";

export interface DifficultyConfig {
  lanes: number;
  bpmMin: number;
  bpmMax: number;
  noteDensity: number; // 0-1 probability per beat subdivision
  subdivisions: number; // beats per measure to consider
  polyrhythms: boolean;
  offBeats: boolean;
  levelDuration: number; // seconds
}

export interface LevelConfig {
  seed: number;
  difficulty: Difficulty;
  bpm: number;
  notes: Note[];
  duration: number;
}

export interface GameScore {
  accuracy: number;
  score: number;
  maxCombo: number;
  perfect: number;
  great: number;
  good: number;
  miss: number;
  grade: "S" | "A" | "B" | "C" | "D";
}

export type GamePhase =
  | "menu"
  | "countdown"
  | "playing"
  | "results";
