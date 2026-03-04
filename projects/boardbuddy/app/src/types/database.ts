export interface Database {
  public: {
    Tables: {
      rooms: {
        Row: {
          id: string;
          code: string;
          name: string;
          scoring_format: string;
          categories: string[];
          point_increment: number;
          host_session_id: string;
          host_user_id: string | null;
          current_turn: number;
          status: string;
          created_at: string;
          expires_at: string;
        };
        Insert: {
          id?: string;
          code: string;
          name: string;
          scoring_format: string;
          categories?: string[];
          point_increment?: number;
          host_session_id: string;
          host_user_id?: string | null;
          current_turn?: number;
          status?: string;
          created_at?: string;
          expires_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["rooms"]["Insert"]>;
      };
      players: {
        Row: {
          id: string;
          room_id: string;
          user_id: string | null;
          session_id: string;
          display_name: string;
          color: string;
          position: number;
          is_connected: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          room_id: string;
          user_id?: string | null;
          session_id: string;
          display_name: string;
          color: string;
          position: number;
          is_connected?: boolean;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["players"]["Insert"]>;
      };
      scores: {
        Row: {
          id: string;
          room_id: string;
          player_id: string;
          round: number | null;
          category: string | null;
          value: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          room_id: string;
          player_id: string;
          round?: number | null;
          category?: string | null;
          value: number;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["scores"]["Insert"]>;
      };
      games: {
        Row: {
          id: string;
          room_code: string;
          name: string;
          scoring_format: string;
          final_scores: string;
          winner_name: string;
          player_count: number;
          played_at: string;
          created_by: string | null;
        };
        Insert: {
          id?: string;
          room_code: string;
          name: string;
          scoring_format: string;
          final_scores: string;
          winner_name: string;
          player_count: number;
          played_at?: string;
          created_by?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["games"]["Insert"]>;
      };
    };
  };
}
