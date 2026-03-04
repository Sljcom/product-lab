import { Minus, Plus } from 'lucide-react';
import clsx from 'clsx';

interface ServingAdjusterProps {
  servings: number;
  onChange: (newServings: number) => void;
}

export function ServingAdjuster({ servings, onChange }: ServingAdjusterProps) {
  const canDecrease = servings > 1;
  const canIncrease = servings < 100;

  return (
    <div className="inline-flex items-center gap-3">
      <button
        type="button"
        onClick={() => canDecrease && onChange(servings - 1)}
        disabled={!canDecrease}
        aria-label="Decrease servings"
        className={clsx(
          'flex items-center justify-center w-8 h-8 rounded-full transition-all duration-200',
          'focus:outline-none focus:ring-2 focus:ring-brand-accent focus:ring-offset-1',
          canDecrease
            ? 'bg-brand-accent text-white hover:bg-brand-accent-hover active:scale-95'
            : 'bg-brand-elevated text-brand-text-muted cursor-not-allowed',
        )}
      >
        <Minus size={16} />
      </button>

      <span
        className={clsx(
          'min-w-[2.5rem] text-center font-sans font-semibold text-xl text-brand-text',
          'tabular-nums transition-all duration-200',
        )}
        aria-live="polite"
        aria-label={`${servings} servings`}
      >
        {servings}
      </span>

      <button
        type="button"
        onClick={() => canIncrease && onChange(servings + 1)}
        disabled={!canIncrease}
        aria-label="Increase servings"
        className={clsx(
          'flex items-center justify-center w-8 h-8 rounded-full transition-all duration-200',
          'focus:outline-none focus:ring-2 focus:ring-brand-accent focus:ring-offset-1',
          canIncrease
            ? 'bg-brand-accent text-white hover:bg-brand-accent-hover active:scale-95'
            : 'bg-brand-elevated text-brand-text-muted cursor-not-allowed',
        )}
      >
        <Plus size={16} />
      </button>
    </div>
  );
}
