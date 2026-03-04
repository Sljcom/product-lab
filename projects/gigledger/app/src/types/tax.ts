export type FilingStatus = "single" | "mfj" | "hoh";

export const FILING_STATUS_LABELS: Record<FilingStatus, string> = {
  single: "Single",
  mfj: "Married Filing Jointly",
  hoh: "Head of Household",
};

export interface TaxProfile {
  id: string;
  user_id: string;
  filing_status: FilingStatus;
  w2_income_estimate: number;
  state: string;
  created_at: string;
  updated_at: string;
}

export interface TaxProfileFormData {
  filing_status: FilingStatus;
  w2_income_estimate: number;
  state: string;
}

export interface QuarterlyTaxEstimate {
  quarter: 1 | 2 | 3 | 4;
  due_date: string;
  gross_income: number;
  expenses: number;
  mileage_deduction: number;
  net_income: number;
  se_tax: number;
  federal_income_tax: number;
  total_owed: number;
  is_due_soon: boolean; // within 14 days
  is_past_due: boolean;
}

export interface AnnualTaxSummary {
  year: number;
  total_gross_income: number;
  total_expenses: number;
  total_mileage_deduction: number;
  net_income: number;
  se_tax: number;
  federal_income_tax: number;
  total_tax_liability: number;
  effective_tax_rate: number;
  quarters: QuarterlyTaxEstimate[];
}
