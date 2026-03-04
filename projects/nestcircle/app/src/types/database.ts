export type CircleCategory =
  | "book-club"
  | "running"
  | "craft"
  | "study"
  | "neighborhood"
  | "gaming"
  | "fitness"
  | "creative"
  | "general";

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          display_name: string;
          avatar_url: string | null;
          bio: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          display_name: string;
          avatar_url?: string | null;
          bio?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          display_name?: string;
          avatar_url?: string | null;
          bio?: string | null;
          updated_at?: string;
        };
      };
      circles: {
        Row: {
          id: string;
          slug: string;
          name: string;
          description: string | null;
          category: string;
          cover_image_url: string | null;
          owner_id: string;
          invite_code: string;
          is_public: boolean;
          max_members: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          name: string;
          description?: string | null;
          category?: string;
          cover_image_url?: string | null;
          owner_id: string;
          invite_code: string;
          is_public?: boolean;
          max_members?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          slug?: string;
          name?: string;
          description?: string | null;
          category?: string;
          cover_image_url?: string | null;
          is_public?: boolean;
          max_members?: number;
          updated_at?: string;
        };
      };
      members: {
        Row: {
          id: string;
          circle_id: string;
          user_id: string;
          role: "owner" | "admin" | "member";
          joined_at: string;
        };
        Insert: {
          id?: string;
          circle_id: string;
          user_id: string;
          role?: "owner" | "admin" | "member";
          joined_at?: string;
        };
        Update: {
          role?: "owner" | "admin" | "member";
        };
      };
      topics: {
        Row: {
          id: string;
          circle_id: string;
          name: string;
          slug: string;
          description: string | null;
          sort_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          circle_id: string;
          name: string;
          slug: string;
          description?: string | null;
          sort_order?: number;
          created_at?: string;
        };
        Update: {
          name?: string;
          slug?: string;
          description?: string | null;
          sort_order?: number;
        };
      };
      posts: {
        Row: {
          id: string;
          circle_id: string;
          topic_id: string;
          author_id: string;
          title: string;
          body: string;
          is_pinned: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          circle_id: string;
          topic_id: string;
          author_id: string;
          title: string;
          body: string;
          is_pinned?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          title?: string;
          body?: string;
          is_pinned?: boolean;
          updated_at?: string;
        };
      };
      comments: {
        Row: {
          id: string;
          post_id: string;
          author_id: string;
          body: string;
          parent_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          post_id: string;
          author_id: string;
          body: string;
          parent_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          body?: string;
          updated_at?: string;
        };
      };
      events: {
        Row: {
          id: string;
          circle_id: string;
          created_by: string;
          title: string;
          description: string | null;
          location: string | null;
          starts_at: string;
          ends_at: string | null;
          is_recurring: boolean;
          recurrence_rule: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          circle_id: string;
          created_by: string;
          title: string;
          description?: string | null;
          location?: string | null;
          starts_at: string;
          ends_at?: string | null;
          is_recurring?: boolean;
          recurrence_rule?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          title?: string;
          description?: string | null;
          location?: string | null;
          starts_at?: string;
          ends_at?: string | null;
          is_recurring?: boolean;
          recurrence_rule?: string | null;
          updated_at?: string;
        };
      };
      rsvps: {
        Row: {
          id: string;
          event_id: string;
          user_id: string | null;
          guest_name: string | null;
          guest_email: string | null;
          status: "going" | "maybe" | "not_going";
          created_at: string;
        };
        Insert: {
          id?: string;
          event_id: string;
          user_id?: string | null;
          guest_name?: string | null;
          guest_email?: string | null;
          status?: "going" | "maybe" | "not_going";
          created_at?: string;
        };
        Update: {
          status?: "going" | "maybe" | "not_going";
          guest_name?: string | null;
          guest_email?: string | null;
        };
      };
      resources: {
        Row: {
          id: string;
          circle_id: string;
          added_by: string;
          title: string;
          description: string | null;
          url: string | null;
          file_url: string | null;
          category: string | null;
          is_pinned: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          circle_id: string;
          added_by: string;
          title: string;
          description?: string | null;
          url?: string | null;
          file_url?: string | null;
          category?: string | null;
          is_pinned?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          title?: string;
          description?: string | null;
          url?: string | null;
          file_url?: string | null;
          category?: string | null;
          is_pinned?: boolean;
          updated_at?: string;
        };
      };
      notification_preferences: {
        Row: {
          id: string;
          user_id: string;
          circle_id: string;
          email_posts: boolean;
          email_events: boolean;
          email_reminders: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          circle_id: string;
          email_posts?: boolean;
          email_events?: boolean;
          email_reminders?: boolean;
          created_at?: string;
        };
        Update: {
          email_posts?: boolean;
          email_events?: boolean;
          email_reminders?: boolean;
        };
      };
    };
  };
}

export type Circle = Database["public"]["Tables"]["circles"]["Row"];
export type Member = Database["public"]["Tables"]["members"]["Row"];
export type Topic = Database["public"]["Tables"]["topics"]["Row"];
export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type RsvpStatus = Database["public"]["Tables"]["rsvps"]["Row"]["status"];
