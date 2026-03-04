import { useState, useCallback } from 'react';
import type { Ingredient } from '@/types/recipe';
import { scaleIngredient, formatQuantity } from '@/lib/utils';
import clsx from 'clsx';

interface IngredientListProps {
  ingredients: Ingredient[];
  originalServings: number;
  currentServings: number;
}

export function IngredientList({
  ingredients,
  originalServings,
  currentServings,
}: IngredientListProps) {
  const [checkedIds, setCheckedIds] = useState<Set<string>>(new Set());

  const toggleChecked = useCallback((id: string) => {
    setCheckedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
      {ingredients.map((ingredient) => {
        const isChecked = checkedIds.has(ingredient.id);
        const scaledQty = ingredient.scalable
          ? scaleIngredient(ingredient.quantity, originalServings, currentServings)
          : ingredient.quantity;
        const displayQty = ingredient.scalable
          ? formatQuantity(scaledQty)
          : formatQuantity(ingredient.quantity);

        return (
          <label
            key={ingredient.id}
            className={clsx(
              'flex items-center gap-3 min-h-10 px-3 py-2 rounded-lg cursor-pointer select-none',
              'transition-colors duration-200 hover:bg-brand-elevated',
              isChecked && 'bg-brand-elevated/50',
            )}
          >
            <input
              type="checkbox"
              checked={isChecked}
              onChange={() => toggleChecked(ingredient.id)}
              className="w-4 h-4 rounded border-brand-border text-brand-accent focus:ring-brand-accent shrink-0"
            />
            <span
              className={clsx(
                'font-sans text-sm transition-all duration-200',
                isChecked
                  ? 'line-through text-brand-text-muted'
                  : 'text-brand-text',
              )}
            >
              {!ingredient.scalable ? (
                <>
                  <span className="font-medium">{ingredient.name}</span>
                  <span className="ml-1.5 inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-brand-elevated text-brand-text-muted">
                    to taste
                  </span>
                </>
              ) : (
                <>
                  {displayQty && (
                    <span className="font-semibold tabular-nums">{displayQty}</span>
                  )}{' '}
                  {ingredient.unit !== 'whole' && ingredient.unit !== 'piece' && (
                    <span className="text-brand-text-secondary">{ingredient.unit}</span>
                  )}{' '}
                  <span className="font-medium">{ingredient.name}</span>
                </>
              )}
            </span>
          </label>
        );
      })}
    </div>
  );
}
