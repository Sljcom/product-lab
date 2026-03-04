import { useState, useCallback, useEffect } from 'react';
import type { MealPlan, MealSlot, MealType, DayOfWeek } from '../types/mealPlan';
import { useAuthStore } from '../store/authStore';
import * as db from '../lib/db';
import { generateId } from '../lib/utils';
import { DAYS_OF_WEEK, MEAL_TYPES } from '../types/mealPlan';

function getWeekStart(date: Date = new Date()): Date {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  return new Date(d.setDate(diff));
}

export function useMealPlan() {
  const authStore = useAuthStore();
  const [mealPlan, setMealPlan] = useState<MealPlan | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadMealPlan();
  }, [authStore.user?.id]);

  const loadMealPlan = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const weekStart = getWeekStart();
      const plans = await db.getUserMealPlans(authStore.user?.id);

      let currentPlan = plans.find((p) => {
        const pDate = new Date(p.weekStart);
        return pDate.getTime() === weekStart.getTime();
      });

      if (!currentPlan) {
        currentPlan = {
          id: generateId(),
          userId: authStore.user?.id,
          weekStart,
          slots: createEmptySlots(),
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        await db.saveMealPlan(currentPlan);
      }

      setMealPlan(currentPlan);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load meal plan');
    } finally {
      setIsLoading(false);
    }
  }, [authStore.user?.id]);

  const addMeal = useCallback(
    async (day: DayOfWeek, mealType: MealType, recipeId: string) => {
      if (!mealPlan) return;

      const updated: MealPlan = {
        ...mealPlan,
        slots: mealPlan.slots.map((slot) =>
          slot.day === day && slot.mealType === mealType
            ? { ...slot, recipeId }
            : slot
        ),
        updatedAt: new Date(),
      };

      try {
        await db.saveMealPlan(updated);
        setMealPlan(updated);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to add meal');
        throw err;
      }
    },
    [mealPlan]
  );

  const removeMeal = useCallback(
    async (day: DayOfWeek, mealType: MealType) => {
      if (!mealPlan) return;

      const updated: MealPlan = {
        ...mealPlan,
        slots: mealPlan.slots.map((slot) =>
          slot.day === day && slot.mealType === mealType
            ? { ...slot, recipeId: undefined }
            : slot
        ),
        updatedAt: new Date(),
      };

      try {
        await db.saveMealPlan(updated);
        setMealPlan(updated);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to remove meal');
        throw err;
      }
    },
    [mealPlan]
  );

  return {
    mealPlan,
    isLoading,
    error,
    addMeal,
    removeMeal,
    reload: loadMealPlan,
  };
}

function createEmptySlots(): MealSlot[] {
  const slots: MealSlot[] = [];
  for (const day of DAYS_OF_WEEK) {
    for (const mealType of MEAL_TYPES) {
      slots.push({
        day,
        mealType,
      });
    }
  }
  return slots;
}
