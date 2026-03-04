import type { BoardState, ActivePiece, MatchConfig } from "@polyduel/shared";

export interface QueueEntry {
  socketId: string;
  name: string;
  rating: number;
  joinedAt: number;
}

export interface ActiveMatch {
  matchId: string;
  config: MatchConfig;
  player1: MatchPlayer;
  player2: MatchPlayer;
  startedAt: number;
  tickInterval: ReturnType<typeof setInterval> | null;
}

export interface MatchPlayer {
  socketId: string;
  name: string;
  rating: number;
  board: BoardState;
  activePiece: ActivePiece | null;
  nextPieces: string[];
  alive: boolean;
  seed: number;
}

export interface FriendRoom {
  roomId: string;
  hostSocketId: string;
  hostName: string;
  createdAt: number;
}
