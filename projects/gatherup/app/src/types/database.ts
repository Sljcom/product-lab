export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          name: string;
          email: string;
          avatar_url: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          name: string;
          email: string;
          avatar_url?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          email?: string;
          avatar_url?: string | null;
        };
        Relationships: [];
      };
      events: {
        Row: {
          id: string;
          host_id: string;
          slug: string;
          title: string;
          description: string | null;
          date_time: string;
          location: string | null;
          theme: string;
          is_recurring: boolean;
          recurrence_rule: string | null;
          dietary_enabled: boolean;
          status: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          host_id: string;
          slug: string;
          title: string;
          description?: string | null;
          date_time: string;
          location?: string | null;
          theme?: string;
          is_recurring?: boolean;
          recurrence_rule?: string | null;
          dietary_enabled?: boolean;
          status?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          title?: string;
          description?: string | null;
          date_time?: string;
          location?: string | null;
          theme?: string;
          is_recurring?: boolean;
          recurrence_rule?: string | null;
          dietary_enabled?: boolean;
          status?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "events_host_id_fkey";
            columns: ["host_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      rsvps: {
        Row: {
          id: string;
          event_id: string;
          guest_name: string;
          guest_email: string | null;
          status: string;
          plus_one: boolean;
          plus_one_name: string | null;
          dietary_prefs: string[];
          dietary_other: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          event_id: string;
          guest_name: string;
          guest_email?: string | null;
          status: string;
          plus_one?: boolean;
          plus_one_name?: string | null;
          dietary_prefs?: string[];
          dietary_other?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          guest_name?: string;
          guest_email?: string | null;
          status?: string;
          plus_one?: boolean;
          plus_one_name?: string | null;
          dietary_prefs?: string[];
          dietary_other?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "rsvps_event_id_fkey";
            columns: ["event_id"];
            isOneToOne: false;
            referencedRelation: "events";
            referencedColumns: ["id"];
          },
        ];
      };
      potluck_items: {
        Row: {
          id: string;
          event_id: string;
          item_name: string;
          claimed_by: string | null;
          claimed_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          event_id: string;
          item_name: string;
          claimed_by?: string | null;
          claimed_at?: string | null;
          created_at?: string;
        };
        Update: {
          item_name?: string;
          claimed_by?: string | null;
          claimed_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "potluck_items_event_id_fkey";
            columns: ["event_id"];
            isOneToOne: false;
            referencedRelation: "events";
            referencedColumns: ["id"];
          },
        ];
      };
      event_updates: {
        Row: {
          id: string;
          event_id: string;
          message: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          event_id: string;
          message: string;
          created_at?: string;
        };
        Update: {
          message?: string;
        };
        Relationships: [
          {
            foreignKeyName: "event_updates_event_id_fkey";
            columns: ["event_id"];
            isOneToOne: false;
            referencedRelation: "events";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}

export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type Event = Database["public"]["Tables"]["events"]["Row"];
export type Rsvp = Database["public"]["Tables"]["rsvps"]["Row"];
export type PotluckItem = Database["public"]["Tables"]["potluck_items"]["Row"];
export type EventUpdate = Database["public"]["Tables"]["event_updates"]["Row"];
