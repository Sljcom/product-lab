import { useRef, useEffect, useCallback } from 'react';
import { Search, X } from 'lucide-react';
import clsx from 'clsx';
import { useUIStore } from '@/store/uiStore';

export function RecipeSearch() {
  const searchQuery = useUIStore((s) => s.searchQuery);
  const setSearchQuery = useUIStore((s) => s.setSearchQuery);
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleChange = useCallback(
    (value: string) => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
      debounceRef.current = setTimeout(() => {
        setSearchQuery(value);
      }, 300);
    },
    [setSearchQuery],
  );

  const handleClear = useCallback(() => {
    setSearchQuery('');
    if (inputRef.current) {
      inputRef.current.value = '';
      inputRef.current.focus();
    }
  }, [setSearchQuery]);

  useEffect(() => {
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, []);

  return (
    <div className="relative w-full">
      <Search
        size={18}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-text-muted pointer-events-none"
        aria-hidden="true"
      />
      <input
        ref={inputRef}
        type="text"
        defaultValue={searchQuery}
        onChange={(e) => handleChange(e.target.value)}
        placeholder="Search recipes by title or ingredient..."
        aria-label="Search recipes"
        className={clsx(
          'w-full pl-10 pr-10 py-2.5 bg-brand-surface border border-brand-border rounded-lg',
          'font-sans text-sm text-brand-text placeholder:text-brand-text-muted',
          'focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-transparent',
          'transition-all duration-200 hover:border-brand-text-muted',
        )}
      />
      {searchQuery && (
        <button
          type="button"
          onClick={handleClear}
          className={clsx(
            'absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-md',
            'text-brand-text-muted hover:text-brand-text hover:bg-brand-elevated',
            'transition-colors duration-150',
          )}
          aria-label="Clear search"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}
