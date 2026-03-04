export interface AppSettings {
  currency: Currency;
  budgetPeriod: BudgetPeriod;
  hasCompletedOnboarding: boolean;
  theme: "light" | "dark" | "system";
}

export type Currency = "USD" | "EUR" | "GBP" | "CAD" | "AUD" | "JPY" | "NOK" | "SEK" | "CHF" | "INR";

export type BudgetPeriod = "monthly" | "weekly" | "biweekly";

export interface CurrencyInfo {
  code: Currency;
  symbol: string;
  name: string;
}

export interface DateRange {
  from: string;
  to: string;
}
