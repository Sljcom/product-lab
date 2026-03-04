import { useState } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { motion } from "framer-motion";
import {
  Settings, Download, Upload, Trash2, Palette, Globe, ChevronRight, Shield,
  FileJson, FileSpreadsheet, AlertTriangle,
} from "lucide-react";
import { toast } from "sonner";
import clsx from "clsx";
import { db } from "@/db/database.ts";
import { useAppStore } from "@/stores/useAppStore.ts";
import { ThemeToggle } from "@/components/ThemeToggle.tsx";
import { CURRENCIES } from "@/lib/constants.ts";
import { exportAsCSV, exportAsJSON, downloadFile, importFromJSON } from "@/lib/export.ts";
import { reopenCookieConsent } from "@/components/CookieConsent.tsx";
import type { Currency } from "@/types/app.ts";

export function SettingsPage() {
  const currency = useAppStore((s) => s.currency);
  const setCurrency = useAppStore((s) => s.setCurrency);
  const resetAll = useAppStore((s) => s.resetAll);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const transactionCount = useLiveQuery(() => db.transactions.count());
  const categoryCount = useLiveQuery(() => db.categories.count());

  async function handleExportCSV() {
    const csv = await exportAsCSV();
    downloadFile(csv, `cashpulse-export-${new Date().toISOString().split("T")[0]}.csv`, "text/csv");
    toast.success("Exported as CSV");
  }

  async function handleExportJSON() {
    const json = await exportAsJSON();
    downloadFile(json, `cashpulse-export-${new Date().toISOString().split("T")[0]}.json`, "application/json");
    toast.success("Exported as JSON");
  }

  async function handleImportJSON() {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json";
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        const result = await importFromJSON(text);
        toast.success(`Imported ${result.transactions} transactions and ${result.categories} categories`);
      } catch {
        toast.error("Invalid JSON file");
      }
    };
    input.click();
  }

  async function handleClearAll() {
    await db.transactions.clear();
    await db.categories.clear();
    resetAll();
    setShowClearConfirm(false);
    toast.success("All data cleared. Refresh to restart onboarding.");
    setTimeout(() => window.location.reload(), 1000);
  }

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <div className="flex items-center gap-3">
        <Settings className="size-6 text-primary-600" />
        <h1 className="font-heading text-2xl font-bold text-text-primary">Settings</h1>
      </div>

      <div className="mt-6 space-y-6">
        {/* Appearance */}
        <section className="rounded-[var(--radius-card)] bg-surface p-4 shadow-sm ring-1 ring-border lg:p-6">
          <div className="flex items-center gap-3 mb-4">
            <Palette className="size-5 text-text-secondary" />
            <h2 className="font-heading text-base font-semibold text-text-primary">Appearance</h2>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-text-secondary">Theme</span>
            <ThemeToggle />
          </div>
        </section>

        {/* Currency */}
        <section className="rounded-[var(--radius-card)] bg-surface p-4 shadow-sm ring-1 ring-border lg:p-6">
          <div className="flex items-center gap-3 mb-4">
            <Globe className="size-5 text-text-secondary" />
            <h2 className="font-heading text-base font-semibold text-text-primary">Currency</h2>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {CURRENCIES.slice(0, 6).map((c) => (
              <button
                key={c.code}
                onClick={() => setCurrency(c.code as Currency)}
                className={clsx(
                  "flex items-center gap-2 rounded-[var(--radius-input)] border px-3 py-2 text-sm transition-colors",
                  currency === c.code
                    ? "border-primary-600 bg-primary-50 text-primary-600"
                    : "border-border text-text-secondary hover:bg-surface-hover",
                )}
              >
                <span className="font-mono font-medium">{c.symbol}</span>
                <span>{c.code}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Data management */}
        <section className="rounded-[var(--radius-card)] bg-surface p-4 shadow-sm ring-1 ring-border lg:p-6">
          <div className="flex items-center gap-3 mb-4">
            <Download className="size-5 text-text-secondary" />
            <h2 className="font-heading text-base font-semibold text-text-primary">Data</h2>
          </div>
          <p className="mb-3 text-xs text-text-muted">
            {transactionCount ?? 0} transactions, {categoryCount ?? 0} categories stored locally.
          </p>
          <div className="space-y-2">
            <button onClick={handleExportCSV} className="flex w-full items-center justify-between rounded-[var(--radius-input)] border border-border px-4 py-3 text-sm font-medium text-text-primary transition-colors hover:bg-surface-hover">
              <span className="flex items-center gap-3"><FileSpreadsheet className="size-4 text-success-500" /> Export as CSV</span>
              <ChevronRight className="size-4 text-text-muted" />
            </button>
            <button onClick={handleExportJSON} className="flex w-full items-center justify-between rounded-[var(--radius-input)] border border-border px-4 py-3 text-sm font-medium text-text-primary transition-colors hover:bg-surface-hover">
              <span className="flex items-center gap-3"><FileJson className="size-4 text-primary-500" /> Export as JSON</span>
              <ChevronRight className="size-4 text-text-muted" />
            </button>
            <button onClick={handleImportJSON} className="flex w-full items-center justify-between rounded-[var(--radius-input)] border border-border px-4 py-3 text-sm font-medium text-text-primary transition-colors hover:bg-surface-hover">
              <span className="flex items-center gap-3"><Upload className="size-4 text-warning-500" /> Import JSON</span>
              <ChevronRight className="size-4 text-text-muted" />
            </button>
          </div>
        </section>

        {/* Privacy */}
        <section className="rounded-[var(--radius-card)] bg-surface p-4 shadow-sm ring-1 ring-border lg:p-6">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="size-5 text-text-secondary" />
            <h2 className="font-heading text-base font-semibold text-text-primary">Privacy</h2>
          </div>
          <div className="space-y-2">
            <a href="/privacy" className="flex w-full items-center justify-between rounded-[var(--radius-input)] border border-border px-4 py-3 text-sm font-medium text-text-primary transition-colors hover:bg-surface-hover">
              <span>Privacy Policy</span>
              <ChevronRight className="size-4 text-text-muted" />
            </a>
            <button onClick={reopenCookieConsent} className="flex w-full items-center justify-between rounded-[var(--radius-input)] border border-border px-4 py-3 text-sm font-medium text-text-primary transition-colors hover:bg-surface-hover">
              <span>Cookie Settings</span>
              <ChevronRight className="size-4 text-text-muted" />
            </button>
          </div>
        </section>

        {/* Danger zone */}
        <section className="rounded-[var(--radius-card)] border border-danger-200 bg-danger-50 p-4 lg:p-6">
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="size-5 text-danger-500" />
            <h2 className="font-heading text-base font-semibold text-danger-700">Danger Zone</h2>
          </div>
          {showClearConfirm ? (
            <div className="space-y-3">
              <p className="text-sm text-danger-700">
                This will permanently delete all your transactions, categories, and settings. This cannot be undone.
              </p>
              <div className="flex gap-2">
                <button onClick={() => setShowClearConfirm(false)} className="flex-1 rounded-[var(--radius-button)] border border-border bg-surface py-2.5 text-sm font-medium text-text-secondary hover:bg-surface-hover">
                  Cancel
                </button>
                <button onClick={handleClearAll} className="flex-1 rounded-[var(--radius-button)] bg-danger-500 py-2.5 text-sm font-medium text-white hover:bg-danger-600">
                  Delete Everything
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setShowClearConfirm(true)}
              className="flex items-center gap-2 text-sm font-medium text-danger-600 hover:text-danger-700"
            >
              <Trash2 className="size-4" /> Clear All Data
            </button>
          )}
        </section>
      </div>
    </motion.div>
  );
}
