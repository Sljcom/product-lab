export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      creators: {
        Row: {
          id: string;
          display_name: string;
          slug: string;
          bio: string | null;
          category: string | null;
          profile_photo_url: string | null;
          social_links: Json;
          page_theme: "light" | "dark" | "warm" | "minimal";
          monthly_goal: number | null;
          goal_label: string | null;
          show_supporter_count: boolean;
          show_recent_supporters: boolean;
          stripe_account_id: string | null;
          stripe_customer_id: string | null;
          plan: "free" | "pro";
          stripe_subscription_id: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          display_name: string;
          slug: string;
          bio?: string | null;
          category?: string | null;
          profile_photo_url?: string | null;
          social_links?: Json;
          page_theme?: "light" | "dark" | "warm" | "minimal";
          monthly_goal?: number | null;
          goal_label?: string | null;
          show_supporter_count?: boolean;
          show_recent_supporters?: boolean;
          stripe_account_id?: string | null;
          stripe_customer_id?: string | null;
          plan?: "free" | "pro";
          stripe_subscription_id?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["creators"]["Insert"]>;
        Relationships: [];
      };
      tiers: {
        Row: {
          id: string;
          creator_id: string;
          name: string;
          description: string | null;
          price: number;
          benefits: Json;
          display_order: number;
          is_active: boolean;
          stripe_price_id: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          creator_id: string;
          name: string;
          description?: string | null;
          price: number;
          benefits?: Json;
          display_order?: number;
          is_active?: boolean;
          stripe_price_id?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["tiers"]["Insert"]>;
        Relationships: [];
      };
      posts: {
        Row: {
          id: string;
          creator_id: string;
          title: string;
          body: string;
          visibility: "public" | "supporters" | "tier";
          tier_id: string | null;
          published_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          creator_id: string;
          title: string;
          body: string;
          visibility?: "public" | "supporters" | "tier";
          tier_id?: string | null;
          published_at?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["posts"]["Insert"]>;
        Relationships: [];
      };
      tips: {
        Row: {
          id: string;
          creator_id: string;
          amount: number;
          platform_fee: number | null;
          supporter_name: string | null;
          supporter_email: string | null;
          message: string | null;
          show_publicly: boolean;
          stripe_payment_intent_id: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          creator_id: string;
          amount: number;
          platform_fee?: number | null;
          supporter_name?: string | null;
          supporter_email?: string | null;
          message?: string | null;
          show_publicly?: boolean;
          stripe_payment_intent_id?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["tips"]["Insert"]>;
        Relationships: [];
      };
      subscriptions: {
        Row: {
          id: string;
          creator_id: string;
          tier_id: string | null;
          supporter_email: string;
          supporter_name: string | null;
          show_publicly: boolean;
          stripe_subscription_id: string | null;
          stripe_customer_id: string | null;
          status: "active" | "paused" | "cancelled";
          current_period_end: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          creator_id: string;
          tier_id?: string | null;
          supporter_email: string;
          supporter_name?: string | null;
          show_publicly?: boolean;
          stripe_subscription_id?: string | null;
          stripe_customer_id?: string | null;
          status?: "active" | "paused" | "cancelled";
          current_period_end?: string | null;
        };
        Update: Partial<
          Database["public"]["Tables"]["subscriptions"]["Insert"]
        >;
        Relationships: [];
      };
      page_views: {
        Row: {
          id: string;
          creator_id: string;
          referrer: string | null;
          viewed_at: string;
        };
        Insert: {
          id?: string;
          creator_id: string;
          referrer?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["page_views"]["Insert"]>;
        Relationships: [];
      };
      post_access_tokens: {
        Row: {
          id: string;
          post_id: string;
          supporter_email: string;
          token: string;
          expires_at: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          post_id: string;
          supporter_email: string;
          token: string;
          expires_at: string;
        };
        Update: Partial<
          Database["public"]["Tables"]["post_access_tokens"]["Insert"]
        >;
        Relationships: [];
      };
    };
    Views: Record<never, never>;
    Functions: Record<never, never>;
    Enums: Record<never, never>;
  };
}
