import type { FilingStatus } from "@/types/tax";

// IRS standard mileage rates (business use)
export const IRS_MILEAGE_RATES: Record<number, number> = {
  2024: 0.67,
  2025: 0.70,
  2026: 0.70, // Updated when IRS announces
};

export const SE_TAX_RATE = 0.153; // 15.3%
export const SE_INCOME_ADJUSTMENT = 0.9235; // IRS formula: 92.35%
export const SE_TAX_DEDUCTIBLE_RATE = 0.5; // 50% of SE tax is deductible

// Standard deductions by filing status and year
export const STANDARD_DEDUCTIONS: Record<number, Record<FilingStatus, number>> = {
  2024: { single: 14600, mfj: 29200, hoh: 21900 },
  2025: { single: 15000, mfj: 30000, hoh: 22500 },
  2026: { single: 15350, mfj: 30700, hoh: 23000 },
};

// Federal income tax brackets (2026 estimates)
export interface TaxBracket {
  rate: number;
  min: number;
  max: number;
}

export const FEDERAL_BRACKETS_2026: Record<FilingStatus, TaxBracket[]> = {
  single: [
    { rate: 0.10, min: 0, max: 11925 },
    { rate: 0.12, min: 11925, max: 48475 },
    { rate: 0.22, min: 48475, max: 103350 },
    { rate: 0.24, min: 103350, max: 197300 },
    { rate: 0.32, min: 197300, max: 250525 },
    { rate: 0.35, min: 250525, max: 626350 },
    { rate: 0.37, min: 626350, max: Infinity },
  ],
  mfj: [
    { rate: 0.10, min: 0, max: 23850 },
    { rate: 0.12, min: 23850, max: 96950 },
    { rate: 0.22, min: 96950, max: 206700 },
    { rate: 0.24, min: 206700, max: 394600 },
    { rate: 0.32, min: 394600, max: 501050 },
    { rate: 0.35, min: 501050, max: 751600 },
    { rate: 0.37, min: 751600, max: Infinity },
  ],
  hoh: [
    { rate: 0.10, min: 0, max: 17000 },
    { rate: 0.12, min: 17000, max: 64850 },
    { rate: 0.22, min: 64850, max: 103350 },
    { rate: 0.24, min: 103350, max: 197300 },
    { rate: 0.32, min: 197300, max: 250500 },
    { rate: 0.35, min: 250500, max: 626350 },
    { rate: 0.37, min: 626350, max: Infinity },
  ],
};

// IRS quarterly payment due dates (approximate — April 15, June 16, Sept 15, Jan 15)
export function getQuarterlyDueDates(year: number): Record<1 | 2 | 3 | 4, Date> {
  return {
    1: new Date(`${year}-04-15`),
    2: new Date(`${year}-06-16`),
    3: new Date(`${year}-09-15`),
    4: new Date(`${year + 1}-01-15`),
  };
}

export function getCurrentQuarter(): 1 | 2 | 3 | 4 {
  const month = new Date().getMonth() + 1; // 1-12
  if (month <= 3) return 1;
  if (month <= 5) return 2;
  if (month <= 8) return 3;
  return 4;
}

export function getQuarterDateRange(quarter: 1 | 2 | 3 | 4, year: number): { start: Date; end: Date } {
  const ranges: Record<1 | 2 | 3 | 4, { start: Date; end: Date }> = {
    1: { start: new Date(`${year}-01-01`), end: new Date(`${year}-03-31`) },
    2: { start: new Date(`${year}-04-01`), end: new Date(`${year}-05-31`) },
    3: { start: new Date(`${year}-06-01`), end: new Date(`${year}-08-31`) },
    4: { start: new Date(`${year}-09-01`), end: new Date(`${year}-12-31`) },
  };
  return ranges[quarter];
}
