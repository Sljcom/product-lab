import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Moon, Sun, Monitor, Download, Trash2, LogOut, LogIn, Sparkles } from "lucide-react";
import clsx from "clsx";
import Button from "@/components/Button";
import Modal from "@/components/Modal";
import { useSettingsStore } from "@/stores/settingsStore";
import { useAuthStore } from "@/stores/authStore";
import { clearAllData, exportData } from "@/lib/db";
import type { ThemeMode } from "@/types/settings";

const THEME_OPTIONS: { value: ThemeMode; icon: typeof Sun; label: string }[] = [
  { value: "light", icon: Sun, label: "Light" },
  { value: "dark", icon: Moon, label: "Dark" },
  { value: "system", icon: Monitor, label: "System" },
];

function Settings() {
  const navigate = useNavigate();
  const { theme, setTheme, adhdMode, setAdhdMode, resetSettings } = useSettingsStore();
  const { isLoggedIn, email, isPro, clearAuth } = useAuthStore();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  async function handleExport() {
    const data = await exportData();
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `nudgehabit-export-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleDeleteAll() {
    await clearAllData();
    resetSettings();
    clearAuth();
    setShowDeleteConfirm(false);
    navigate("/");
  }

  return (
    <div className="px-4 py-6 space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h1>

      {/* Account */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
          Account
        </h2>
        {isLoggedIn ? (
          <div className="space-y-2">
            <div className="rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-4">
              <p className="text-sm text-gray-700 dark:text-gray-300">{email}</p>
              {isPro && (
                <span className="inline-flex items-center gap-1 mt-1 text-xs font-medium text-amber-600 dark:text-amber-400">
                  <Sparkles className="size-3" /> Pro
                </span>
              )}
            </div>
            <Button variant="ghost" size="sm" onClick={() => { clearAuth(); }}>
              <LogOut className="size-4 mr-1.5" /> Sign Out
            </Button>
          </div>
        ) : (
          <Button variant="secondary" size="sm" onClick={() => navigate("/auth")}>
            <LogIn className="size-4 mr-1.5" /> Sign In for Cloud Sync
          </Button>
        )}
      </section>

      {/* Preferences */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
          Preferences
        </h2>

        <div className="rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-4 space-y-4">
          {/* Theme */}
          <div>
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Theme</p>
            <div className="flex gap-2">
              {THEME_OPTIONS.map(({ value, icon: Icon, label }) => (
                <button
                  key={value}
                  onClick={() => setTheme(value)}
                  className={clsx(
                    "flex-1 flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium transition-all",
                    theme === value
                      ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 border-2 border-green-300 dark:border-green-700"
                      : "bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-400 border-2 border-transparent",
                  )}
                >
                  <Icon className="size-4" />
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* ADHD Mode */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">ADHD-Friendly Mode</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Celebration animations, simplified views</p>
            </div>
            <button
              onClick={() => setAdhdMode(!adhdMode)}
              className={clsx(
                "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
                adhdMode ? "bg-green-500" : "bg-gray-300 dark:bg-gray-600",
              )}
              role="switch"
              aria-checked={adhdMode}
            >
              <span
                className={clsx(
                  "inline-block size-4 transform rounded-full bg-white transition-transform",
                  adhdMode ? "translate-x-6" : "translate-x-1",
                )}
              />
            </button>
          </div>
        </div>
      </section>

      {/* Data */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
          Data
        </h2>
        <div className="space-y-2">
          <Button variant="secondary" size="sm" fullWidth onClick={handleExport}>
            <Download className="size-4 mr-1.5" /> Export Data (JSON)
          </Button>
          <Button variant="danger" size="sm" fullWidth onClick={() => setShowDeleteConfirm(true)}>
            <Trash2 className="size-4 mr-1.5" /> Delete All Data
          </Button>
        </div>
      </section>

      {/* About */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
          About
        </h2>
        <div className="space-y-1">
          <a href="/privacy" className="block text-sm text-gray-600 dark:text-gray-400 hover:text-green-600 py-1">
            Privacy Policy
          </a>
          <a href="/terms" className="block text-sm text-gray-600 dark:text-gray-400 hover:text-green-600 py-1">
            Terms of Service
          </a>
          <button
            onClick={() => useSettingsStore.getState().setCookieConsent(false)}
            className="block text-sm text-gray-600 dark:text-gray-400 hover:text-green-600 py-1"
          >
            Cookie Preferences
          </button>
        </div>
      </section>

      {!isPro && (
        <Button fullWidth onClick={() => navigate("/upgrade")}>
          <Sparkles className="size-4 mr-1.5" /> Upgrade to Pro
        </Button>
      )}

      <Modal open={showDeleteConfirm} onClose={() => setShowDeleteConfirm(false)} title="Delete All Data?">
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          This will permanently delete all your habits, history, and settings. This action cannot be undone.
        </p>
        <div className="flex gap-3">
          <Button variant="secondary" onClick={() => setShowDeleteConfirm(false)} fullWidth>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDeleteAll} fullWidth>
            Delete Everything
          </Button>
        </div>
      </Modal>
    </div>
  );
}

export default Settings;
