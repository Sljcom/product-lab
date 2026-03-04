import { useCurrentSite } from "@/hooks/useCurrentSite";
import { Badge } from "@/components/ui/Badge";

export function PopupCurrentSite() {
  const { domain, category } = useCurrentSite();

  if (!domain) {
    return (
      <div className="rounded-lg bg-gray-50 px-3 py-2 text-center text-xs text-gray-400">
        No active site being tracked
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between rounded-lg bg-gray-50 px-3 py-2">
      <span className="truncate text-xs font-medium text-gray-700">
        {domain}
      </span>
      {category && <Badge category={category} />}
    </div>
  );
}
