import { useState, useCallback } from "react";
import { X, Save, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import { useMixerStore } from "@/stores/mixerStore";

interface SaveDialogProps {
  open: boolean;
  onClose: () => void;
}

function SaveDialog({ open, onClose }: SaveDialogProps) {
  const [name, setName] = useState("");
  const saveMix = useMixerStore((s) => s.saveMix);
  const updateMix = useMixerStore((s) => s.updateMix);
  const savedMixes = useMixerStore((s) => s.savedMixes);
  const [confirmOverwriteId, setConfirmOverwriteId] = useState<string | null>(null);

  const handleSave = useCallback(() => {
    const trimmed = name.trim();
    if (!trimmed) return;
    saveMix(trimmed);
    setName("");
    onClose();
  }, [name, saveMix, onClose]);

  const handleOverwrite = useCallback(
    (id: string) => {
      if (confirmOverwriteId === id) {
        updateMix(id);
        setConfirmOverwriteId(null);
        onClose();
      } else {
        setConfirmOverwriteId(id);
      }
    },
    [confirmOverwriteId, updateMix, onClose]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter") handleSave();
      if (e.key === "Escape") onClose();
    },
    [handleSave, onClose]
  );

  const handleClose = useCallback(() => {
    setName("");
    setConfirmOverwriteId(null);
    onClose();
  }, [onClose]);

  const slotsAvailable = savedMixes.length < 5;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-sm rounded-xl bg-surface p-6 shadow-xl dark:bg-[#1E1E24]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-heading text-lg font-bold text-text-primary dark:text-[#EDEDEF]">Save Mix</h2>
              <button
                onClick={handleClose}
                className="text-text-muted transition-colors hover:text-text-primary dark:text-[#9CA3AF] dark:hover:text-[#EDEDEF]"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* New save section */}
            <label className="mb-1.5 block font-heading text-xs font-semibold text-text-secondary dark:text-[#9CA3AF]">
              Save as new
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="My Focus Mix"
              maxLength={40}
              autoFocus
              className="w-full rounded-lg border border-border bg-cream px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary dark:border-[#2E2E36] dark:bg-[#141418] dark:text-[#EDEDEF] dark:placeholder:text-[#9CA3AF] dark:focus:border-[#2DD4A8] dark:focus:ring-[#2DD4A8]"
            />

            <div className="mt-2 flex items-center justify-between">
              <p className="text-xs text-text-muted dark:text-[#9CA3AF]">
                {savedMixes.length} of 5 slots used
              </p>
              <button
                onClick={handleSave}
                disabled={!name.trim() || !slotsAvailable}
                className="flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-primary-hover disabled:opacity-40 dark:bg-[#2DD4A8] dark:text-[#141418] dark:hover:bg-[#25B890]"
              >
                <Save className="size-3" />
                Save New
              </button>
            </div>

            {/* Overwrite existing saves section */}
            {savedMixes.length > 0 && (
              <div className="mt-4 border-t border-border pt-4 dark:border-[#2E2E36]">
                <label className="mb-2 block font-heading text-xs font-semibold text-text-secondary dark:text-[#9CA3AF]">
                  Or overwrite existing
                </label>
                <div className="space-y-1.5">
                  {savedMixes.map((mix) => {
                    const isConfirming = confirmOverwriteId === mix.id;
                    return (
                      <div
                        key={mix.id}
                        className="flex items-center justify-between rounded-lg border border-border px-3 py-2 dark:border-[#2E2E36]"
                      >
                        <span className="min-w-0 flex-1 truncate text-sm text-text-primary dark:text-[#EDEDEF]">
                          {mix.name}
                        </span>
                        <button
                          onClick={() => handleOverwrite(mix.id)}
                          className={clsx(
                            "ml-2 flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-[10px] font-semibold transition-all",
                            isConfirming
                              ? "bg-secondary/15 text-secondary dark:bg-[#F0C75E]/15 dark:text-[#F0C75E]"
                              : "text-text-muted hover:bg-surface-hover hover:text-text-secondary dark:text-[#9CA3AF] dark:hover:bg-[#28282F] dark:hover:text-[#EDEDEF]"
                          )}
                          aria-label={
                            isConfirming
                              ? `Confirm overwrite ${mix.name}`
                              : `Overwrite ${mix.name} with current mix`
                          }
                          title={isConfirming ? "Click again to confirm" : "Overwrite with current mix"}
                        >
                          <RefreshCw className="size-3" />
                          {isConfirming ? "Confirm?" : "Overwrite"}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Cancel button */}
            <div className="mt-4 flex justify-end">
              <button
                onClick={handleClose}
                className="rounded-lg border border-border px-4 py-2 text-sm text-text-secondary transition-colors hover:bg-surface-hover dark:border-[#2E2E36] dark:text-[#9CA3AF] dark:hover:bg-[#28282F]"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default SaveDialog;
