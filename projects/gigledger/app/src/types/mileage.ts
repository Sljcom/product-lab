export interface MileageEntry {
  id: string;
  user_id: string;
  miles: number;
  date: string;
  purpose: string;
  created_at: string;
}

export interface MileageEntryFormData {
  miles: number;
  date: string;
  purpose: string;
}

export interface MileageSummaryData {
  total_miles: number;
  total_deduction: number;
  entries_count: number;
  by_month: Array<{ month: string; miles: number; deduction: number }>;
}
