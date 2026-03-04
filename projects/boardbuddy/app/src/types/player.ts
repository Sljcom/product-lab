export interface Player {
  id: string;
  room_id: string;
  user_id: string | null;
  session_id: string;
  display_name: string;
  color: string;
  position: number;
  is_connected: boolean;
  created_at: string;
}

export interface PlayerScore {
  player_id: string;
  display_name: string;
  color: string;
  total: number;
  rounds: Record<number, number>;
  categories: Record<string, number>;
}
