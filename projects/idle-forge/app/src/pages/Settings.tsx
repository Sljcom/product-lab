import { useState } from "react";
import { motion } from "framer-motion";
import { Download, Upload, Trash2, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SaveManager } from "@/engine/SaveManager";

export function Settings() {
  const saveManager = new SaveManager();
  const [importText, setImportText] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  function handleExport() {
    const saved = saveManager.loadFromLocal();
    if (!saved) {
      setMessage("No save data found.");
      return;
    }
    const json = saveManager.exportSave(saved);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `idleforge-save-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMessage("Save exported!");
  }

  function handleImport() {
    if (!importText.trim()) return;
    const state = saveManager.importSave(importText);
    if (state) {
      saveManager.saveToLocal(state);
      setMessage("Save imported! Reload the page to apply.");
    } else {
      setMessage("Invalid save file.");
    }
  }

  function handleDeleteSave() {
    if (confirm("Delete ALL save data? This cannot be undone.")) {
      saveManager.deleteLocal();
      setMessage("Save data deleted.");
    }
  }

  return (
    <motion.div
      className="mx-auto max-w-2xl px-4 py-12"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <h1 className="font-heading text-3xl font-bold text-parchment">Settings</h1>

      {message && (
        <div className="mt-4 rounded-lg border border-ember/30 bg-ember/5 px-4 py-2 text-sm text-ember">
          {message}
        </div>
      )}

      {/* Save Management */}
      <Card className="mt-6">
        <h2 className="font-heading text-lg font-semibold text-parchment">Save Data</h2>
        <p className="mt-1 text-sm text-smoke">
          Your game progress is saved locally in your browser.
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          <Button variant="secondary" onClick={handleExport} className="gap-2">
            <Download className="size-4" />
            Export Save
          </Button>
          <Button variant="danger" onClick={handleDeleteSave} className="gap-2">
            <Trash2 className="size-4" />
            Delete Save
          </Button>
        </div>
      </Card>

      {/* Import */}
      <Card className="mt-4">
        <h2 className="font-heading text-lg font-semibold text-parchment">Import Save</h2>
        <p className="mt-1 text-sm text-smoke">
          Paste a save file JSON to restore your progress.
        </p>
        <textarea
          value={importText}
          onChange={(e) => setImportText(e.target.value)}
          className="mt-3 w-full rounded-lg border border-ash bg-shadow p-3 font-mono text-xs text-smoke placeholder:text-iron focus:border-ember focus:outline-none"
          rows={4}
          placeholder='Paste JSON here...'
        />
        <Button variant="secondary" onClick={handleImport} className="mt-2 gap-2">
          <Upload className="size-4" />
          Import
        </Button>
      </Card>

      {/* Privacy */}
      <Card className="mt-4">
        <h2 className="font-heading text-lg font-semibold text-parchment">Privacy</h2>
        <p className="mt-1 text-sm text-smoke">
          IdleForge stores your game data locally in your browser. No personal data is sent to any server unless you create an account for cloud saves and leaderboards.
        </p>
        <Button
          variant="ghost"
          className="mt-3"
          onClick={() => {
            localStorage.removeItem("idleforge_cookie_consent");
            setMessage("Cookie preferences reset. Refresh the page.");
          }}
        >
          Reset Cookie Preferences
        </Button>
      </Card>
    </motion.div>
  );
}
