import { useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Download,
  Upload,
  Trash2,
  Database,
  Check,
  AlertTriangle,
  HardDrive,
  Music2,
  BarChart3,
  Star,
  Clock,
} from "lucide-react";
import clsx from "clsx";

const STORAGE_KEYS = {
  saves: "focusdrift-saves",
  lastMix: "focusdrift-last-mix",
  stats: "focusdrift-stats",
  favorites: "focusdrift-favorites",
  locks: "focusdrift-locks",
  theme: "focusdrift-theme",
  dailyGoal: "focusdrift-daily-goal",
} as const;

interface ExportData {
  version: 1;
  exportedAt: string;
  data: {
    saves: unknown;
    lastMix: unknown;
    stats: unknown;
    favorites: unknown;
    locks?: unknown;
    theme: unknown;
    dailyGoal?: unknown;
  };
}

function getStorageSize(): string {
  let total = 0;
  for (const key of Object.values(STORAGE_KEYS)) {
    const value = localStorage.getItem(key);
    if (value) {
      total += key.length + value.length;
    }
  }
  // UTF-16 encoding: each char is 2 bytes
  const bytes = total * 2;
  if (bytes < 1024) return `${bytes} B`;
  return `${(bytes / 1024).toFixed(1)} KB`;
}

function getItemCount(key: string): number | null {
  try {
    const stored = localStorage.getItem(key);
    if (!stored) return 0;
    const parsed: unknown = JSON.parse(stored);
    if (Array.isArray(parsed)) return parsed.length;
    if (typeof parsed === "object" && parsed !== null) return Object.keys(parsed).length;
    return null;
  } catch {
    return null;
  }
}

function StorageUsageIllustration() {
  return (
    <svg
      viewBox="0 0 200 140"
      className="mx-auto w-40 text-text-muted dark:text-[#9CA3AF]"
      fill="none"
      aria-hidden="true"
    >
      {/* Server/storage rack */}
      <rect
        x="55"
        y="20"
        width="90"
        height="100"
        rx="8"
        stroke="currentColor"
        strokeWidth="2"
        opacity="0.3"
      />
      {/* Drive bays */}
      <rect x="65" y="32" width="70" height="12" rx="3" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
      <rect x="65" y="52" width="70" height="12" rx="3" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
      <rect x="65" y="72" width="70" height="12" rx="3" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
      <rect x="65" y="92" width="70" height="12" rx="3" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
      {/* LED indicators */}
      <circle cx="72" cy="38" r="2" className="fill-primary dark:fill-[#2DD4A8]" opacity="0.6" />
      <circle cx="72" cy="58" r="2" className="fill-secondary dark:fill-[#F0C75E]" opacity="0.6" />
      <circle cx="72" cy="78" r="2" className="fill-accent dark:fill-[#A89FD4]" opacity="0.6" />
      <circle cx="72" cy="98" r="2" className="fill-cat-nature dark:fill-[#5DDBA8]" opacity="0.4" />
      {/* Arrow in */}
      <path d="M30 60 L50 60" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.2" />
      <path d="M45 55 L50 60 L45 65" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.2" />
      {/* Arrow out */}
      <path d="M150 60 L170 60" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.2" />
      <path d="M165 55 L170 60 L165 65" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.2" />
    </svg>
  );
}

type ActionStatus = "idle" | "success" | "error";

interface StatusMessage {
  status: ActionStatus;
  text: string;
}

