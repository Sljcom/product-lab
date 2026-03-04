import clsx from "clsx";
import { Check } from "lucide-react";
import { DEFAULT_CATEGORIES } from "@/lib/constants.ts";
import { getCategoryIcon } from "@/lib/categoryIcons.tsx";

interface CategoryStepProps {
  selected: string[];
  onChange: (ids: string[]) => void;
}

export function CategoryStep({ selected, onChange }: CategoryStepProps) {
  function toggle(id: string) {
    if (selected.includes(id)) {
      if (selected.length <= 1) return; // Keep at least 1
      onChange(selected.filter((s) => s !== id));
    } else {
      onChange([...selected, id]);
    }
  }

  return (
    <div>
      <h2 className="font-heading text-lg font-semibold text-text-primary">Pick your categories</h2>
      <p className="mt-1 text-sm text-text-secondary">
        Select the spending categories you want to track. Pick at least 1.
      </p>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {DEFAULT_CATEGORIES.filter((c) => c.id !== "income").map((cat) => {
          const Icon = getCategoryIcon(cat.icon);
          const isSelected = selected.includes(cat.id);
          return (
            <button
              key={cat.id}
              onClick={() => toggle(cat.id)}
              className={clsx(
                "relative flex flex-col items-center gap-1.5 rounded-[var(--radius-input)] border p-3 transition-colors",
                isSelected
                  ? "border-primary-600 bg-primary-50"
                  : "border-border hover:bg-surface-hover",
              )}
            >
              {isSelected && (
                <div className="absolute right-1.5 top-1.5 flex size-4 items-center justify-center rounded-full bg-primary-600">
                  <Check className="size-3 text-white" />
                </div>
              )}
              <div
                className="flex size-10 items-center justify-center rounded-lg"
                style={{ backgroundColor: `${cat.color}20`, color: cat.color }}
              >
                <Icon className="size-5" />
              </div>
              <span className="text-xs font-medium text-text-primary">{cat.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
