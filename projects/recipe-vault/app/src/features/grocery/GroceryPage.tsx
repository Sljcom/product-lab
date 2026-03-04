import { useState, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Trash2, ClipboardCopy, RefreshCw, CalendarDays } from 'lucide-react';
import clsx from 'clsx';
import type { GroceryCategory, GroceryItem } from '@/types/grocery';
import { GROCERY_CATEGORIES } from '@/types/grocery';
import { useGroceryList } from '@/hooks/useGroceryList';
import { Button } from '@/components/ui/Button';
import { EmptyGroceryIllustration } from '@/components/illustrations/EmptyGroceryIllustration';
import { GroceryCategorySection } from './GroceryCategorySection';

export function GroceryPage() {
  const { groceryList, toggleItem, addItem, removeItem, clearChecked } = useGroceryList();
  const [newItemName, setNewItemName] = useState('');
  const [copySuccess, setCopySuccess] = useState(false);

  const items = groceryList?.items ?? [];

  const hasItems = items.length > 0;
  const hasCheckedItems = items.some((item) => item.checked);

  const groupedItems = useMemo(() => {
    const groups = new Map<GroceryCategory, GroceryItem[]>();
    for (const cat of GROCERY_CATEGORIES) {
      const categoryItems = items.filter((item) => item.category === cat);
      if (categoryItems.length > 0) {
        groups.set(cat, categoryItems);
      }
    }
    return groups;
  }, [items]);

  const handleAddManualItem = useCallback(() => {
    const trimmed = newItemName.trim();
    if (!trimmed) return;
    addItem(trimmed, 1, '');
    setNewItemName('');
  }, [newItemName, addItem]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleAddManualItem();
      }
    },
    [handleAddManualItem],
  );

  const handleCopyList = useCallback(async () => {
    const unchecked = items.filter((item) => !item.checked);
    if (unchecked.length === 0) return;

    const lines: string[] = [];
    for (const cat of GROCERY_CATEGORIES) {
      const catItems = unchecked.filter((i) => i.category === cat);
      if (catItems.length === 0) continue;

      lines.push('');
      lines.push(cat.toUpperCase());
      for (const item of catItems) {
        const qty = item.quantity != null && item.quantity > 0 ? `${item.quantity}` : '';
        const unit = item.unit ? ` ${item.unit}` : '';
        const prefix = qty || unit ? `${qty}${unit} ` : '';
        lines.push(`  - ${prefix}${item.name}`);
      }
    }

    try {
      await navigator.clipboard.writeText(lines.join('\n').trim());
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch {
      // Clipboard API may not be available
    }
  }, [items]);

  // Empty state
  if (!hasItems) {
    return (
      <div className="space-y-6">
        <h1 className="font-serif text-2xl font-semibold text-brand-text">Grocery List</h1>

        <div className="flex flex-col items-center justify-center py-16 text-center">
          <EmptyGroceryIllustration className="mb-6" />
          <h2 className="font-serif text-lg font-semibold text-brand-text mb-2">
            Your grocery list is empty
          </h2>
          <p className="font-sans text-sm text-brand-text-muted max-w-xs mb-6">
            Plan some meals first, then generate a grocery list from your meal plan.
          </p>
          <Link to="/planner">
            <Button>
              <CalendarDays size={16} />
              Go to Meal Planner
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h1 className="font-serif text-2xl font-semibold text-brand-text">Grocery List</h1>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleCopyList}
          >
            <ClipboardCopy size={14} />
            {copySuccess ? 'Copied!' : 'Copy List'}
          </Button>
          <Link to="/planner">
            <Button variant="secondary" size="sm">
              <RefreshCw size={14} />
              Regenerate
            </Button>
          </Link>
        </div>
      </div>

      {/* Category sections */}
      <div className="space-y-4">
        {Array.from(groupedItems.entries()).map(([category, catItems]) => (
          <GroceryCategorySection
            key={category}
            category={category}
            items={catItems}
            onToggle={toggleItem}
            onRemove={removeItem}
          />
        ))}
      </div>

      {/* Add manual item */}
      <div className="flex items-center gap-2 px-3">
        <div className="relative flex-1">
          <input
            type="text"
            value={newItemName}
            onChange={(e) => setNewItemName(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Add an item..."
            aria-label="Add a grocery item"
            className={clsx(
              'w-full pl-3 pr-4 py-2.5 bg-brand-surface border border-brand-border rounded-lg',
              'font-sans text-sm text-brand-text placeholder:text-brand-text-muted',
              'focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-transparent',
              'transition-all duration-200 hover:border-brand-text-muted',
            )}
          />
        </div>
        <button
          type="button"
          onClick={handleAddManualItem}
          disabled={!newItemName.trim()}
          className={clsx(
            'flex items-center justify-center w-10 h-10 min-h-[48px] rounded-lg',
            'bg-brand-accent text-white',
            'hover:bg-brand-accent-hover active:bg-brand-accent',
            'disabled:opacity-40 disabled:cursor-not-allowed',
            'transition-colors duration-200',
            'focus:outline-none focus:ring-2 focus:ring-brand-accent focus:ring-offset-1',
          )}
          aria-label="Add item"
        >
          <Plus size={18} />
        </button>
      </div>

      {/* Clear completed — sticky bottom */}
      {hasCheckedItems && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
          <Button
            variant="danger"
            size="md"
            onClick={clearChecked}
            className="shadow-lg"
          >
            <Trash2 size={16} />
            Clear Completed
          </Button>
        </div>
      )}
    </div>
  );
}
