import { useState } from "react";
import { Moon, Sun, Monitor, Download, Trash2 } from "lucide-react";
import clsx from "clsx";
import { useTheme } from "../../hooks/useTheme.ts";
import { useStorage } from "../../hooks/useStorage.ts";
import type { UserSettings } from "../../shared/types.ts";
import { DEFAULT_SETTINGS } from "../../shared/constants.ts";
import {
  saveSettings,
  clearAllData,
  exportData,
} from "../../shared/storage-api.ts";

function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const { value: settings, update: updateSettings } =
    useStorage<UserSettings>("settings", DEFAULT_SETTINGS);
  const [deleteConfirm, setDeleteConfirm] = useState(false);
  const [deleteText, setDeleteText] = useState("");

  async function handleSave(updates: Partial<UserSettings>) {
    const updated = await saveSettings(updates);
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

  async function handleDelete() {
    if (deleteText === "delete") {
      await clearAllData();
      setDeleteConfirm(false);
      setDeleteText("");
      window.location.reload();
    }
  }

  return (
    <div className="max-w-2xl space-y-8">
      <h1 className="font-heading text-2xl font-bold text-text">Settings</h1>

      {/* Theme */}
      <section className="rounded-xl border border-border bg-surface p-6">
        <h2 className="mb-4 font-heading text-sm font-semibold text-text">
          Appearance
        </h2>
        <div className="flex gap-3">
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
                "flex items-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium transition-colors",
                theme === value
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border text-text-secondary hover:bg-surface-hover"
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </div>
      </section>

      {/* Break reminders */}
      <section className="rounded-xl border border-border bg-surface p-6">
        <h2 className="mb-4 font-heading text-sm font-semibold text-text">
          Break Reminders
        </h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p id="settings-break-reminders-label" className="text-sm text-text">Enable break reminders</p>
              <p className="text-xs text-text-muted">
                Get notified to take a break at regular intervals
              </p>
            </div>
            <button
              onClick={() =>
                handleSave({
                  notificationsEnabled: !settings.notificationsEnabled,
                })
              }
              role="switch"
              aria-checked={settings.notificationsEnabled}
              aria-labelledby="settings-break-reminders-label"
              className={clsx(
                "relative h-6 w-11 rounded-full transition-colors",
                settings.notificationsEnabled ? "bg-primary" : "bg-border"
              )}
            >
              <span
                className={clsx(
                  "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform",
                  settings.notificationsEnabled
                    ? "translate-x-5"
                    : "translate-x-0.5"
                )}
              />
            </button>
          </div>

          <div>
            <label className="mb-2 block text-sm text-text">
              Reminder interval
            </label>
            <div className="flex gap-2">
              {[15, 20, 30, 45, 60].map((min) => (
                <button
                  key={min}
                  onClick={() => handleSave({ breakInterval: min })}
                  className={clsx(
                    "rounded-lg border px-4 py-2 text-sm transition-colors",
                    settings.breakInterval === min
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border text-text-secondary hover:bg-surface-hover"
                  )}
                >
                  {min} min
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Data retention */}
      <section className="rounded-xl border border-border bg-surface p-6">
        <h2 className="mb-4 font-heading text-sm font-semibold text-text">
          Data Retention
        </h2>
        <div>
          <label className="mb-2 block text-sm text-text">
            Keep data for
          </label>
          <div className="flex gap-2">
            {[7, 30, 90, 365].map((days) => (
              <button
                key={days}
                onClick={() => handleSave({ dataRetentionDays: days })}
                className={clsx(
                  "rounded-lg border px-4 py-2 text-sm transition-colors",
                  settings.dataRetentionDays === days
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border text-text-secondary hover:bg-surface-hover"
                )}
              >
                {days < 365 ? `${days} days` : "1 year"}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Data management */}
      <section className="rounded-xl border border-border bg-surface p-6">
        <h2 className="mb-4 font-heading text-sm font-semibold text-text">
          Data & Privacy
        </h2>
        <div className="space-y-3">
          <button
            onClick={handleExport}
            className="flex w-full items-center gap-3 rounded-lg border border-border px-4 py-3 text-sm text-text transition-colors hover:bg-surface-hover"
          >
            <Download className="h-4 w-4 text-text-secondary" />
            Export all my data (JSON)
          </button>

          {!deleteConfirm ? (
            <button
              onClick={() => setDeleteConfirm(true)}
              className="flex w-full items-center gap-3 rounded-lg border border-error/20 px-4 py-3 text-sm text-error transition-colors hover:bg-error/5"
            >
              <Trash2 className="h-4 w-4" />
              Delete all my data
            </button>
          ) : (
            <div className="rounded-lg border border-error/30 bg-error/5 p-4">
              <p className="mb-2 text-sm text-error">
                This will permanently delete all your screen time history,
                settings, and focus session data. This cannot be undone.
              </p>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={deleteText}
                  onChange={(e) => setDeleteText(e.target.value)}
                  placeholder='Type "delete" to confirm'
                  className="flex-1 rounded-md border border-error/30 bg-white px-3 py-1.5 text-sm focus:border-error focus:outline-none focus:ring-1 focus:ring-error dark:bg-bg"
                />
                <button
                  onClick={handleDelete}
                  disabled={deleteText !== "delete"}
                  className="rounded-md bg-error px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-error/90 disabled:opacity-50"
                >
                  Delete
                </button>
                <button
                  onClick={() => {
                    setDeleteConfirm(false);
                    setDeleteText("");
                  }}
                  className="rounded-md border border-border px-4 py-1.5 text-sm text-text-secondary transition-colors hover:bg-surface-hover"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default SettingsPage;
