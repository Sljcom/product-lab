import { db } from "./database.ts";
import type { Category, CategoryInput } from "@/types/category.ts";
import { DEFAULT_CATEGORIES } from "@/lib/constants.ts";

export async function initCategories(selectedIds: string[]): Promise<void> {
  const existing = await db.categories.count();
  if (existing > 0) return;

  const cats = DEFAULT_CATEGORIES
    .filter((c) => selectedIds.includes(c.id))
    .map((c, i) => ({ ...c, sortOrder: i }));

  await db.categories.bulkAdd(cats);
}

export async function getCategories(): Promise<Category[]> {
  return db.categories.orderBy("sortOrder").toArray();
}

export async function addCategory(input: CategoryInput): Promise<string> {
  const id = `custom-${Date.now()}`;
  const count = await db.categories.count();
  await db.categories.add({
    id,
    ...input,
    isCustom: true,
    sortOrder: count,
  });
  return id;
}

export async function updateCategory(id: string, input: Partial<CategoryInput>): Promise<void> {
  await db.categories.update(id, input);
}

export async function deleteCategory(id: string): Promise<void> {
  await db.categories.delete(id);
}

export async function clearAllCategories(): Promise<void> {
  await db.categories.clear();
}
