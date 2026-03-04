// Generated types placeholder — in production, use `supabase gen types typescript`
// These types mirror our database schema for full type safety

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          display_name: string;
          avatar_url: string | null;
          bio: string | null;
          xp: number;
          level: number;
          streak_days: number;
          streak_last_date: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          display_name: string;
          avatar_url?: string | null;
          bio?: string | null;
          xp?: number;
          level?: number;
          streak_days?: number;
          streak_last_date?: string | null;
        };
        Update: {
          display_name?: string;
          avatar_url?: string | null;
          bio?: string | null;
          xp?: number;
          level?: number;
          streak_days?: number;
          streak_last_date?: string | null;
          updated_at?: string;
        };
      };
      challenges: {
        Row: {
          id: string;
          creator_id: string;
          title: string;
          description: string | null;
          activity_type: string;
          custom_activity_name: string | null;
          unit: string;
          daily_goal: number | null;
          start_date: string;
          end_date: string;
          is_public: boolean;
          slug: string;
          participant_count: number;
          status: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          creator_id: string;
          title: string;
          description?: string | null;
          activity_type: string;
          custom_activity_name?: string | null;
          unit?: string;
          daily_goal?: number | null;
          start_date: string;
          end_date: string;
          is_public?: boolean;
          slug: string;
          participant_count?: number;
          status?: string;
        };
        Update: {
          title?: string;
          description?: string | null;
          activity_type?: string;
          custom_activity_name?: string | null;
          unit?: string;
          daily_goal?: number | null;
          start_date?: string;
          end_date?: string;
          is_public?: boolean;
          slug?: string;
          participant_count?: number;
          status?: string;
        };
      };
      challenge_participants: {
        Row: {
          id: string;
          challenge_id: string;
          user_id: string;
          joined_at: string;
          total_value: number;
        };
        Insert: {
          id?: string;
          challenge_id: string;
          user_id: string;
          total_value?: number;
        };
        Update: {
          total_value?: number;
        };
      };
      activity_logs: {
        Row: {
          id: string;
          challenge_id: string;
          user_id: string;
          value: number;
          note: string | null;
          photo_url: string | null;
          logged_date: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          challenge_id: string;
          user_id: string;
          value: number;
          note?: string | null;
          photo_url?: string | null;
          logged_date?: string;
        };
        Update: {
          value?: number;
          note?: string | null;
          photo_url?: string | null;
        };
      };
      reactions: {
        Row: {
          id: string;
          activity_log_id: string;
          user_id: string;
          emoji: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          activity_log_id: string;
          user_id: string;
          emoji: string;
        };
        Update: Record<string, never>;
      };
      user_badges: {
        Row: {
          id: string;
          user_id: string;
          badge_type: string;
          earned_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          badge_type: string;
        };
        Update: Record<string, never>;
      };
      notifications: {
        Row: {
          id: string;
          user_id: string;
          type: string;
          title: string;
          body: string | null;
          data: Record<string, unknown> | null;
          is_read: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          type: string;
          title: string;
          body?: string | null;
          data?: Record<string, unknown> | null;
          is_read?: boolean;
        };
        Update: {
          is_read?: boolean;
        };
      };
      cookie_consents: {
        Row: {
          id: string;
          user_id: string | null;
          session_id: string | null;
          analytics: boolean;
          marketing: boolean;
          consented_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          session_id?: string | null;
          analytics?: boolean;
          marketing?: boolean;
        };
        Update: {
          analytics?: boolean;
          marketing?: boolean;
        };
      };
    };
  };
}
