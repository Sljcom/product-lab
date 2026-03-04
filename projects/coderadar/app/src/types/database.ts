export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          github_username: string | null;
          avatar_url: string | null;
          email: string | null;
          plan: "free" | "starter" | "pro" | "team";
          stripe_customer_id: string | null;
          stripe_subscription_id: string | null;
          email_reports_enabled: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          github_username?: string | null;
          avatar_url?: string | null;
          email?: string | null;
          plan?: "free" | "starter" | "pro" | "team";
          stripe_customer_id?: string | null;
          stripe_subscription_id?: string | null;
          email_reports_enabled?: boolean;
        };
        Update: Partial<Database["public"]["Tables"]["profiles"]["Insert"]>;
      };
      repos: {
        Row: {
          id: string;
          user_id: string;
          github_repo_id: number;
          full_name: string;
          default_branch: string;
          is_private: boolean;
          language: string | null;
          last_scanned_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          github_repo_id: number;
          full_name: string;
          default_branch?: string;
          is_private?: boolean;
          language?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["repos"]["Insert"]>;
      };
      scans: {
        Row: {
          id: string;
          repo_id: string;
          status: "pending" | "running" | "completed" | "failed";
          ship_confidence_score: number | null;
          security_score: number | null;
          dependency_score: number | null;
          maintainability_score: number | null;
          test_coverage_score: number | null;
          security_grade: string | null;
          dependency_grade: string | null;
          maintainability_grade: string | null;
          test_coverage_grade: string | null;
          security_findings: unknown;
          dependency_findings: unknown;
          maintainability_findings: unknown;
          test_coverage_findings: unknown;
          summary_text: string | null;
          scan_duration_ms: number | null;
          triggered_by: "manual" | "scheduled" | "webhook";
          created_at: string;
          completed_at: string | null;
        };
        Insert: {
          id?: string;
          repo_id: string;
          status?: "pending" | "running" | "completed" | "failed";
          ship_confidence_score?: number | null;
          security_score?: number | null;
          dependency_score?: number | null;
          maintainability_score?: number | null;
          test_coverage_score?: number | null;
          security_grade?: string | null;
          dependency_grade?: string | null;
          maintainability_grade?: string | null;
          test_coverage_grade?: string | null;
          security_findings?: unknown;
          dependency_findings?: unknown;
          maintainability_findings?: unknown;
          test_coverage_findings?: unknown;
          summary_text?: string | null;
          scan_duration_ms?: number | null;
          triggered_by?: "manual" | "scheduled" | "webhook";
        };
        Update: Partial<Database["public"]["Tables"]["scans"]["Insert"]>;
      };
      subscription_events: {
        Row: {
          id: string;
          user_id: string;
          stripe_event_id: string;
          event_type: string;
          plan: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          stripe_event_id: string;
          event_type: string;
          plan: string;
        };
        Update: Partial<
          Database["public"]["Tables"]["subscription_events"]["Insert"]
        >;
      };
    };
  };
}
