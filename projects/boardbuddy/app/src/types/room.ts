export type ScoringFormat = "points_up" | "points_down" | "rounds" | "categories";
export type RoomStatus = "lobby" | "active" | "completed";

export interface Room {
  id: string;
  code: string;
  name: string;
  scoring_format: ScoringFormat;
  categories: string[];
  point_increment: number;
  host_session_id: string;
  host_user_id: string | null;
  current_turn: number;
  status: RoomStatus;
  created_at: string;
  expires_at: string;
}

export interface RoomSettings {
  name: string;
  scoring_format: ScoringFormat;
  categories: string[];
  point_increment: number;
}
