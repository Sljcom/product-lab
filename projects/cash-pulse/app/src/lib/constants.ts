import type { Category, BudgetStatus } from "@/types/category.ts";
import type { CurrencyInfo, Currency } from "@/types/app.ts";

export const DEFAULT_CATEGORIES: Category[] = [
  { id: "food", name: "Food & Drink", icon: "Utensils", color: "#F59E0B", budget: 500, isCustom: false, sortOrder: 0 },
  { id: "transport", name: "Transport", icon: "Car", color: "#3B82F6", budget: 200, isCustom: false, sortOrder: 1 },
  { id: "housing", name: "Housing", icon: "Home", color: "#8B5CF6", budget: 1500, isCustom: false, sortOrder: 2 },
  { id: "entertainment", name: "Entertainment", icon: "Gamepad2", color: "#EC4899", budget: 150, isCustom: false, sortOrder: 3 },
  { id: "shopping", name: "Shopping", icon: "ShoppingBag", color: "#14B8A6", budget: 300, isCustom: false, sortOrder: 4 },
  { id: "health", name: "Health", icon: "Heart", color: "#EF4444", budget: 200, isCustom: false, sortOrder: 5 },
  { id: "bills", name: "Bills", icon: "Receipt", color: "#6366F1", budget: 400, isCustom: false, sortOrder: 6 },
  { id: "savings", name: "Savings", icon: "PiggyBank", color: "#10B981", budget: 500, isCustom: false, sortOrder: 7 },
  { id: "income", name: "Income", icon: "Wallet", color: "#22C55E", budget: 0, isCustom: false, sortOrder: 8 },
];

export const CURRENCIES: CurrencyInfo[] = [
  { code: "USD", symbol: "$", name: "US Dollar" },
  { code: "EUR", symbol: "\u20AC", name: "Euro" },
  { code: "GBP", symbol: "\u00A3", name: "British Pound" },
  { code: "CAD", symbol: "CA$", name: "Canadian Dollar" },
  { code: "AUD", symbol: "A$", name: "Australian Dollar" },
  { code: "JPY", symbol: "\u00A5", name: "Japanese Yen" },
  { code: "NOK", symbol: "kr", name: "Norwegian Krone" },
  { code: "SEK", symbol: "kr", name: "Swedish Krona" },
  { code: "CHF", symbol: "CHF", name: "Swiss Franc" },
  { code: "INR", symbol: "\u20B9", name: "Indian Rupee" },
];

export function getCurrencySymbol(code: Currency): string {
  return CURRENCIES.find((c) => c.code === code)?.symbol ?? "$";
}

export function getThermometerColor(percentage: number): string {
  if (percentage <= 60) return "var(--color-success-500)";
  if (percentage <= 85) return "var(--color-warning-500)";
  return "var(--color-danger-500)";
}

export function getThermometerColorClass(percentage: number): string {
  if (percentage <= 60) return "bg-success-500";
  if (percentage <= 85) return "bg-warning-500";
  return "bg-danger-500";
}

export function emptyBudgetStatus(cat: Category, daysLeft: number): BudgetStatus {
  return {
    categoryId: cat.id,
    categoryName: cat.name,
    icon: cat.icon,
    color: cat.color,
    budget: cat.budget,
    spent: 0,
    remaining: cat.budget,
    percentage: 0,
    daysLeft,
  };
}
