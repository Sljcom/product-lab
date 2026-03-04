import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Moon,
  Sun,
  Bell,
  BellOff,
  Download,
  Trash2,
  Shield,
  Info,
} from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Toggle } from "@/components/ui/Toggle";
import { Modal } from "@/components/ui/Modal";
import { getSettings, saveSettings } from "@/lib/db/settings";
import { getAllSleepLogs, deleteAllSleepLogs } from "@/lib/db/sleep-logs";
import { getAllHabits, deleteAllHabits } from "@/lib/db/habits";
import { exportToJSON, exportToCSV, downloadFile } from "@/lib/utils/export";
import { useAppStore } from "@/stores/useAppStore";
import type { UserSettings } from "@/types/settings";

export function SettingsPage() {
  const navigate = useNavigate();
  const [settings, setSettings] = useState<UserSettings | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const { setTheme, proStatus } = useAppStore();
  const isPro = proStatus !== "free";

  const loadSettings = useCallback(async () => {
    const s = await getSettings();
    setSettings(s);
  }, []);

  useEffect(() => {
    void loadSettings();
  }, [loadSettings]);

  async function updateSetting(key: keyof UserSettings, value: UserSettings[keyof UserSettings]) {
    if (!settings) return;
    const updated = { ...settings, [key]: value };
    setSettings(updated);
    await saveSettings({ [key]: value });
    if (key === "theme" && typeof value === "string") {
      setTheme(value as UserSettings["theme"]);
    }
  }

  async function handleExport(format: "json" | "csv") {
    const logs = await getAllSleepLogs();
    const habits = await getAllHabits();
    if (format === "json") {
      const content = exportToJSON(logs, habits);
      downloadFile(content, `dreamlog-export-${Date.now()}.json`, "application/json");
    } else {
      const content = exportToCSV(logs, habits);
      downloadFile(content, `dreamlog-export-${Date.now()}.csv`, "text/csv");
    }
  }

  async function handleDeleteAll() {
    await deleteAllSleepLogs();
    await deleteAllHabits();
    setDeleteModalOpen(false);
    navigate("/");
  }

  if (!settings) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-5"
    >
      <PageHeader title="Settings" />

      <div className="space-y-2">
        <h3 className="text-xs font-medium uppercase tracking-wide text-mist">
          Display
        </h3>
        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {settings.theme === "dark" ? (
                <Moon className="size-5 text-lavender-light" />
              ) : (
                <Sun className="size-5 text-amber" />
              )}
              <span className="text-sm font-medium text-moonlight">Theme</span>
            </div>
            <div className="flex gap-1">
              {(["dark", "light"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => void updateSetting("theme", t)}
                  className={`rounded-lg px-3 py-1 text-xs font-medium capitalize transition-colors ${
                    settings.theme === t
                      ? "bg-lavender/20 text-lavender-light"
                      : "text-mist hover:text-moonlight"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <div className="space-y-2">
        <h3 className="text-xs font-medium uppercase tracking-wide text-mist">
          Reminders
        </h3>
        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {settings.reminderEnabled ? (
                <Bell className="size-5 text-peach" />
              ) : (
                <BellOff className="size-5 text-mist" />
              )}
              <div>
                <span className="text-sm font-medium text-moonlight">
                  Morning Reminder
                </span>
                <p className="text-xs text-mist">
                  Remind me to log sleep
                </p>
              </div>
            </div>
            <Toggle
              checked={settings.reminderEnabled}
              onChange={(v) => void updateSetting("reminderEnabled", v)}
              label=""
            />
          </div>
          {settings.reminderEnabled && (
            <div className="ml-8">
              <input
                type="time"
                value={settings.reminderTime}
                onChange={(e) => void updateSetting("reminderTime", e.target.value)}
                className="rounded-xl border border-dusk-light bg-dusk px-3 py-2 text-sm font-semibold text-moonlight focus:border-lavender focus:outline-none"
              />
            </div>
          )}
        </Card>
      </div>

      <div className="space-y-2">
        <h3 className="text-xs font-medium uppercase tracking-wide text-mist">
          Data
        </h3>
        <Card className="space-y-3">
          <div className="flex items-center gap-3">
            <Download className="size-5 text-teal" />
            <span className="text-sm font-medium text-moonlight">
              Export Data
            </span>
          </div>
          <div className="ml-8 flex gap-2">
            <Button
              size="sm"
              variant="secondary"
              onClick={() => void handleExport("json")}
            >
              JSON
            </Button>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => void handleExport("csv")}
            >
              CSV
            </Button>
          </div>
          {!isPro && (
            <p className="ml-8 text-xs text-mist">
              Free users: last 14 days. Upgrade for full history.
            </p>
          )}
        </Card>

        <Card>
          <button
            onClick={() => setDeleteModalOpen(true)}
            className="flex w-full items-center gap-3 text-left"
          >
            <Trash2 className="size-5 text-coral" />
            <div>
              <span className="text-sm font-medium text-coral">
                Delete All Data
              </span>
              <p className="text-xs text-mist">
                Permanently remove all sleep logs and habits
              </p>
            </div>
          </button>
        </Card>
      </div>

      <div className="space-y-2">
        <h3 className="text-xs font-medium uppercase tracking-wide text-mist">
          About
        </h3>
        <Card className="space-y-3">
          <button
            onClick={() => navigate("/privacy")}
            className="flex w-full items-center gap-3 text-left"
          >
            <Shield className="size-5 text-lavender-light" />
            <span className="text-sm font-medium text-moonlight">
              Privacy Policy
            </span>
          </button>
          <div className="flex items-center gap-3">
            <Info className="size-5 text-mist" />
            <span className="text-xs text-mist">DreamLog v1.0.0</span>
          </div>
        </Card>
      </div>

      <Modal
        open={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Delete All Data?"
      >
        <p className="mb-4 text-sm text-mist">
          This will permanently delete all your sleep logs, habit data, and
          settings. This action cannot be undone.
        </p>
        <div className="flex gap-2">
          <Button
            variant="secondary"
            className="flex-1"
            onClick={() => setDeleteModalOpen(false)}
          >
            Cancel
          </Button>
          <Button
            variant="danger"
            className="flex-1"
            onClick={() => void handleDeleteAll()}
          >
            Delete Everything
          </Button>
        </div>
      </Modal>
    </motion.div>
  );
}
