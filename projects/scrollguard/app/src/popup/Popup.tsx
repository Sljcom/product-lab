import { useDailySummary } from "@/hooks/useDailySummary";
import { useSettings } from "@/hooks/useSettings";
import { getToday } from "@/lib/date-utils";
import { formatMinutes } from "@/lib/time-format";
import { CATEGORIES } from "@/types";
import { PopupCategoryBar } from "./PopupCategoryBar";
import { PopupCurrentSite } from "./PopupCurrentSite";
import { Button } from "@/components/ui/Button";
import { Toggle } from "@/components/ui/Toggle";

export function Popup() {
  const today = getToday();
  const { data: daily, isLoading } = useDailySummary(today);
  const { settings, updateSettings } = useSettings();

  const maxMinutes = Math.max(
    ...CATEGORIES.map((c) => daily.categories[c]),
    1,
  );

  function openDashboard() {
    chrome.tabs.create({
      url: chrome.runtime.getURL("src/dashboard/index.html"),
    });
  }

  return (
    <div className="flex flex-col gap-3 p-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-lg">🛡️</span>
          <h1 className="text-base font-bold text-gray-900">ScrollGuard</h1>
        </div>
        <button
          onClick={openDashboard}
          className="text-gray-400 transition-colors hover:text-gray-600"
          title="Open Dashboard"
        >
          ⚙️
        </button>
      </div>

      {/* Today summary */}
      <div>
        <div className="mb-2 flex items-baseline justify-between">
          <span className="text-xs font-medium uppercase tracking-wide text-gray-500">
            Today
          </span>
          <span className="text-sm font-semibold text-gray-900">
            {isLoading ? "..." : formatMinutes(daily.totalMinutes)}
          </span>
        </div>

        {/* Category bars */}
        <div className="space-y-0.5">
          {CATEGORIES.filter((c) => daily.categories[c] > 0 || settings.budgets[c] !== null)
            .sort((a, b) => daily.categories[b] - daily.categories[a])
            .map((category) => (
              <PopupCategoryBar
                key={category}
                category={category}
                minutes={daily.categories[category]}
                budget={settings.budgets[category]}
                maxMinutes={maxMinutes}
              />
            ))}
        </div>

        {daily.totalMinutes === 0 && !isLoading && (
          <div className="py-4 text-center text-xs text-gray-400">
            No browsing tracked yet today.
            <br />
            Keep browsing — your stats will appear here!
          </div>
        )}
      </div>

      {/* Current site */}
      <PopupCurrentSite />

      {/* Actions */}
      <div className="flex flex-col gap-2">
        <Button onClick={openDashboard} variant="primary" size="md">
          Open Dashboard
        </Button>
        <div className="flex items-center justify-center">
          <Toggle
            checked={!settings.isPaused}
            onChange={(active) => updateSettings({ isPaused: !active })}
            label={settings.isPaused ? "Tracking Paused" : "Tracking Active"}
          />
        </div>
      </div>
    </div>
  );
}
