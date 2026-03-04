import { ExternalLink, Moon, Sun, Monitor, Trash2, Download } from "lucide-react";
import clsx from "clsx";
import { useTheme } from "../../hooks/useTheme.ts";
import { useStorage } from "../../hooks/useStorage.ts";
import type { UserSettings } from "../../shared/types.ts";
import { DEFAULT_SETTINGS } from "../../shared/constants.ts";
import { saveSettings, clearAllData, exportData } from "../../shared/storage-api.ts";

const BREAK_OPTIONS = [
  { label: "15 min", value: 15 },
  { label: "20 min", value: 20 },
  { label: "30 min", value: 30 },
  { label: "45 min", value: 45 },
];

function SettingsView() {
  const { theme, setTheme } = useTheme();
  const { value: settings, update: updateSettings } =
    useStorage<UserSettings>("settings", DEFAULT_SETTINGS);

  async function handleBreakInterval(interval: number) {
    const updated = await saveSettings({ breakInterval: interval });
    updateSettings(updated);
  }

  async function handleToggleNotifications() {
    const updated = await saveSettings({
      notificationsEnabled: !settings.notificationsEnabled,
    });
    updateSettings(updated);
  }

  async function handleExport() {
    const data = await exportData();
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `screenbreak-export-${new Date().toLocaleDateString("en-CA")}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleClearData() {
    if (confirm("Delete all ScreenBreak data? This cannot be undone.")) {
      await clearAllData();
      window.close();
    }
  }

  return (
    <div className="space-y-4 p-4">
      {/* Theme */}
      <div>
        <label className="mb-1.5 block text-xs font-medium text-text-secondary">
          Theme
        </label>
        <div className="flex gap-1.5">
          {(
            [
              { value: "light", icon: Sun, label: "Light" },
              { value: "dark", icon: Moon, label: "Dark" },
              { value: "system", icon: Monitor, label: "System" },
            ] as const
          ).map(({ value, icon: Icon, label }) => (
            <button
              key={value}
              onClick={() => setTheme(value)}
              className={clsx(
                "flex flex-1 items-center justify-center gap-1 rounded-md border py-1.5 text-[10px] font-medium transition-colors",
                theme === value
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border text-text-secondary hover:bg-surface-hover"
              )}
            >
              <Icon className="h-3 w-3" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Break interval */}
      <div>
        <label className="mb-1.5 block text-xs font-medium text-text-secondary">
          Break reminder interval
        </label>
        <div className="flex gap-1.5">
          {BREAK_OPTIONS.map(({ label, value }) => (
            <button
              key={value}
              onClick={() => handleBreakInterval(value)}
              className={clsx(
                "flex-1 rounded-md border py-1.5 text-[10px] font-medium transition-colors",
                settings.breakInterval === value
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border text-text-secondary hover:bg-surface-hover"
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Notifications toggle */}
      <div className="flex items-center justify-between rounded-lg border border-border bg-surface px-3 py-2.5">
        <span id="break-reminders-label" className="text-xs text-text">Break reminders</span>
        <button
          onClick={handleToggleNotifications}
          role="switch"
          aria-checked={settings.notificationsEnabled}
          aria-labelledby="break-reminders-label"
          className={clsx(
            "relative h-5 w-9 rounded-full transition-colors",
            settings.notificationsEnabled ? "bg-primary" : "bg-border"
          )}
        >
          <span
            className={clsx(
              "absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform",
              settings.notificationsEnabled ? "translate-x-4" : "translate-x-0.5"
            )}
          />
        </button>
      </div>

      {/* Data actions */}
      <div className="space-y-1.5">
        <button
          onClick={handleExport}
          className="flex w-full items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs text-text-secondary transition-colors hover:bg-surface-hover"
        >
          <Download className="h-3.5 w-3.5" />
          Export my data
        </button>
        <button
          onClick={handleClearData}
          className="flex w-full items-center gap-2 rounded-lg border border-error/20 px-3 py-2 text-xs text-error transition-colors hover:bg-error/5"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Delete all data
        </button>
      </div>

      {/* Full settings link */}
      <button
        onClick={() => chrome.runtime.openOptionsPage()}
        className="flex w-full items-center justify-center gap-1.5 text-xs text-primary transition-colors hover:text-primary-hover"
      >
        <ExternalLink className="h-3 w-3" />
        Open full settings
      </button>
    </div>
  );
}

export default SettingsView;
