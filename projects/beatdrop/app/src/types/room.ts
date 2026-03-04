export interface JamRoom {
  id: string;
  name: string;
  hostUserId: string;
  kitId: string;
  bpm: number;
  isPrivate: boolean;
  roomCode: string;
  status: "waiting" | "active" | "closed";
  createdAt: string;
  playerCount: number;
}

export interface RoomPlayer {
  id: string;
  userId: string;
  displayName: string;
  avatarUrl: string;
  trackIndex: number;
  isHost: boolean;
}

export type RoomEvent =
  | { type: "grid:update"; trackIndex: number; step: number; active: boolean }
  | { type: "player:join"; player: RoomPlayer }
  | { type: "player:leave"; userId: string }
  | { type: "room:bpm"; bpm: number }
  | { type: "room:kit"; kitId: string }
  | { type: "room:close" }
  | { type: "chat:message"; userId: string; message: string; timestamp: string };
