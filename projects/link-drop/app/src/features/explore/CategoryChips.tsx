import clsx from "clsx";
import { CATEGORIES } from "@/lib/demo-data";

interface CategoryChipsProps {
  selected: string;
  onSelect: (category: string) => void;
}

export function CategoryChips({ selected, onSelect }: CategoryChipsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={clsx(
            "rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
            selected === cat
              ? "bg-primary-500 text-white"
              : "bg-surface-alt text-text-secondary hover:bg-border hover:text-text-primary"
          )}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
