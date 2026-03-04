export interface Category {
  id: string;
  name: string;
  icon: string; // Lucide icon name
  color: string; // Hex color
  budget: number; // Monthly budget limit
  isCustom: boolean;
  sortOrder: number;
}

export interface CategoryInput {
  name: string;
  icon: string;
  color: string;
  budget: number;
}

export interface BudgetStatus {
  categoryId: string;
  categoryName: string;
  icon: string;
  color: string;
  budget: number;
  spent: number;
  remaining: number;
  percentage: number;
  daysLeft: number;
}
