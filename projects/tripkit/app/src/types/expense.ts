export interface Expense {
  id: string;
  trip_id: string;
  description: string;
  amount: number;
  currency: string;
  paid_by: string;
  category: ExpenseCategory;
  created_at: string;
  splits?: ExpenseSplit[];
}

export type ExpenseCategory =
  | "food"
  | "transport"
  | "accommodation"
  | "activity"
  | "shopping"
  | "other";

export const EXPENSE_CATEGORIES: { value: ExpenseCategory; label: string }[] = [
  { value: "food", label: "Food & Drinks" },
  { value: "transport", label: "Transport" },
  { value: "accommodation", label: "Accommodation" },
  { value: "activity", label: "Activities" },
  { value: "shopping", label: "Shopping" },
  { value: "other", label: "Other" },
];

export interface ExpenseSplit {
  id: string;
  expense_id: string;
  user_id: string;
  amount: number;
}

export interface Balance {
  from_user_id: string;
  to_user_id: string;
  amount: number;
  currency: string;
}

export interface CreateExpenseInput {
  trip_id: string;
  description: string;
  amount: number;
  currency?: string;
  category: ExpenseCategory;
  split_between: string[];
}
