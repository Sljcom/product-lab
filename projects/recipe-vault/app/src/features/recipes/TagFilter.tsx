import type { RecipeTag } from '@/types/recipe';
import clsx from 'clsx';
import { useUIStore } from '@/store/uiStore';

const ALL_TAGS: RecipeTag[] = [
  'vegan',
  'vegetarian',
  'gluten-free',
  'dairy-free',
  'quick',
  'kid-friendly',
];

const TAG_LABELS: Record<RecipeTag, string> = {
  vegan: 'Vegan',
  vegetarian: 'Vegetarian',
  'gluten-free': 'Gluten-Free',
  'dairy-free': 'Dairy-Free',
  quick: 'Quick',
  'kid-friendly': 'Kid-Friendly',
};

export function TagFilter() {
  const activeFilters = useUIStore((s) => s.activeFilters);
  const toggleFilter = useUIStore((s) => s.toggleFilter);
  const clearFilters = useUIStore((s) => s.clearFilters);

  const hasActiveFilters = activeFilters.length > 0;

  return (
    <div className="flex items-center gap-2 flex-wrap">
      {ALL_TAGS.map((tag) => {
        const isActive = activeFilters.includes(tag);
        return (
          <button
            key={tag}
            type="button"
            onClick={() => toggleFilter(tag)}
            className={clsx(
              'px-3 py-1.5 rounded-full text-xs font-sans font-medium transition-all duration-200',
              'focus:outline-none focus:ring-2 focus:ring-brand-accent focus:ring-offset-1',
              isActive
                ? 'bg-brand-accent text-white shadow-sm'
                : 'bg-brand-surface text-brand-text-secondary border border-brand-border hover:border-brand-text-muted hover:text-brand-text',
            )}
            aria-pressed={isActive}
          >
            {TAG_LABELS[tag]}
          </button>
        );
      })}
      {hasActiveFilters && (
        <button
          type="button"
          onClick={clearFilters}
          className="px-2 py-1.5 text-xs font-sans text-brand-accent hover:text-brand-accent-hover transition-colors duration-150"
        >
          Clear all
        </button>
      )}
    </div>
  );
}
