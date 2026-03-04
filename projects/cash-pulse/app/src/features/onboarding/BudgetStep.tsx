import { useState } from "react";
import { DEFAULT_CATEGORIES } from "@/lib/constants.ts";
import { getCategoryIcon } from "@/lib/categoryIcons.tsx";

interface BudgetStepProps {
  selectedCategories: string[];
  onComplete: (budgets: Record<string, number>) => void;
}

export function BudgetStep({ selectedCategories, onComplete }: BudgetStepProps) {
  const cats = DEFAULT_CATEGORIES.filter((c) => selectedCategories.includes(c.id) && c.id !== "income");
  const [budgets, setBudgets] = useState<Record<string, number>>(
    Object.fromEntries(cats.map((c) => [c.id, c.budget])),
  );

  function updateBudget(id: string, value: string) {
    const num = parseFloat(value);
    if (!isNaN(num) && num >= 0) {
      setBudgets((prev) => ({ ...prev, [id]: num }));
    }
  }

  function handleComplete() {
    onComplete(budgets);
  }

  return (
    <div>
      <h2 className="font-heading text-lg font-semibold text-text-primary">Set your budgets</h2>
      <p className="mt-1 text-sm text-text-secondary">
        How much do you want to spend per month in each category?
      </p>

      <div className="mt-4 space-y-3">
        {cats.map((cat) => {
          const Icon = getCategoryIcon(cat.icon);
          return (
            <div key={cat.id} className="flex items-center gap-3">
              <div
                className="flex size-9 shrink-0 items-center justify-center rounded-lg"
                style={{ backgroundColor: `${cat.color}20`, color: cat.color }}
              >
                <Icon className="size-4" />
              </div>
              <span className="min-w-0 flex-1 text-sm font-medium text-text-primary">{cat.name}</span>
              <div className="flex items-center gap-1">
                <span className="text-sm text-text-muted">$</span>
                <input
                  type="number"
                  value={budgets[cat.id] ?? 0}
                  onChange={(e) => updateBudget(cat.id, e.target.value)}
                  className="w-24 rounded-[var(--radius-input)] border border-border bg-surface px-3 py-2 text-right font-mono text-sm text-text-primary focus:border-primary-600 focus:outline-none focus:ring-1 focus:ring-primary-600"
                />
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-3 text-xs text-text-muted">
        Don&apos;t overthink it — you can change these anytime.
      </p>

      <button
        onClick={handleComplete}
        className="mt-4 w-full rounded-[var(--radius-button)] bg-primary-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-700"
      >
        Start Tracking
      </button>
    </div>
  );
}
