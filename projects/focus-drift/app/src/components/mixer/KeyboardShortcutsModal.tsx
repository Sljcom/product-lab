import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Keyboard } from "lucide-react";
import clsx from "clsx";

interface KeyboardShortcutsModalProps {
  open: boolean;
  onClose: () => void;
}

interface ShortcutEntry {
  keys: string[];
  description: string;
}

interface ShortcutSection {
  label: string;
  shortcuts: ShortcutEntry[];
}

const SHORTCUT_SECTIONS: ShortcutSection[] = [
  {
    label: "Playback",
    shortcuts: [
      { keys: ["Space"], description: "Pause / Resume all sounds" },
      { keys: ["Escape"], description: "Stop all sounds" },
      { keys: ["M"], description: "Mute / Unmute" },
    ],
  },
  {
    label: "Volume",
    shortcuts: [
      { keys: ["\u2191"], description: "Volume up (+5%)" },
      { keys: ["\u2193"], description: "Volume down (-5%)" },
    ],
  },
  {
    label: "Scenes & Mixing",
    shortcuts: [
      { keys: ["1", "-", "6"], description: "Load scene preset" },
      { keys: ["R"], description: "Surprise Me (random mix)" },
      { keys: ["B"], description: "Toggle binaural beats" },
      { keys: ["Shift", "+", "Click"], description: "Solo / un-solo a sound" },
    ],
  },
  {
    label: "Grid Navigation",
    shortcuts: [
      { keys: ["\u2190", "\u2192"], description: "Move between sound tiles" },
      { keys: ["\u2191", "\u2193"], description: "Move up/down rows" },
      { keys: ["Home"], description: "Jump to first sound" },
      { keys: ["End"], description: "Jump to last sound" },
    ],
  },
  {
    label: "Other",
    shortcuts: [
      { keys: ["Ctrl", "+", "Z"], description: "Undo last mix change" },
      { keys: ["/"], description: "Focus search bar" },
      { keys: ["?"], description: "Toggle this panel" },
    ],
  },
];

function KeyboardShortcutsModal({ open, onClose }: KeyboardShortcutsModalProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (!open) return undefined;
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, handleKeyDown]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed inset-x-4 top-[20%] z-50 mx-auto max-w-sm rounded-2xl border border-border bg-surface p-6 shadow-xl dark:border-[#2E2E36] dark:bg-[#1E1E24]"
            role="dialog"
            aria-modal="true"
            aria-label="Keyboard shortcuts"
          >
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Keyboard className="size-5 text-primary dark:text-[#2DD4A8]" />
                <h2 className="font-heading text-lg font-bold text-text-primary dark:text-[#EDEDEF]">
                  Keyboard Shortcuts
                </h2>
              </div>
              <button
                onClick={onClose}
                className="rounded-lg p-1.5 text-text-muted transition-colors hover:bg-surface-hover hover:text-text-primary dark:text-[#9CA3AF] dark:hover:bg-[#28282F] dark:hover:text-[#EDEDEF]"
                aria-label="Close shortcuts panel"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="space-y-5">
              {SHORTCUT_SECTIONS.map((section) => (
                <div key={section.label}>
                  <h3 className="mb-2 font-heading text-[11px] font-semibold uppercase tracking-wider text-text-muted dark:text-[#9CA3AF]">
                    {section.label}
                  </h3>
                  <div className="space-y-2.5">
                    {section.shortcuts.map((shortcut) => (
                      <div
                        key={shortcut.description}
                        className="flex items-center justify-between gap-4"
                      >
                        <span className="text-sm text-text-secondary dark:text-[#9CA3AF]">
                          {shortcut.description}
                        </span>
                        <div className="flex shrink-0 gap-0.5">
                          {shortcut.keys.map((key) => (
                            <kbd
                              key={key}
                              className={clsx(
                                "inline-flex min-w-[28px] items-center justify-center rounded-md border px-2 py-1",
                                "font-mono text-xs font-medium",
                                "border-border bg-cream text-text-primary shadow-sm",
                                "dark:border-[#2E2E36] dark:bg-[#141418] dark:text-[#EDEDEF]",
                                (key === "-" || key === "+") && "min-w-0 border-0 bg-transparent px-0 shadow-none"
                              )}
                            >
                              {key}
                            </kbd>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-5 text-center text-xs text-text-muted dark:text-[#9CA3AF]">
              Shortcuts work when the mixer is active and no text input is focused.
            </p>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default KeyboardShortcutsModal;
