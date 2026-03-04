import { useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ShoppingCart } from 'lucide-react';
import clsx from 'clsx';
import type { MealType, DayOfWeek } from '@/types/mealPlan';
import { DAYS_OF_WEEK, MEAL_TYPES } from '@/types/mealPlan';
import { useMealPlan } from '@/hooks/useMealPlan';
import { useGroceryList } from '@/hooks/useGroceryList';
import { useRecipes } from '@/hooks/useRecipes';
import { useUIStore } from '@/store/uiStore';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { EmptyMealPlanIllustration } from '@/components/illustrations/EmptyMealPlanIllustration';
import { MealSlotCell } from './MealSlotCell';
import { AddToMealModal } from './AddToMealModal';

const DAY_LABELS: Record<DayOfWeek, string> = {
  monday: 'Mon',
  tuesday: 'Tue',
  wednesday: 'Wed',
  thursday: 'Thu',
  friday: 'Fri',
  saturday: 'Sat',
  sunday: 'Sun',
};

const MEAL_LABELS: Record<MealType, string> = {
  breakfast: 'Breakfast',
  lunch: 'Lunch',
  dinner: 'Dinner',
};

function formatWeekRange(mondayStr: string): string {
  const monday = new Date(mondayStr + 'T00:00:00');
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);

  const opts: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
  const yearOpts: Intl.DateTimeFormatOptions = { ...opts, year: 'numeric' };

  const startStr = monday.toLocaleDateString('en-US', opts);
  const endStr = sunday.toLocaleDateString(
    'en-US',
    monday.getFullYear() !== sunday.getFullYear() ? yearOpts : opts,
  );
  const yearSuffix =
    monday.getFullYear() === sunday.getFullYear() ? `, ${monday.getFullYear()}` : '';

  return `${startStr} - ${endStr}${yearSuffix}`;
}

