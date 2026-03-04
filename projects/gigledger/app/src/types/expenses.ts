export type ExpenseCategory =
  | "vehicle"
  | "phone"
  | "supplies"
  | "equipment"
  | "platform_fee"
  | "home_office"
  | "other";

export const EXPENSE_CATEGORY_LABELS: Record<ExpenseCategory, string> = {
  vehicle: "Vehicle & Fuel",
  phone: "Phone & Data",
  supplies: "Supplies",
  equipment: "Equipment",
  platform_fee: "Platform Fees",
  home_office: "Home Office",
  other: "Other",
};

export interface ExpenseEntry {
  id: string;
  user_id: string;
  category: ExpenseCategory;
  amount: number;
  date: string;
  note: string | null;
  receipt_url: string | null;
  created_at: string;
}

export interface ExpenseEntryFormData {
  category: ExpenseCategory;
  amount: number;
  date: string;
  note?: string;
}

export interface ExpenseCategorySummary {
  category: ExpenseCategory;
  total: number;
  count: number;
}
