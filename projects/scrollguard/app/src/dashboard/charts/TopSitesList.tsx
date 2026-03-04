import { CATEGORY_CONFIG } from "@/types";
import type { SiteEntry } from "@/types";
import { formatMinutes } from "@/lib/time-format";

interface TopSitesListProps {
  sites: SiteEntry[];
  totalMinutes: number;
}

function TopSitesList({ sites, totalMinutes }: TopSitesListProps) {
  const topTen = sites.slice(0, 10);

  return (
    <div className="space-y-2">
      {topTen.map((site, index) => {
        const config = CATEGORY_CONFIG[site.category];
        const percentage =
          totalMinutes > 0
            ? Math.round((site.minutes / totalMinutes) * 100)
            : 0;

        return (
          <div
            key={site.domain}
            className="flex items-center gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-gray-50"
          >
            <span className="w-5 text-right text-xs font-medium text-gray-400">
              {index + 1}
            </span>
            <div
              className="size-2 shrink-0 rounded-full"
              style={{ backgroundColor: config.color }}
            />
            <span className="min-w-0 flex-1 truncate text-sm text-gray-800">
              {site.domain}
            </span>
            <span className="shrink-0 text-xs text-gray-400">
              {config.label}
            </span>
            <span className="shrink-0 text-sm font-medium text-gray-900">
              {formatMinutes(site.minutes)}
            </span>
            <span className="w-8 shrink-0 text-right text-xs text-gray-400">
              {percentage}%
            </span>
          </div>
        );
      })}
    </div>
  );
}

export default TopSitesList;