function shiftWeek(mondayStr: string, direction: -1 | 1): string {
  const date = new Date(mondayStr + 'T00:00:00');
  date.setDate(date.getDate() + direction * 7);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function MealCalendar() {
  const navigate = useNavigate();
  const mealPlanWeek = useUIStore((s) => s.mealPlanWeek);
  const setMealPlanWeek = useUIStore((s) => s.setMealPlanWeek);

  const { mealPlan, isLoading, addMeal, removeMeal } = useMealPlan();
  const { generateFromMeals } = useGroceryList();
  const { recipes } = useRecipes();

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDay, setSelectedDay] = useState<DayOfWeek>('monday');
  const [selectedMeal, setSelectedMeal] = useState<MealType>('breakfast');

  const slots = mealPlan?.slots ?? [];

  const hasAnyMeal = useMemo(
    () => slots.some((s) => s.recipeId != null),
    [slots],
  );

  const getSlot = useCallback(
    (day: DayOfWeek, mealType: MealType) =>
      slots.find((s) => s.day === day && s.mealType === mealType),
    [slots],
  );

  function handlePrevWeek() {
    setMealPlanWeek(shiftWeek(mealPlanWeek, -1));
  }

  function handleNextWeek() {
    setMealPlanWeek(shiftWeek(mealPlanWeek, 1));
  }

  function handleOpenAdd(day: DayOfWeek, mealType: MealType) {
    setSelectedDay(day);
    setSelectedMeal(mealType);
    setModalOpen(true);
  }

  async function handleSelectRecipe(recipeId: string, _recipeTitle: string) {
    await addMeal(selectedDay, selectedMeal, recipeId);
  }

  async function handleRemoveMeal(day: DayOfWeek, mealType: MealType) {
    await removeMeal(day, mealType);
  }

  function handleGenerateGroceryList() {
    const usedRecipeIds = slots
      .map((s) => s.recipeId)
      .filter((id): id is string => id != null);
    const usedRecipes = recipes.filter((r) => usedRecipeIds.includes(r.id));
    const weekStart = new Date(mealPlanWeek + 'T00:00:00');
    generateFromMeals(usedRecipes, weekStart);
    navigate('/grocery');
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        {/* Header skeleton */}
        <div className="flex items-center justify-between">
          <Skeleton className="h-8 w-40" />
          <Skeleton className="h-8 w-56" />
        </div>
        {/* Grid skeleton */}
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: 7 }).map((_, i) => (
            <Skeleton key={`head-${i}`} className="h-6 w-full" />
          ))}
          {Array.from({ length: 21 }).map((_, i) => (
            <Skeleton key={`cell-${i}`} className="h-14 w-full rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h1 className="font-serif text-2xl font-semibold text-brand-text">Meal Planner</h1>

        {/* Week navigator */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrevWeek}
            className={clsx(
              'p-2 rounded-lg text-brand-text-secondary',
              'hover:bg-brand-elevated hover:text-brand-text',
              'transition-colors duration-150',
              'focus:outline-none focus:ring-2 focus:ring-brand-accent',
            )}
            aria-label="Previous week"
          >
            <ChevronLeft size={20} />
          </button>
          <span className="font-sans text-sm font-medium text-brand-text min-w-[180px] text-center">
            {formatWeekRange(mealPlanWeek)}
          </span>
          <button
            type="button"
            onClick={handleNextWeek}
            className={clsx(
              'p-2 rounded-lg text-brand-text-secondary',
              'hover:bg-brand-elevated hover:text-brand-text',
              'transition-colors duration-150',
              'focus:outline-none focus:ring-2 focus:ring-brand-accent',
            )}
            aria-label="Next week"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Empty state */}
      {!hasAnyMeal && (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <EmptyMealPlanIllustration className="mb-6" />
          <h2 className="font-serif text-lg font-semibold text-brand-text mb-2">
            No meals planned yet
          </h2>
          <p className="font-sans text-sm text-brand-text-muted max-w-sm">
            Click any slot below to start planning your meals for the week.
          </p>
        </div>
      )}

      {/* 7-day grid */}
      <div className="w-full overflow-x-auto">
        {/* Desktop: 7-column grid */}
        <div className="hidden md:block">
          <table className="w-full border-collapse" role="grid" aria-label="Meal plan for the week">
            <thead>
              <tr>
                <th className="w-20 py-2 text-left">
                  <span className="sr-only">Meal type</span>
                </th>
                {DAYS_OF_WEEK.map((day) => (
                  <th
                    key={day}
                    className="py-2 px-1 text-center font-sans text-xs font-semibold text-brand-text-secondary uppercase tracking-wider"
                  >
                    {DAY_LABELS[day]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MEAL_TYPES.map((mealType) => (
                <tr key={mealType}>
                  <td className="py-1 pr-2 text-right">
                    <span className="font-sans text-xs font-medium text-brand-text-muted uppercase tracking-wide">
                      {MEAL_LABELS[mealType]}
                    </span>
                  </td>
                  {DAYS_OF_WEEK.map((day) => {
                    const slot = getSlot(day, mealType);
                    return (
                      <td key={`${day}-${mealType}`} className="p-1">
                        <MealSlotCell
                          day={day}
                          mealType={mealType}
                          slot={slot}
                          onAdd={() => handleOpenAdd(day, mealType)}
                          onRemove={() => handleRemoveMeal(day, mealType)}
                        />
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile: stacked day cards */}
        <div className="md:hidden space-y-4">
          {DAYS_OF_WEEK.map((day) => (
            <div
              key={day}
              className="bg-brand-surface rounded-xl border border-brand-border p-3 shadow-card"
            >
              <h3 className="font-sans text-sm font-semibold text-brand-text mb-2 uppercase tracking-wide">
                {DAY_LABELS[day]}
              </h3>
              <div className="space-y-2">
                {MEAL_TYPES.map((mealType) => {
                  const slot = getSlot(day, mealType);
                  return (
                    <div key={`${day}-${mealType}-mobile`} className="flex items-center gap-2">
                      <span className="font-sans text-xs text-brand-text-muted w-16 shrink-0 uppercase tracking-wide">
                        {MEAL_LABELS[mealType]}
                      </span>
                      <div className="flex-1">
                        <MealSlotCell
                          day={day}
                          mealType={mealType}
                          slot={slot}
                          onAdd={() => handleOpenAdd(day, mealType)}
                          onRemove={() => handleRemoveMeal(day, mealType)}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Generate grocery list button */}
      {hasAnyMeal && (
        <div className="flex justify-center pt-2">
          <Button size="lg" onClick={handleGenerateGroceryList}>
            <ShoppingCart size={18} />
            Generate Grocery List
          </Button>
        </div>
      )}

      {/* Add to meal modal */}
      <AddToMealModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSelect={handleSelectRecipe}
        day={selectedDay}
        mealType={selectedMeal}
      />
    </div>
  );
}
