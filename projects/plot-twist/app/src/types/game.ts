export interface Player {
  id: string;
  name: string;
  isHost: boolean;
  score: number;
  isConnected: boolean;
  joinedAt: number;
}

export type GamePhase =
  | "lobby"
  | "author_selection"
  | "prompt_selection"
  | "prompt_reveal"
  | "submission"
  | "twist_reveal"
  | "voting"
  | "round_results"
  | "final_results";

export interface GameSettings {
  rounds: number;
  submissionTimer: number;
  familyFriendly: boolean;
}

export interface Submission {
  playerId: string;
  text: string;
  votes: number;
  voters: string[];
}

export interface RoundData {
  number: number;
  authorId: string;
  prompt: StoryPrompt;
  submissions: Submission[];
  winnerId: string | null;
}

export interface StoryPrompt {
  id: string;
  text: string;
  category: PromptCategory;
}

export type PromptCategory =
  | "everyday"
  | "fantasy"
  | "workplace"
  | "relationships"
  | "sci-fi"
  | "historical"
  | "absurd";

export interface GameState {
  roomCode: string;
  phase: GamePhase;
  players: Player[];
  settings: GameSettings;
  currentRound: number;
  rounds: RoundData[];
  hostId: string;
  revealIndex: number;
}

export interface RoomMessage {
  type:
    | "state_update"
    | "player_joined"
    | "player_left"
    | "submission"
    | "vote"
    | "start_game"
    | "select_prompt"
    | "next_phase"
    | "kick_player";
  payload: Record<string, unknown>;
  senderId: string;
}
