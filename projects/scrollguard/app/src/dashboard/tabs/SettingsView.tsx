import { useState } from "react";
import { useSettings } from "@/hooks/useSettings";
import { CATEGORIES, CATEGORY_CONFIG } from "@/types";
import type { ContentCategory } from "@/types";
import { formatMinutes } from "@/lib/time-format";

function SettingsView() {
  const { settings, isLoading: loading, updateSettings } = useSettings();
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <p className="text-sm text-gray-400">Loading...</p>
      </div>
    );
  }

  async function handleBudgetChange(
    category: ContentCategory,
    value: number | null,
  ) {
    await updateSettings({
      budgets: { ...settings.budgets, [category]: value },
    });
  }

  async function handleTogglePause() {
    await updateSettings({ isPaused: !settings.isPaused });
  }

  async function handleClearData() {
    await chrome.storage.local.clear();
    setShowClearConfirm(false);
    window.location.reload();
  }

  async function handleExportData() {
    const allData = await chrome.storage.local.get(null);
    const json = JSON.stringify(allData, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `scrollguard-export-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      {/* Content Budgets */}
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="text-sm font-semibold text-gray-900">
          Content Budgets
        </h2>
        <p className="mt-1 text-xs text-gray-400">
          Set daily time limits per category. You'll get gentle nudges when
          approaching or exceeding your budget.
        </p>

        <div className="mt-4 space-y-4">
          {CATEGORIES.filter((c) => c !== "other").map((category) => {
            const config = CATEGORY_CONFIG[category];
            const budget = settings.budgets[category];
            const isEnabled = budget !== null;

            return (
              <div
                key={category}
                className="flex items-center gap-4 rounded-lg border border-gray-100 p-3"
              >
                <span className="text-lg">{config.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">
                      {config.label}
                    </span>
                    <label className="relative inline-flex cursor-pointer items-center">
                      <input
                        type="checkbox"
                        checked={isEnabled}
                        onChange={() =>
                          handleBudgetChange(
                            category,
                            isEnabled ? null : 60,
                          )
                        }
                        className="peer sr-only"
                      />
                      <div className="h-5 w-9 rounded-full bg-gray-200 transition-colors peer-checked:bg-blue-600 after:absolute after:left-[2px] after:top-[2px] after:size-4 after:rounded-full after:bg-white after:transition-all after:content-[''] peer-checked:after:translate-x-full" />
                    </label>
                  </div>
                  {isEnabled && (
                    <div className="mt-2 flex items-center gap-3">
                      <input
                        type="range"
                        min={15}
                        max={240}
                        step={15}
                        value={budget}
                        onChange={(e) =>
                          handleBudgetChange(
                            category,
                            Number(e.target.value),
                          )
                        }
                        className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-gray-200 accent-blue-600"
                      />
                      <span className="w-14 text-right text-sm font-medium text-gray-600">
                        {formatMinutes(budget)}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tracking Controls */}
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="text-sm font-semibold text-gray-900">
          Tracking Controls
        </h2>

        <div className="mt-4 space-y-3">
          {/* Pause Tracking */}
          <div className="flex items-center justify-between rounded-lg border border-gray-100 p-3">
            <div>
              <p className="text-sm font-medium text-gray-700">
                Pause Tracking
              </p>
              <p className="text-xs text-gray-400">
                Temporarily stop recording browsing data
              </p>
            </div>
            <label className="relative inline-flex cursor-pointer items-center">
              <input
                type="checkbox"
                checked={settings.isPaused}
                onChange={handleTogglePause}
                className="peer sr-only"
              />
              <div className="h-5 w-9 rounded-full bg-gray-200 transition-colors peer-checked:bg-red-500 after:absolute after:left-[2px] after:top-[2px] after:size-4 after:rounded-full after:bg-white after:transition-all after:content-[''] peer-checked:after:translate-x-full" />
            </label>
          </div>

          {/* Export Data */}
          <button
            onClick={handleExportData}
            className="flex w-full items-center justify-between rounded-lg border border-gray-100 p-3 text-left transition-colors hover:bg-gray-50"
          >
            <div>
              <p className="text-sm font-medium text-gray-700">Export Data</p>
              <p className="text-xs text-gray-400">
                Download all your browsing data as JSON
              </p>
            </div>
            <svg
              className="size-4 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </button>

          {/* Clear Data */}
          {!showClearConfirm ? (
            <button
              onClick={() => setShowClearConfirm(true)}
              className="flex w-full items-center justify-between rounded-lg border border-red-100 p-3 text-left transition-colors hover:bg-red-50"
            >
              <div>
                <p className="text-sm font-medium text-red-600">
                  Clear All Data
                </p>
                <p className="text-xs text-gray-400">
                  Delete all browsing data, budgets, and settings
                </p>
              </div>
              <svg
                className="size-4 text-red-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </button>
          ) : (
            <div className="rounded-lg border border-red-200 bg-red-50 p-3">
              <p className="text-sm font-medium text-red-700">
                Are you sure? This cannot be undone.
              </p>
              <div className="mt-2 flex gap-2">
                <button
                  onClick={handleClearData}
                  className="rounded-lg bg-red-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-red-700"
                >
                  Yes, delete everything
                </button>
                <button
                  onClick={() => setShowClearConfirm(false)}
                  className="rounded-lg border border-gray-300 bg-white px-4 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Privacy */}
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="text-sm font-semibold text-gray-900">Privacy</h2>
        <div className="mt-3 space-y-2">
          <div className="flex items-start gap-2">
            <span className="mt-0.5 text-green-500">
              <svg className="size-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
            <p className="text-sm text-gray-600">
              All data stays on your device — nothing is sent to any server
            </p>
          </div>
          <div className="flex items-start gap-2">
            <span className="mt-0.5 text-green-500">
              <svg className="size-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
            <p className="text-sm text-gray-600">
              No account required — completely anonymous
            </p>
          </div>
          <div className="flex items-start gap-2">
            <span className="mt-0.5 text-green-500">
              <svg className="size-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
            <p className="text-sm text-gray-600">
              No analytics, telemetry, or error reporting
            </p>
          </div>
          <div className="flex items-start gap-2">
            <span className="mt-0.5 text-green-500">
              <svg className="size-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
            <p className="text-sm text-gray-600">
              Data retention: {settings.dataRetentionDays} days (older data
              auto-deleted)
            </p>
          </div>
        </div>
      </div>

      {/* About */}
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="text-sm font-semibold text-gray-900">About</h2>
        <div className="mt-3 text-sm text-gray-500">
          <p>ScrollGuard v1.0.0</p>
          <p className="mt-1">A fitness tracker for your attention.</p>
        </div>
      </div>
    </div>
  );
}

export default SettingsView;
