import type { Recipe } from './recipe';

export type MealType = 'breakfast' | 'lunch' | 'dinner';

export type DayOfWeek = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';

export interface MealSlot {
  day: DayOfWeek;
  mealType: MealType;
  recipeId?: string;
  recipe?: Recipe;
}

export interface MealPlan {
  id: string;
  userId?: string;
  weekStart: Date | string;
  slots: MealSlot[];
  createdAt: Date | string;
  updatedAt: Date | string;
}

export const DAYS_OF_WEEK: DayOfWeek[] = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

export const MEAL_TYPES: MealType[] = ['breakfast', 'lunch', 'dinner'];
