import { Thermometer } from "./Thermometer.tsx";
import { Skeleton } from "@/components/Skeleton.tsx";
import type { BudgetStatus } from "@/types/category.ts";
import type { Currency } from "@/types/app.ts";

interface ThermometerGridProps {
  statuses: BudgetStatus[];
  currency: Currency;
  loading: boolean;
}

export function ThermometerGrid({ statuses, currency, loading }: ThermometerGridProps) {
  if (loading) {
    return (
      <div className="grid gap-3 sm:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-[var(--radius-card)] bg-surface p-4 ring-1 ring-border">
            <div className="flex items-center gap-3">
              <Skeleton className="size-10 rounded-lg" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-4 w-16" />
              </div>
            </div>
            <Skeleton className="mt-3 h-2.5 w-full rounded-full" />
          </div>
        ))}
      </div>
    );
  }

  if (statuses.length === 0) return null;

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {statuses
        .filter((s) => s.budget > 0)
        .map((status) => (
          <Thermometer key={status.categoryId} status={status} currency={currency} />
        ))}
    </div>
  );
}
