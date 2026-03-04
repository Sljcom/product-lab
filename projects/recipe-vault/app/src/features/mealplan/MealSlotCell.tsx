import { Plus, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import clsx from 'clsx';
import type { MealSlot, MealType, DayOfWeek } from '@/types/mealPlan';

interface MealSlotCellProps {
  day: DayOfWeek;
  mealType: MealType;
  slot: MealSlot | undefined;
  onAdd: () => void;
  onRemove: () => void;
}

export function MealSlotCell({ day, mealType, slot, onAdd, onRemove }: MealSlotCellProps) {
  const navigate = useNavigate();
  const isFilled = slot?.recipeId != null;

  function handleClick() {
    if (isFilled && slot?.recipeId) {
      navigate(`/recipe/${slot.recipeId}`);
    } else {
      onAdd();
    }
  }

  function handleRemove(e: React.MouseEvent) {
    e.stopPropagation();
    onRemove();
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={clsx(
        'relative w-full min-h-[48px] rounded-lg p-2 text-left transition-all duration-200 group',
        'focus:outline-none focus:ring-2 focus:ring-brand-accent focus:ring-offset-1',
        isFilled
          ? 'bg-brand-accent-light border border-brand-accent/30 hover:border-brand-accent/60 hover:shadow-sm'
          : 'border border-dashed border-brand-border hover:border-brand-text-muted hover:bg-brand-elevated/50',
      )}
      aria-label={
        isFilled
          ? `${slot?.recipe?.title ?? 'Planned meal'} for ${mealType} on ${day}`
          : `Add ${mealType} for ${day}`
      }
    >
      {isFilled ? (
        <>
          <span className="block text-xs font-sans font-medium text-brand-text leading-tight line-clamp-2">
            {slot?.recipe?.title ?? 'Planned meal'}
          </span>
          <button
            type="button"
            onClick={handleRemove}
            className={clsx(
              'absolute top-1 right-1 p-0.5 rounded-md',
              'text-brand-text-muted hover:text-red-600 hover:bg-red-50',
              'opacity-0 group-hover:opacity-100 transition-opacity duration-150',
              'focus:opacity-100 focus:outline-none',
            )}
            aria-label={`Remove ${mealType} on ${day}`}
          >
            <X size={14} />
          </button>
        </>
      ) : (
        <span className="flex items-center justify-center w-full h-full text-brand-text-muted">
          <Plus size={16} />
        </span>
      )}
    </button>
  );
}
