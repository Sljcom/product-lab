import { create } from "zustand";
import type { GamePhase } from "@/types/game";
import type { Question } from "@/types/database";

export interface PlayerState {
  id: string;
  displayName: string;
  score: number;
  correctCount: number;
  streak: number;
  teamName: string | null;
}

interface GameState {
  gameId: string | null;
  gameCode: string | null;
  deckId: string | null;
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
  teamMode: boolean;
  showAnswers: boolean;
  timeLimit: number;
}

interface GameActions {
  setGame: (gameId: string, gameCode: string, isHost: boolean, deckId?: string) => void;
  setPlayerId: (playerId: string) => void;
  setPhase: (phase: GamePhase) => void;
  setQuestions: (questions: Question[]) => void;
  showQuestion: (index: number) => void;
  selectAnswer: (index: number) => void;
  submitAnswer: () => void;
  setTimeRemaining: (time: number) => void;
  addPlayer: (player: PlayerState) => void;
  removePlayer: (playerId: string) => void;
  updatePlayers: (players: PlayerState[]) => void;
  updatePlayerScore: (playerId: string, score: number) => void;
  setTeamMode: (enabled: boolean) => void;
  setSettings: (timeLimit: number, showAnswers: boolean) => void;
  reset: () => void;
}

const initialState: GameState = {
  gameId: null,
  gameCode: null,
  deckId: null,
  phase: "lobby",
  isHost: false,
  playerId: null,
  players: [],
  currentQuestionIndex: -1,
  currentQuestion: null,
  questions: [],
  selectedAnswer: null,
  answerSubmitted: false,
  timeRemaining: 0,
  teamMode: false,
  showAnswers: true,
  timeLimit: 20,
};

export const useGameStore = create<GameState & GameActions>((set, get) => ({
  ...initialState,

  setGame: (gameId, gameCode, isHost, deckId) =>
    set({ gameId, gameCode, isHost, deckId: deckId ?? null }),

  setPlayerId: (playerId) => set({ playerId }),

  setPhase: (phase) => set({ phase }),

  setQuestions: (questions) => set({ questions }),

  showQuestion: (index) => {
    const { questions, timeLimit } = get();
    const question = questions[index];
    if (!question) return;
    set({
      currentQuestionIndex: index,
      currentQuestion: question,
      selectedAnswer: null,
      answerSubmitted: false,
      timeRemaining: question.time_limit || timeLimit,
      phase: "playing",
    });
  },

  selectAnswer: (index) => {
    if (get().answerSubmitted) return;
    set({ selectedAnswer: index });
  },

  submitAnswer: () => set({ answerSubmitted: true }),

  setTimeRemaining: (time) => set({ timeRemaining: time }),

  addPlayer: (player) =>
    set((s) => ({
      players: s.players.some((p) => p.id === player.id)
        ? s.players
        : [...s.players, player],
    })),

  removePlayer: (playerId) =>
    set((s) => ({
      players: s.players.filter((p) => p.id !== playerId),
    })),

  updatePlayers: (players) => set({ players }),

  updatePlayerScore: (playerId, score) =>
    set((s) => ({
      players: s.players.map((p) =>
        p.id === playerId ? { ...p, score } : p
      ),
    })),

  setTeamMode: (enabled) => set({ teamMode: enabled }),

  setSettings: (timeLimit, showAnswers) => set({ timeLimit, showAnswers }),

  reset: () => set(initialState),
}));
