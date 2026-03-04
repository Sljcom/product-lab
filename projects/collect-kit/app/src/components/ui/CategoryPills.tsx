import clsx from "clsx";
import { CATEGORIES, type Category } from "@/types/collection";

interface CategoryPillsProps {
  selected: Category | "all";
  onChange: (category: Category | "all") => void;
}

export function CategoryPills({ selected, onChange }: CategoryPillsProps) {
  const all = [{ value: "all" as const, label: "All" }, ...CATEGORIES];

  return (
    <div className="flex flex-wrap gap-2">
      {all.map((cat) => (
        <button
          key={cat.value}
          onClick={() => onChange(cat.value)}
          className={clsx(
            "rounded-pill px-4 py-1.5 text-sm font-medium transition-all duration-200",
            selected === cat.value
              ? "bg-amber text-bg shadow-md shadow-amber/20"
              : "border border-border text-ash hover:text-ivory hover:border-ash/40",
          )}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}
