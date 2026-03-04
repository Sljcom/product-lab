export interface Transaction {
  id?: number;
  amount: number;
  type: "expense" | "income";
  categoryId: string;
  description: string;
  date: string; // ISO date string YYYY-MM-DD
  createdAt: string; // ISO datetime string
}

export interface TransactionInput {
  amount: number;
  type: "expense" | "income";
  categoryId: string;
  description: string;
  date: string;
}

export interface TransactionFilter {
  categoryId?: string;
  dateFrom?: string;
  dateTo?: string;
  type?: "expense" | "income";
  search?: string;
}
