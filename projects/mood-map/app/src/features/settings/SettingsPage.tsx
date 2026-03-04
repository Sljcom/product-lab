import { useState } from "react";
import { Download, Trash2, Shield, Bell, ChevronRight } from "lucide-react";
import { useLocalEntries } from "@/hooks/useLocalEntries";
import { useAppStore } from "@/store/appStore";
import { clearAllEntries } from "@/lib/db";
import { useToast } from "@/components/Toast";
import type { MoodEntry } from "@/types";

export function SettingsPage() {
  const { entries } = useLocalEntries();
  const { cookieConsent, setCookieConsent } = useAppStore();
  const { showToast } = useToast();
  const [deleteConfirm, setDeleteConfirm] = useState(false);
  const [deletePhrase, setDeletePhrase] = useState("");

  function handleExport() {
    const data = {
      exportedAt: new Date().toISOString(),
      totalEntries: entries.length,
      entries: entries.map((e: MoodEntry) => ({
        id: e.id,
        moodLevel: e.moodLevel,
        lat: e.lat,
        lng: e.lng,
        placeName: e.placeName,
        note: e.note,
        createdAt: e.createdAt,
      })),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `moodmap-export-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("Data exported successfully");
  }

  async function handleDeleteAll() {
    if (deletePhrase !== "delete my data") {
      showToast("Please type the confirmation phrase", "error");
      return;
    }
    await clearAllEntries();
    setDeleteConfirm(false);
    setDeletePhrase("");
    showToast("All data deleted");
    window.location.reload();
  }

  return (
    <div className="flex flex-col h-full overflow-auto">
      <div className="px-4 py-4 border-b border-border">
        <h1 className="font-heading font-bold text-xl text-ink-primary">Settings</h1>
      </div>

      <div className="p-4 flex flex-col gap-4">
        {/* Data section */}
        <section>
          <h2 className="font-heading font-semibold text-sm text-ink-tertiary uppercase tracking-wide mb-2">
            Your Data
          </h2>
          <div className="bg-surface rounded-xl border border-border overflow-hidden shadow-card">
            {/* Export */}
            <button
              onClick={handleExport}
              className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-bg transition-colors focus:outline-none focus:ring-2 focus:ring-inset focus:ring-accent"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Download size={16} className="text-accent" aria-hidden="true" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium text-ink-primary">Export My Data</p>
                  <p className="text-xs text-ink-tertiary">{entries.length} entries as JSON</p>
                </div>
              </div>
              <ChevronRight size={16} className="text-ink-tertiary" aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* Privacy section */}
        <section>
          <h2 className="font-heading font-semibold text-sm text-ink-tertiary uppercase tracking-wide mb-2">
            Privacy
          </h2>
          <div className="bg-surface rounded-xl border border-border overflow-hidden shadow-card">
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Shield size={16} className="text-accent" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-medium text-ink-primary">Cookie Preferences</p>
                  <p className="text-xs text-ink-tertiary">
                    Currently: {cookieConsent === "accepted" ? "All accepted" : "Non-essential rejected"}
                  </p>
                </div>
              </div>
              <select
                value={cookieConsent ?? "rejected"}
                onChange={(e) =>
                  setCookieConsent(e.target.value as "accepted" | "rejected")
                }
                className="text-sm border border-border rounded-lg px-2 py-1 text-ink-primary bg-surface focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <option value="rejected">Reject non-essential</option>
                <option value="accepted">Accept all</option>
              </select>
            </div>
            <a
              href="/privacy"
              className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-bg transition-colors text-sm font-medium text-ink-primary"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-bg flex items-center justify-center">
                  <Bell size={16} className="text-ink-secondary" aria-hidden="true" />
                </div>
                Privacy Policy
              </div>
              <ChevronRight size={16} className="text-ink-tertiary" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* Danger zone */}
        <section>
          <h2 className="font-heading font-semibold text-sm text-mood-verylow uppercase tracking-wide mb-2">
            Danger Zone
          </h2>
          <div className="bg-surface rounded-xl border border-mood-verylow/30 overflow-hidden shadow-card">
            {!deleteConfirm ? (
              <button
                onClick={() => setDeleteConfirm(true)}
                className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-mood-verylow/5 transition-colors focus:outline-none focus:ring-2 focus:ring-inset focus:ring-mood-verylow"
              >
                <div className="w-8 h-8 rounded-lg bg-mood-verylow/10 flex items-center justify-center">
                  <Trash2 size={16} className="text-mood-verylow" aria-hidden="true" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium text-mood-verylow">Delete All Data</p>
                  <p className="text-xs text-ink-tertiary">Permanently removes all mood entries from this device</p>
                </div>
              </button>
            ) : (
              <div className="p-4 flex flex-col gap-3">
                <p className="text-sm text-ink-primary font-medium">
                  This will permanently delete all {entries.length} entries. Type{" "}
                  <code className="font-mono bg-bg px-1 rounded text-mood-verylow">delete my data</code>{" "}
                  to confirm.
                </p>
                <input
                  type="text"
                  value={deletePhrase}
                  onChange={(e) => setDeletePhrase(e.target.value)}
                  placeholder="Type: delete my data"
                  className="w-full px-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-mood-verylow bg-surface text-ink-primary placeholder:text-ink-tertiary"
                  autoFocus
                />
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setDeleteConfirm(false);
                      setDeletePhrase("");
                    }}
                    className="flex-1 py-2 rounded-lg border border-border text-sm font-medium text-ink-secondary hover:bg-bg transition-colors focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleDeleteAll}
                    disabled={deletePhrase !== "delete my data"}
                    className="flex-1 py-2 rounded-lg bg-mood-verylow text-white text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-40 focus:outline-none focus:ring-2 focus:ring-mood-verylow focus:ring-offset-2"
                  >
                    Delete All
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* App info */}
        <div className="text-center py-4">
          <p className="text-xs text-ink-tertiary">MoodMap · Your location stays on your device</p>
        </div>
      </div>
    </div>
  );
}
