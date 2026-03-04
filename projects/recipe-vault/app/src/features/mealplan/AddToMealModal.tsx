import { useState, useMemo } from 'react';
import { Search, Clock } from 'lucide-react';
import clsx from 'clsx';
import type { MealType, DayOfWeek } from '@/types/mealPlan';
import { useRecipes } from '@/hooks/useRecipes';
import { Modal } from '@/components/ui/Modal';
import { Skeleton } from '@/components/ui/Skeleton';
import { formatTime } from '@/lib/utils';

const DAY_LABELS: Record<DayOfWeek, string> = {
  monday: 'Monday',
  tuesday: 'Tuesday',
  wednesday: 'Wednesday',
  thursday: 'Thursday',
  friday: 'Friday',
  saturday: 'Saturday',
  sunday: 'Sunday',
};

const MEAL_LABELS: Record<MealType, string> = {
  breakfast: 'Breakfast',
  lunch: 'Lunch',
  dinner: 'Dinner',
};

interface AddToMealModalProps {
  open: boolean;
  onClose: () => void;
  onSelect: (recipeId: string, recipeTitle: string) => void;
  day: DayOfWeek;
  mealType: MealType;
}

export function AddToMealModal({ open, onClose, onSelect, day, mealType }: AddToMealModalProps) {
  const { recipes, isLoading } = useRecipes();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    if (!query.trim()) return recipes;
    const lower = query.toLowerCase();
    return recipes.filter(
      (r) =>
        r.title.toLowerCase().includes(lower) ||
        r.description?.toLowerCase().includes(lower),
    );
  }, [recipes, query]);

  function handleSelect(recipeId: string, recipeTitle: string) {
    onSelect(recipeId, recipeTitle);
    setQuery('');
    onClose();
  }

  const title = `Add ${MEAL_LABELS[mealType]} - ${DAY_LABELS[day]}`;

  return (
    <Modal open={open} onClose={onClose} title={title}>
      {/* Search input */}
      <div className="px-5 py-3 border-b border-brand-border">
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-text-muted pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search recipes..."
            aria-label="Search recipes"
            className={clsx(
              'w-full pl-9 pr-4 py-2 bg-brand-bg border border-brand-border rounded-lg',
              'font-sans text-sm text-brand-text placeholder:text-brand-text-muted',
              'focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-transparent',
              'transition-all duration-200',
            )}
            autoFocus
          />
        </div>
      </div>

      {/* Recipe list */}
      <div className="px-2 py-2 max-h-[50vh] overflow-y-auto">
        {isLoading ? (
          <div className="space-y-2 px-3 py-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3 py-2">
                <Skeleton className="h-5 w-3/5" />
                <Skeleton className="h-4 w-1/5 ml-auto" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="px-3 py-8 text-center">
            <p className="text-sm font-sans text-brand-text-muted">
              {query ? 'No recipes match your search.' : 'No recipes yet. Add some recipes first!'}
            </p>
          </div>
        ) : (
          <ul role="listbox" aria-label="Recipes">
            {filtered.map((recipe) => (
              <li key={recipe.id}>
                <button
                  type="button"
                  onClick={() => handleSelect(recipe.id, recipe.title)}
                  className={clsx(
                    'w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-left',
                    'hover:bg-brand-elevated transition-colors duration-150',
                    'focus:outline-none focus:bg-brand-elevated focus:ring-2 focus:ring-inset focus:ring-brand-accent',
                  )}
                  role="option"
                  aria-selected={false}
                >
                  <span className="font-sans text-sm font-medium text-brand-text truncate">
                    {recipe.title}
                  </span>
                  {recipe.cookMinutes != null && recipe.cookMinutes > 0 && (
                    <span className="flex items-center gap-1 text-xs text-brand-text-muted shrink-0">
                      <Clock size={12} />
                      {formatTime(recipe.cookMinutes)}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Modal>
  );
}
