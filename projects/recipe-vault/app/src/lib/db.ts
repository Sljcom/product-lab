import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
import type { Recipe } from '../types/recipe';
import type { MealPlan } from '../types/mealPlan';

interface RecipeVaultDB extends DBSchema {
  recipes: {
    key: string;
    value: Recipe;
  };
  mealPlans: {
    key: string;
    value: MealPlan;
  };
  syncLog: {
    key: string;
    value: { id: string; type: string; synced: boolean; timestamp: number };
  };
}

let db: IDBPDatabase<RecipeVaultDB> | null = null;

export async function initDB(): Promise<IDBPDatabase<RecipeVaultDB>> {
  if (db) return db;

  db = await openDB<RecipeVaultDB>('recipe-vault', 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains('recipes')) {
        db.createObjectStore('recipes', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('mealPlans')) {
        db.createObjectStore('mealPlans', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('syncLog')) {
        db.createObjectStore('syncLog', { keyPath: 'id' });
      }
    },
  });

  return db;
}

export async function saveRecipe(recipe: Recipe): Promise<void> {
  const database = await initDB();
  await database.put('recipes', recipe);
}

export async function getRecipe(id: string): Promise<Recipe | undefined> {
  const database = await initDB();
  return database.get('recipes', id);
}

export async function getAllRecipes(): Promise<Recipe[]> {
  const database = await initDB();
  return database.getAll('recipes');
}

export async function getAllUserRecipes(userId?: string): Promise<Recipe[]> {
  const database = await initDB();
  if (!userId) return database.getAll('recipes');
  const all = await database.getAll('recipes');
  return all.filter((r) => r.userId === userId);
}

export async function deleteRecipe(id: string): Promise<void> {
  const database = await initDB();
  await database.delete('recipes', id);
}

export async function saveMealPlan(mealPlan: MealPlan): Promise<void> {
  const database = await initDB();
  await database.put('mealPlans', mealPlan);
}

export async function getMealPlan(id: string): Promise<MealPlan | undefined> {
  const database = await initDB();
  return database.get('mealPlans', id);
}

export async function getUserMealPlans(userId?: string): Promise<MealPlan[]> {
  const database = await initDB();
  const all = await database.getAll('mealPlans');
  if (!userId) return all;
  return all.filter((p) => p.userId === userId);
}

export async function deleteMealPlan(id: string): Promise<void> {
  const database = await initDB();
  await database.delete('mealPlans', id);
}

export async function markSynced(id: string, type: string): Promise<void> {
  const database = await initDB();
  await database.put('syncLog', {
    id,
    type,
    synced: true,
    timestamp: Date.now(),
  });
}

export async function clearDatabase(): Promise<void> {
  const database = await initDB();
  await database.clear('recipes');
  await database.clear('mealPlans');
  await database.clear('syncLog');
}
