export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          display_name: string | null;
          avatar_index: number;
          strategy: "snowball" | "avalanche" | "custom";
          extra_payment: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          display_name?: string | null;
          avatar_index?: number;
          strategy?: "snowball" | "avalanche" | "custom";
          extra_payment?: number;
        };
        Update: {
          display_name?: string | null;
          avatar_index?: number;
          strategy?: "snowball" | "avalanche" | "custom";
          extra_payment?: number;
        };
      };
      debts: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          type: "credit_card" | "student_loan" | "car_loan" | "medical" | "personal" | "mortgage" | "other";
          original_balance: number;
          current_balance: number;
          apr: number;
          minimum_payment: number;
          due_day: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          name: string;
          type: "credit_card" | "student_loan" | "car_loan" | "medical" | "personal" | "mortgage" | "other";
          original_balance: number;
          current_balance: number;
          apr: number;
          minimum_payment: number;
          due_day: number;
        };
        Update: {
          name?: string;
          type?: "credit_card" | "student_loan" | "car_loan" | "medical" | "personal" | "mortgage" | "other";
          current_balance?: number;
          apr?: number;
          minimum_payment?: number;
          due_day?: number;
        };
      };
      payments: {
        Row: {
          id: string;
          debt_id: string;
          user_id: string;
          amount: number;
          date: string;
          note: string | null;
          created_at: string;
        };
        Insert: {
          debt_id: string;
          user_id: string;
          amount: number;
          date: string;
          note?: string | null;
        };
        Update: {
          amount?: number;
          date?: string;
          note?: string | null;
        };
      };
      badges: {
        Row: {
          id: string;
          user_id: string;
          badge_id: string;
          earned_at: string;
        };
        Insert: {
          user_id: string;
          badge_id: string;
        };
        Update: Record<string, never>;
      };
      subscriptions: {
        Row: {
          id: string;
          user_id: string;
          tier: "free" | "pro";
          plan: "monthly" | "annual" | "lifetime" | null;
          stripe_customer_id: string | null;
          stripe_subscription_id: string | null;
          status: "active" | "canceled" | "past_due" | "none";
          current_period_end: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          tier?: "free" | "pro";
          plan?: "monthly" | "annual" | "lifetime" | null;
          stripe_customer_id?: string | null;
          stripe_subscription_id?: string | null;
          status?: "active" | "canceled" | "past_due" | "none";
          current_period_end?: string | null;
        };
        Update: {
          tier?: "free" | "pro";
          plan?: "monthly" | "annual" | "lifetime" | null;
          stripe_customer_id?: string | null;
          stripe_subscription_id?: string | null;
          status?: "active" | "canceled" | "past_due" | "none";
          current_period_end?: string | null;
        };
      };
    };
  };
}
