import type { GroceryCategory, GroceryItem } from '@/types/grocery';
import { GroceryItemRow } from './GroceryItemRow';

const CATEGORY_DISPLAY_NAMES: Record<GroceryCategory, string> = {
  produce: 'Produce',
  dairy: 'Dairy & Eggs',
  meat: 'Meat & Seafood',
  pantry: 'Pantry',
  frozen: 'Frozen',
  other: 'Other',
};

interface GroceryCategorySectionProps {
  category: GroceryCategory;
  items: GroceryItem[];
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
}

export function GroceryCategorySection({
  category,
  items,
  onToggle,
  onRemove,
}: GroceryCategorySectionProps) {
  if (items.length === 0) return null;

  return (
    <section aria-label={CATEGORY_DISPLAY_NAMES[category]}>
      <h3 className="px-3 py-2 font-sans text-xs font-semibold uppercase tracking-widest text-brand-accent">
        {CATEGORY_DISPLAY_NAMES[category]}
      </h3>
      <div className="space-y-0.5">
        {items.map((item) => (
          <GroceryItemRow
            key={item.id}
            item={item}
            onToggle={onToggle}
            onRemove={onRemove}
          />
        ))}
      </div>
    </section>
  );
}