function DataPage() {
  const [statusMessage, setStatusMessage] = useState<StatusMessage>({ status: "idle", text: "" });
  const [confirmClear, setConfirmClear] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const confirmTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showStatus = useCallback((status: ActionStatus, text: string) => {
    setStatusMessage({ status, text });
    setTimeout(() => setStatusMessage({ status: "idle", text: "" }), 4000);
  }, []);

  const handleExport = useCallback(() => {
    const exportData: ExportData = {
      version: 1,
      exportedAt: new Date().toISOString(),
      data: {
        saves: safeParseStorage(STORAGE_KEYS.saves),
        lastMix: safeParseStorage(STORAGE_KEYS.lastMix),
        stats: safeParseStorage(STORAGE_KEYS.stats),
        favorites: safeParseStorage(STORAGE_KEYS.favorites),
        locks: safeParseStorage(STORAGE_KEYS.locks),
        theme: localStorage.getItem(STORAGE_KEYS.theme),
        dailyGoal: localStorage.getItem(STORAGE_KEYS.dailyGoal),
      },
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `focusdrift-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showStatus("success", "Data exported successfully.");
  }, [showStatus]);

  const handleImport = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const text = event.target?.result;
          if (typeof text !== "string") throw new Error("Could not read file");

          const parsed: unknown = JSON.parse(text);
          if (
            typeof parsed !== "object" ||
            parsed === null ||
            !("version" in parsed) ||
            !("data" in parsed)
          ) {
            throw new Error("Invalid FocusDrift backup file");
          }

          const backup = parsed as ExportData;
          if (backup.version !== 1) {
            throw new Error(`Unsupported backup version: ${String(backup.version)}`);
          }

          // Restore each data section
          if (backup.data.saves !== null && backup.data.saves !== undefined) {
            localStorage.setItem(STORAGE_KEYS.saves, JSON.stringify(backup.data.saves));
          }
          if (backup.data.lastMix !== null && backup.data.lastMix !== undefined) {
            localStorage.setItem(STORAGE_KEYS.lastMix, JSON.stringify(backup.data.lastMix));
          }
          if (backup.data.stats !== null && backup.data.stats !== undefined) {
            localStorage.setItem(STORAGE_KEYS.stats, JSON.stringify(backup.data.stats));
          }
          if (backup.data.favorites !== null && backup.data.favorites !== undefined) {
            localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(backup.data.favorites));
          }
          if (backup.data.locks !== null && backup.data.locks !== undefined) {
            localStorage.setItem(STORAGE_KEYS.locks, JSON.stringify(backup.data.locks));
          }
          if (typeof backup.data.theme === "string") {
            localStorage.setItem(STORAGE_KEYS.theme, backup.data.theme);
          }
          if (typeof backup.data.dailyGoal === "string") {
            localStorage.setItem(STORAGE_KEYS.dailyGoal, backup.data.dailyGoal);
          }

          showStatus("success", "Data imported successfully. Reload the page to see changes.");
        } catch (err) {
          const message = err instanceof Error ? err.message : "Failed to import data";
          showStatus("error", message);
        }
      };
      reader.readAsText(file);

      // Reset file input so the same file can be re-selected
      e.target.value = "";
    },
    [showStatus]
  );

  const handleClear = useCallback(
    (category: string) => {
      if (confirmClear !== category) {
        setConfirmClear(category);
        if (confirmTimerRef.current) clearTimeout(confirmTimerRef.current);
        confirmTimerRef.current = setTimeout(() => setConfirmClear(null), 3000);
        return;
      }

      // Second click — actually clear
      setConfirmClear(null);
      if (confirmTimerRef.current) clearTimeout(confirmTimerRef.current);

      switch (category) {
        case "saves":
          localStorage.removeItem(STORAGE_KEYS.saves);
          localStorage.removeItem(STORAGE_KEYS.lastMix);
          break;
        case "stats":
          localStorage.removeItem(STORAGE_KEYS.stats);
          break;
        case "favorites":
          localStorage.removeItem(STORAGE_KEYS.favorites);
          localStorage.removeItem(STORAGE_KEYS.locks);
          break;
        case "all":
          for (const key of Object.values(STORAGE_KEYS)) {
            localStorage.removeItem(key);
          }
          break;
      }

      showStatus("success", `${category === "all" ? "All data" : capitalize(category)} cleared. Reload the page to see changes.`);
    },
    [confirmClear, showStatus]
  );

  const savesCount = getItemCount(STORAGE_KEYS.saves);
  const favoritesCount = getItemCount(STORAGE_KEYS.favorites);
  const statsData = safeParseStorage(STORAGE_KEYS.stats) as { totalSessions?: number; totalFocusMinutes?: number } | null;
  const storageSize = getStorageSize();

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-2xl px-4 py-12"
    >
      <div className="mb-8 flex items-center gap-3">
        <Database className="size-8 text-primary dark:text-[#2DD4A8]" />
        <h1 className="font-heading text-3xl font-bold text-text-primary dark:text-[#EDEDEF]">
          Your Data
        </h1>
      </div>

      <p className="mb-8 text-text-secondary dark:text-[#9CA3AF]">
        All your data is stored locally in your browser. Export it to back up or transfer
        to another device. Nothing is ever sent to a server.
      </p>

      {/* Status message */}
      <AnimatePresence>
        {statusMessage.status !== "idle" && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className={clsx(
              "mb-6 flex items-center gap-3 rounded-xl border px-4 py-3",
              statusMessage.status === "success"
                ? "border-success/20 bg-success/5 text-success dark:border-[#5DDBA8]/20 dark:bg-[#5DDBA8]/5 dark:text-[#5DDBA8]"
                : "border-red-400/20 bg-red-50 text-red-600 dark:border-red-400/20 dark:bg-red-900/10 dark:text-red-400"
            )}
          >
            {statusMessage.status === "success" ? (
              <Check className="size-4 shrink-0" />
            ) : (
              <AlertTriangle className="size-4 shrink-0" />
            )}
            <p className="text-sm">{statusMessage.text}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Storage overview */}
      <div className="mb-8 rounded-xl bg-surface p-6 shadow-sm dark:bg-[#1E1E24]">
        <StorageUsageIllustration />
        <h2 className="mt-4 text-center font-heading text-sm font-semibold text-text-primary dark:text-[#EDEDEF]">
          Local Storage Usage
        </h2>
        <p className="mt-1 text-center text-xs text-text-muted dark:text-[#9CA3AF]">
          <HardDrive className="mr-1 inline size-3" />
          {storageSize} used
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <DataStat
            icon={<Music2 className="size-4" />}
            label="Saved Mixes"
            value={savesCount !== null ? String(savesCount) : "—"}
            color="text-primary dark:text-[#2DD4A8]"
          />
          <DataStat
            icon={<Star className="size-4" />}
            label="Favorites"
            value={favoritesCount !== null ? String(favoritesCount) : "—"}
            color="text-secondary dark:text-[#F0C75E]"
          />
          <DataStat
            icon={<BarChart3 className="size-4" />}
            label="Sessions"
            value={statsData?.totalSessions !== undefined ? String(statsData.totalSessions) : "0"}
            color="text-accent dark:text-[#A89FD4]"
          />
          <DataStat
            icon={<Clock className="size-4" />}
            label="Focus Time"
            value={statsData?.totalFocusMinutes ? formatMinutes(statsData.totalFocusMinutes) : "0m"}
            color="text-cat-nature dark:text-[#5DDBA8]"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="space-y-4">
        {/* Export */}
        <div className="rounded-xl border border-border p-5 dark:border-[#2E2E36]">
          <div className="flex items-start gap-4">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 dark:bg-[#2DD4A8]/10">
              <Download className="size-5 text-primary dark:text-[#2DD4A8]" />
            </div>
            <div className="flex-1">
              <h3 className="font-heading text-base font-semibold text-text-primary dark:text-[#EDEDEF]">
                Export Data
              </h3>
              <p className="mt-0.5 text-sm text-text-secondary dark:text-[#9CA3AF]">
                Download all your saved mixes, stats, and preferences as a JSON file.
              </p>
              <button
                onClick={handleExport}
                className="mt-3 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-hover dark:bg-[#2DD4A8] dark:text-[#141418] dark:hover:bg-[#25B890]"
              >
                Export as JSON
              </button>
            </div>
          </div>
        </div>

        {/* Import */}
        <div className="rounded-xl border border-border p-5 dark:border-[#2E2E36]">
          <div className="flex items-start gap-4">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 dark:bg-[#A89FD4]/10">
              <Upload className="size-5 text-accent dark:text-[#A89FD4]" />
            </div>
            <div className="flex-1">
              <h3 className="font-heading text-base font-semibold text-text-primary dark:text-[#EDEDEF]">
                Import Data
              </h3>
              <p className="mt-0.5 text-sm text-text-secondary dark:text-[#9CA3AF]">
                Restore data from a previously exported FocusDrift backup file. This will overwrite
                your current data.
              </p>
              <button
                onClick={handleImport}
                className="mt-3 rounded-lg border border-accent px-4 py-2 text-sm font-semibold text-accent transition-colors hover:bg-accent/5 dark:border-[#A89FD4] dark:text-[#A89FD4] dark:hover:bg-[#A89FD4]/5"
              >
                Choose File
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                onChange={handleFileChange}
                className="hidden"
                aria-label="Select backup file to import"
              />
            </div>
          </div>
        </div>

        {/* Clear Data */}
        <div className="rounded-xl border border-red-200 p-5 dark:border-red-900/30">
          <div className="flex items-start gap-4">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-red-50 dark:bg-red-900/10">
              <Trash2 className="size-5 text-red-500 dark:text-red-400" />
            </div>
            <div className="flex-1">
              <h3 className="font-heading text-base font-semibold text-text-primary dark:text-[#EDEDEF]">
                Clear Data
              </h3>
              <p className="mt-0.5 text-sm text-text-secondary dark:text-[#9CA3AF]">
                Permanently delete data from your browser. This cannot be undone.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <ClearButton
                  label="Saved Mixes"
                  category="saves"
                  isConfirming={confirmClear === "saves"}
                  onClick={() => handleClear("saves")}
                />
                <ClearButton
                  label="Focus Stats"
                  category="stats"
                  isConfirming={confirmClear === "stats"}
                  onClick={() => handleClear("stats")}
                />
                <ClearButton
                  label="Favorites"
                  category="favorites"
                  isConfirming={confirmClear === "favorites"}
                  onClick={() => handleClear("favorites")}
                />
                <ClearButton
                  label="All Data"
                  category="all"
                  isConfirming={confirmClear === "all"}
                  onClick={() => handleClear("all")}
                  destructive
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-8 text-center text-xs text-text-muted dark:text-[#9CA3AF]">
        FocusDrift stores all data in your browser&apos;s localStorage. No data is ever sent to a server.
      </p>
    </motion.div>
  );
}

interface DataStatProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: string;
}

function DataStat({ icon, label, value, color }: DataStatProps) {
  return (
    <div className="text-center">
      <div className={clsx("mx-auto mb-1", color)}>{icon}</div>
      <p className="text-lg font-bold text-text-primary dark:text-[#EDEDEF]">{value}</p>
      <p className="text-[10px] text-text-muted dark:text-[#9CA3AF]">{label}</p>
    </div>
  );
}

interface ClearButtonProps {
  label: string;
  category: string;
  isConfirming: boolean;
  onClick: () => void;
  destructive?: boolean;
}

function ClearButton({ label, category, isConfirming, onClick, destructive }: ClearButtonProps) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        "rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all",
        isConfirming
          ? "border-red-500 bg-red-500 text-white dark:border-red-400 dark:bg-red-500"
          : destructive
            ? "border-red-300 text-red-500 hover:border-red-400 hover:bg-red-50 dark:border-red-800 dark:text-red-400 dark:hover:border-red-700 dark:hover:bg-red-900/20"
            : "border-red-200 text-red-400 hover:border-red-300 hover:bg-red-50 dark:border-red-900/30 dark:text-red-400 dark:hover:border-red-800 dark:hover:bg-red-900/10"
      )}
      aria-label={isConfirming ? `Confirm clearing ${category}` : `Clear ${category}`}
    >
      {isConfirming ? `Confirm clear ${label.toLowerCase()}?` : label}
    </button>
  );
}

function formatMinutes(minutes: number): string {
  if (minutes < 60) return `${minutes}m`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function safeParseStorage(key: string): unknown {
  try {
    const stored = localStorage.getItem(key);
    if (!stored) return null;
    return JSON.parse(stored);
  } catch {
    return null;
  }
}

export default DataPage;
