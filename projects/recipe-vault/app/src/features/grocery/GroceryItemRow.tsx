import { X, UtensilsCrossed } from 'lucide-react';
import clsx from 'clsx';
import type { GroceryItem } from '@/types/grocery';
import { formatQuantity } from '@/lib/utils';

interface GroceryItemRowProps {
  item: GroceryItem;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
}

export function GroceryItemRow({ item, onToggle, onRemove }: GroceryItemRowProps) {
  const isManual = !item.fromRecipeId;

  return (
    <div
      className={clsx(
        'flex items-center gap-3 px-3 py-2 rounded-lg group',
        'transition-colors duration-200',
        item.checked ? 'bg-brand-elevated/50' : 'hover:bg-brand-elevated/30',
      )}
    >
      {/* Checkbox */}
      <button
        type="button"
        onClick={() => onToggle(item.id)}
        className={clsx(
          'relative flex items-center justify-center w-6 h-6 min-w-[24px] min-h-[48px]',
          'rounded border-2 transition-all duration-200 cursor-pointer shrink-0',
          'focus:outline-none focus:ring-2 focus:ring-brand-accent focus:ring-offset-1',
          item.checked
            ? 'bg-brand-accent border-brand-accent'
            : 'border-brand-border hover:border-brand-accent',
        )}
        role="checkbox"
        aria-checked={item.checked}
        aria-label={`Mark ${item.name} as ${item.checked ? 'unchecked' : 'checked'}`}
      >
        {item.checked && (
          <svg
            viewBox="0 0 12 12"
            className="w-3 h-3 text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M2 6l3 3 5-5" />
          </svg>
        )}
      </button>

      {/* Item details */}
      <div className="flex-1 min-w-0">
        <span
          className={clsx(
            'font-sans text-sm transition-all duration-300',
            item.checked
              ? 'line-through text-brand-text-muted'
              : 'text-brand-text',
          )}
        >
          {item.quantity != null && item.quantity > 0 && (
            <span className="font-medium">{formatQuantity(item.quantity)}</span>
          )}
          {item.unit && (
            <span className="text-brand-text-secondary"> {item.unit}</span>
          )}
          {(item.quantity != null && item.quantity > 0) || item.unit ? ' ' : ''}
          {item.name}
        </span>

        {/* Source tag for recipe-linked items */}
        {!isManual && (
          <span className="inline-flex items-center gap-0.5 ml-2 px-1.5 py-0.5 text-[10px] font-sans text-brand-text-muted bg-brand-elevated rounded">
            <UtensilsCrossed size={9} />
            recipe
          </span>
        )}
      </div>

      {/* Remove button for manual items */}
      {isManual && (
        <button
          type="button"
          onClick={() => onRemove(item.id)}
          className={clsx(
            'p-1.5 rounded-md text-brand-text-muted',
            'hover:text-red-600 hover:bg-red-50',
            'opacity-0 group-hover:opacity-100 transition-all duration-150',
            'focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-red-400',
          )}
          aria-label={`Remove ${item.name}`}
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
}
