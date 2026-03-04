import { db } from "./database.ts";
import type { Transaction, TransactionInput, TransactionFilter } from "@/types/transaction.ts";

export async function addTransaction(input: TransactionInput): Promise<number> {
  return db.transactions.add({
    ...input,
    createdAt: new Date().toISOString(),
  });
}

export async function updateTransaction(id: number, input: Partial<TransactionInput>): Promise<void> {
  await db.transactions.update(id, input);
}

export async function deleteTransaction(id: number): Promise<void> {
  await db.transactions.delete(id);
}

export async function getTransactions(filter?: TransactionFilter): Promise<Transaction[]> {
  let collection = db.transactions.orderBy("date").reverse();

  if (filter?.categoryId) {
    collection = db.transactions.where("categoryId").equals(filter.categoryId).reverse();
  }

  let results = await collection.toArray();

  if (filter?.dateFrom) {
    results = results.filter((t) => t.date >= filter.dateFrom!);
  }
  if (filter?.dateTo) {
    results = results.filter((t) => t.date <= filter.dateTo!);
  }
  if (filter?.type) {
    results = results.filter((t) => t.type === filter.type);
  }
  if (filter?.search) {
    const query = filter.search.toLowerCase();
    results = results.filter((t) => t.description.toLowerCase().includes(query));
  }

  return results;
}

export async function getTransactionsForMonth(year: number, month: number): Promise<Transaction[]> {
  const from = `${year}-${String(month).padStart(2, "0")}-01`;
  const lastDay = new Date(year, month, 0).getDate();
  const to = `${year}-${String(month).padStart(2, "0")}-${String(lastDay).padStart(2, "0")}`;

  return db.transactions
    .where("date")
    .between(from, to, true, true)
    .toArray();
}

export async function clearAllTransactions(): Promise<void> {
  await db.transactions.clear();
}
