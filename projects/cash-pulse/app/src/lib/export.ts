import { db } from "@/db/database.ts";
import type { Transaction } from "@/types/transaction.ts";
import type { Category } from "@/types/category.ts";

export async function exportAsCSV(): Promise<string> {
  const transactions = await db.transactions.toArray();
  const categories = await db.categories.toArray();
  const catMap = new Map(categories.map((c) => [c.id, c.name]));

  const header = "Date,Type,Category,Amount,Description";
  const rows = transactions.map((t) => {
    const cat = catMap.get(t.categoryId) ?? "Unknown";
    const desc = /[,"\n\r]/.test(t.description)
      ? `"${t.description.replace(/"/g, '""')}"`
      : t.description;
    const catStr = /[,"\n\r]/.test(cat) ? `"${cat.replace(/"/g, '""')}"` : cat;
    return `${t.date},${t.type},${catStr},${t.amount},${desc}`;
  });

  return [header, ...rows].join("\n");
}

export async function exportAsJSON(): Promise<string> {
  const transactions = await db.transactions.toArray();
  const categories = await db.categories.toArray();

  return JSON.stringify(
    {
      exportDate: new Date().toISOString(),
      version: 1,
      categories,
      transactions,
    },
    null,
    2,
  );
}

export function downloadFile(content: string, filename: string, mime: string): void {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export async function importFromJSON(jsonStr: string): Promise<{ transactions: number; categories: number }> {
  const data = JSON.parse(jsonStr) as { transactions: Transaction[]; categories: Category[] };

  if (data.categories?.length) {
    await db.categories.bulkPut(data.categories);
  }
  if (data.transactions?.length) {
    const toAdd = data.transactions.map(({ id: _id, ...rest }) => rest);
    await db.transactions.bulkAdd(toAdd as Transaction[]);
  }

  return {
    transactions: data.transactions?.length ?? 0,
    categories: data.categories?.length ?? 0,
  };
}
