import Dexie, { type EntityTable } from "dexie";
import type { Transaction } from "@/types/transaction.ts";
import type { Category } from "@/types/category.ts";

export class CashPulseDB extends Dexie {
  transactions!: EntityTable<Transaction, "id">;
  categories!: EntityTable<Category, "id">;

  constructor() {
    super("cashpulse");
    this.version(1).stores({
      transactions: "++id, type, categoryId, date, createdAt",
      categories: "id, name, sortOrder",
    });
  }
}

export const db = new CashPulseDB();
