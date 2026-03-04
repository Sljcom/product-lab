import { useState } from "react";
import { Bookmark, Sliders } from "lucide-react";
import { motion } from "framer-motion";
import { useMixerStore } from "@/stores/useMixerStore";
import Button from "@/components/ui/Button";
import SoundGrid from "./SoundGrid";
import SaveShelfModal from "./SaveShelfModal";

function MixerPage() {
  const { activeSounds, clearAll } = useMixerStore();
  const [saveOpen, setSaveOpen] = useState(false);
  const [savedSlug, setSavedSlug] = useState<string | null>(null);
  const activeCount = Object.keys(activeSounds).length;

  function handleSaved(shelfId: string) {
    setSavedSlug(shelfId);
    setTimeout(() => setSavedSlug(null), 5000);
  }

  function handleUpgradeRequired() {
    // In full implementation: open an upgrade modal
    window.location.href = "/upgrade";
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mx-auto max-w-5xl px-4 py-8"
    >
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-white">
            Mix Your Environment
          </h1>
          <p className="mt-1 text-slate-400">
            Layer sounds to create your perfect focus environment.
          </p>
        </div>

        {/* Action bar */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-3 py-2">
            <Sliders className="size-4 text-slate-500" />
            <span className="font-mono text-sm text-slate-400">
              {activeCount} / 4 layers
            </span>
          </div>
          {activeCount > 0 && (
            <>
              <Button variant="ghost" size="sm" onClick={clearAll}>
                Clear all
              </Button>
              <Button
                size="sm"
                onClick={() => setSaveOpen(true)}
              >
                <Bookmark className="size-4" />
                Save shelf
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Saved success banner */}
      {savedSlug && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="mb-6 flex items-center gap-3 rounded-xl border border-green-800/40 bg-green-950/30 px-4 py-3"
        >
          <span className="text-green-400 text-sm font-medium">
            Shelf saved! Check your dashboard to manage and share it.
          </span>
        </motion.div>
      )}

      {/* Sound Grid */}
      <SoundGrid onUpgradeRequired={handleUpgradeRequired} />

      {/* Save modal */}
      <SaveShelfModal
        isOpen={saveOpen}
        onClose={() => setSaveOpen(false)}
        onSaved={handleSaved}
      />
    </motion.div>
  );
}

export default MixerPage;
