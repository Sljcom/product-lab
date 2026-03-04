import type { Category } from "../../shared/types.ts";
import { CATEGORY_COLORS, CATEGORY_LABELS } from "../../shared/constants.ts";

interface CategoryChartProps {
  categories: Record<Category, number>;
  totalSeconds: number;
}

function CategoryChart({ categories, totalSeconds }: CategoryChartProps) {
  if (totalSeconds === 0) return null;

  const segments = (Object.entries(categories) as [Category, number][])
    .filter(([, seconds]) => seconds > 0)
    .sort(([, a], [, b]) => b - a);

  // SVG donut chart
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  let cumulativeOffset = 0;

  return (
    <div className="flex items-center gap-4">
      <svg viewBox="0 0 100 100" className="h-20 w-20 -rotate-90">
        {segments.map(([category, seconds]) => {
          const fraction = seconds / totalSeconds;
          const dashLength = fraction * circumference;
          const offset = cumulativeOffset;
          cumulativeOffset += dashLength;

          return (
            <circle
              key={category}
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke={CATEGORY_COLORS[category]}
              strokeWidth="10"
              strokeDasharray={`${dashLength} ${circumference - dashLength}`}
              strokeDashoffset={-offset}
              className="transition-all duration-500"
            />
          );
        })}
      </svg>

      <div className="flex flex-col gap-1">
        {segments.slice(0, 4).map(([category, seconds]) => {
          const pct = Math.round((seconds / totalSeconds) * 100);
          return (
            <div key={category} className="flex items-center gap-1.5">
              <div
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: CATEGORY_COLORS[category] }}
              />
              <span className="text-xs text-text-secondary">
                {CATEGORY_LABELS[category]} {pct}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default CategoryChart;
