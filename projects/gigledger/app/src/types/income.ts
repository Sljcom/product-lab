export type SourceType = "rideshare" | "delivery" | "freelance" | "marketplace" | "other";

export interface IncomeSource {
  id: string;
  user_id: string;
  name: string;
  source_type: SourceType;
  archived_at: string | null;
  created_at: string;
}

export interface IncomeEntry {
  id: string;
  user_id: string;
  source_id: string;
  amount: number;
  date: string; // ISO date string YYYY-MM-DD
  note: string | null;
  created_at: string;
  income_sources?: IncomeSource;
}

export interface IncomeEntryFormData {
  source_id: string;
  amount: number;
  date: string;
  note?: string;
}

export interface IncomeSourceFormData {
  name: string;
  source_type: SourceType;
}

export interface MonthlySummary {
  month: string; // YYYY-MM
  total: number;
  by_source: Record<string, number>;
}
