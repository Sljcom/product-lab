import type { Question } from "./database";

export type GamePhase =
  | "lobby"
  | "countdown"
  | "playing"
  | "answer_reveal"
  | "leaderboard"
  | "finished";

export interface GameSettings {
  time_limit: number;
  show_answers: boolean;
  scoring_mode: "individual" | "team";
  shuffle_questions: boolean;
  max_players: number;
}

export interface PlayerState {
  id: string;
  displayName: string;
  userId?: string | null;
  teamName: string | null;
  score: number;
  correctCount: number;
  streak: number;
  isOnline?: boolean;
}

export interface GameState {
  gameId: string | null;
  gameCode: string | null;
  phase: GamePhase;
  isHost: boolean;
  playerId: string | null;
  players: PlayerState[];
  currentQuestionIndex: number;
  currentQuestion: Question | null;
  questions: Question[];
  selectedAnswer: number | null;
  answerSubmitted: boolean;
  timeRemaining: number;
  questionResults: QuestionResult[];
  teamMode: boolean;
  showAnswers: boolean;
  timeLimit: number;
}

export interface QuestionResult {
  questionId: string;
  correctIndex: number;
  answerDistribution: number[];
  leaderboard: LeaderboardEntry[];
}

export interface LeaderboardEntry {
  playerId: string;
  displayName: string;
  score: number;
  correctCount: number;
  streak: number;
  teamName: string | null;
}

export interface QuestionData {
  id: string;
  questionText: string;
  options: string[];
  timeLimit: number;
  questionNumber: number;
  totalQuestions: number;
}

export interface PlayerAnswer {
  questionId: string;
  selectedIndex: number | null;
  answerTimeMs: number;
}

export type GameEvent =
  | { type: "GAME_START"; totalQuestions: number }
  | { type: "QUESTION_SHOW"; question: QuestionData }
  | { type: "QUESTION_END"; correctIndex: number; leaderboard: LeaderboardEntry[] }
  | { type: "GAME_END"; finalResults: LeaderboardEntry[] }
  | { type: "PLAYER_ANSWERED"; playerId: string }
  | { type: "TIMER_SYNC"; timeRemaining: number };
