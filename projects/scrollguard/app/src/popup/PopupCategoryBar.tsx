import clsx from "clsx";
import { CATEGORY_CONFIG } from "@/types";
import type { ContentCategory } from "@/types";
import { formatMinutes } from "@/lib/time-format";

interface PopupCategoryBarProps {
  category: ContentCategory;
  minutes: number;
  budget: number | null;
  maxMinutes: number;
}

export function PopupCategoryBar({
  category,
  minutes,
  budget,
  maxMinutes,
}: PopupCategoryBarProps) {
  const config = CATEGORY_CONFIG[category];
  const widthPercent = maxMinutes > 0 ? Math.min((minutes / maxMinutes) * 100, 100) : 0;

  let budgetStatus: "under" | "warning" | "over" = "under";
  if (budget !== null && budget > 0) {
    const pct = (minutes / budget) * 100;
    if (pct >= 100) budgetStatus = "over";
    else if (pct >= 75) budgetStatus = "warning";
  }

  return (
    <div className="flex items-center gap-3 py-1.5">
      <span className="w-5 text-center text-sm">{config.icon}</span>
      <div className="flex-1">
        <div className="mb-0.5 flex items-center justify-between">
          <span className="text-xs font-medium text-gray-700">
            {config.label}
          </span>
          <span className="text-xs text-gray-500">
            {formatMinutes(minutes)}
            {budget !== null && (
              <span
                className={clsx(
                  "ml-1",
                  budgetStatus === "over" && "text-red-500 font-semibold",
                  budgetStatus === "warning" && "text-amber-500",
                )}
              >
                / {formatMinutes(budget)}
              </span>
            )}
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
          <div
            className={clsx(
              "h-full rounded-full transition-all duration-300",
              budgetStatus === "over" && "opacity-90",
            )}
            style={{
              width: `${widthPercent}%`,
              backgroundColor:
                budgetStatus === "over"
                  ? "#ef4444"
                  : budgetStatus === "warning"
                    ? "#f59e0b"
                    : config.color,
            }}
          />
        </div>
      </div>
    </div>
  );
}
