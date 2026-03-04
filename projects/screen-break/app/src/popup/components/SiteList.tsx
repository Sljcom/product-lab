import { classifyDomain } from "../../shared/categories.ts";
import { CATEGORY_COLORS } from "../../shared/constants.ts";
import type { Category } from "../../shared/types.ts";

interface SiteListProps {
  sites: Record<string, number>;
  totalSeconds: number;
  categoryOverrides: Record<string, Category>;
}

function formatTime(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  const min = Math.floor(seconds / 60);
  if (min < 60) return `${min}m`;
  const hrs = Math.floor(min / 60);
  const remainMin = min % 60;
  return remainMin > 0 ? `${hrs}h ${remainMin}m` : `${hrs}h`;
}

function SiteList({ sites, totalSeconds, categoryOverrides }: SiteListProps) {
  const sorted = Object.entries(sites)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  if (sorted.length === 0) return null;

  return (
    <div className="space-y-2">
      <h3 className="text-xs font-medium uppercase tracking-wider text-text-muted">
        Top Sites
      </h3>
      {sorted.map(([domain, seconds]) => {
        const pct = totalSeconds > 0 ? (seconds / totalSeconds) * 100 : 0;
        const category = classifyDomain(domain, categoryOverrides);
        const color = CATEGORY_COLORS[category] ?? "var(--color-cat-other)";

        return (
          <div key={domain} className="flex items-center gap-2">
            <span className="w-28 truncate text-xs text-text">{domain}</span>
            <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-border">
              <div
                className="absolute inset-y-0 left-0 rounded-full transition-all duration-500"
                style={{
                  width: `${Math.max(pct, 2)}%`,
                  backgroundColor: color,
                }}
              />
            </div>
            <span className="w-10 text-right font-mono text-xs text-text-secondary">
              {formatTime(seconds)}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export default SiteList;
