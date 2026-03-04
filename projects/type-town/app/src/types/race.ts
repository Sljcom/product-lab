export type RaceStatus = "waiting" | "countdown" | "racing" | "finished";

export interface RaceRoom {
  id: string;
  passageId: string;
  status: RaceStatus;
  isPrivate: boolean;
  createdBy: string | null;
  maxPlayers: number;
  startsAt: string | null;
  createdAt: string;
}

export interface RaceParticipant {
  id: string;
  roomId: string;
  userId: string | null;
  guestName: string | null;
  displayName: string;
  joinedAt: string;
  progress: number;
  wpm: number;
  finished: boolean;
  color: string;
}

export interface RaceResult {
  id: string;
  roomId: string;
  userId: string | null;
  guestName: string | null;
  displayName: string;
  wpm: number;
  accuracy: number;
  timeSeconds: number;
  rank: number;
  completedAt: string;
}

export interface RaceProgress {
  participantId: string;
  charIndex: number;
  wpm: number;
  timestamp: number;
}
