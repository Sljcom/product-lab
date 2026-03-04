"use client";

import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Keyboard,
  Move,
  Maximize2,
  RotateCw,
  Undo2,
  Expand,
  Command,
} from "lucide-react";
import { useFocusTrap } from "@/lib/useFocusTrap";

interface ShortcutEntry {
  keys: string[];
  description: string;
}

interface ShortcutGroup {
  title: string;
  icon: React.ReactNode;
  shortcuts: ShortcutEntry[];
}

const isMac =
  typeof navigator !== "undefined" && /Mac|iPod|iPhone|iPad/.test(navigator.userAgent);

const modKey = isMac ? "\u2318" : "Ctrl";

const SHORTCUT_GROUPS: ShortcutGroup[] = [
  {
    title: "Canvas Position",
    icon: <Move className="h-4 w-4" />,
    shortcuts: [
      { keys: ["\u2190", "\u2191", "\u2192", "\u2193"], description: "Nudge design 1%" },
      { keys: ["Shift", "+", "Arrow"], description: "Nudge design 5%" },
    ],
  },
  {
    title: "Canvas Size",
    icon: <Maximize2 className="h-4 w-4" />,
    shortcuts: [
      { keys: ["+", "/", "="], description: "Increase size 2%" },
      { keys: ["-"], description: "Decrease size 2%" },
    ],
  },
  {
    title: "Canvas Rotate",
    icon: <RotateCw className="h-4 w-4" />,
    shortcuts: [
      { keys: ["]"], description: "Rotate clockwise 5\u00B0" },
      { keys: ["["], description: "Rotate counter-clockwise 5\u00B0" },
    ],
  },
  {
    title: "History",
    icon: <Undo2 className="h-4 w-4" />,
    shortcuts: [
      { keys: [modKey, "Z"], description: "Undo" },
      { keys: [modKey, "Shift", "Z"], description: "Redo" },
    ],
  },
  {
    title: "Toolbar Navigation",
    icon: <Keyboard className="h-4 w-4" />,
    shortcuts: [
      { keys: ["\u2190", "\u2192"], description: "Switch tabs (when focused)" },
      { keys: ["Home"], description: "Jump to first tab" },
      { keys: ["End"], description: "Jump to last tab" },
    ],
  },
  {
    title: "Preview Mode",
    icon: <Expand className="h-4 w-4" />,
    shortcuts: [
      { keys: ["+", "/", "-"], description: "Zoom in / out" },
      { keys: ["D"], description: "Toggle design visibility" },
      { keys: ["G"], description: "Toggle alignment grid" },
      { keys: ["\u2190", "\u2192"], description: "Cycle product views" },
      { keys: ["Esc"], description: "Close preview" },
    ],
  },
];

interface KeyboardShortcutsProps {
  open: boolean;
  onClose: () => void;
}

export function KeyboardShortcuts({ open, onClose }: KeyboardShortcutsProps) {
  const focusTrapRef = useFocusTrap<HTMLDivElement>(open);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (!open) return;
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, handleKeyDown]);

  // Lock body scroll while open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Dialog */}
          <motion.div
            className="fixed inset-0 z-[61] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              ref={focusTrapRef}
              className="relative max-h-[80vh] w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-gray-900"
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              role="dialog"
              aria-modal="true"
              aria-label="Keyboard shortcuts"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 dark:border-gray-800">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-100 text-brand-600 dark:bg-brand-900/50 dark:text-brand-400">
                    <Command className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-gray-900 dark:text-gray-100">
                      Keyboard Shortcuts
                    </h2>
                    <p className="text-xs text-gray-400 dark:text-gray-500">
                      Design Studio controls
                    </p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="rounded-full p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 dark:text-gray-500 dark:hover:bg-gray-800 dark:hover:text-gray-300"
                  aria-label="Close shortcuts"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Shortcut groups */}
              <div className="overflow-y-auto overscroll-contain px-5 py-4" style={{ maxHeight: "calc(80vh - 8rem)" }}>
                <div className="flex flex-col gap-5">
                  {SHORTCUT_GROUPS.map((group, groupIndex) => (
                    <motion.div
                      key={group.title}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: groupIndex * 0.04, duration: 0.2 }}
                    >
                      <div className="mb-2 flex items-center gap-2">
                        <span className="text-gray-400 dark:text-gray-500">
                          {group.icon}
                        </span>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                          {group.title}
                        </h3>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        {group.shortcuts.map((shortcut) => (
                          <div
                            key={shortcut.description}
                            className="flex items-center justify-between rounded-lg px-2.5 py-1.5 transition-colors hover:bg-gray-50 dark:hover:bg-gray-800/50"
                          >
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              {shortcut.description}
                            </span>
                            <div className="flex items-center gap-1">
                              {shortcut.keys.map((key, i) => (
                                <span key={i}>
                                  {key === "+" && i > 0 ? (
                                    <span className="px-0.5 text-[10px] text-gray-300 dark:text-gray-600">
                                      +
                                    </span>
                                  ) : null}
                                  <kbd className="inline-flex min-w-[1.5rem] items-center justify-center rounded-md border border-gray-200 bg-gray-50 px-1.5 py-0.5 text-[11px] font-medium text-gray-600 shadow-[0_1px_0_1px_rgba(0,0,0,0.04)] dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:shadow-[0_1px_0_1px_rgba(0,0,0,0.3)]">
                                    {key}
                                  </kbd>
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Footer hint */}
              <div className="border-t border-gray-100 px-5 py-3 dark:border-gray-800">
                <p className="text-center text-[11px] text-gray-400 dark:text-gray-500">
                  Press{" "}
                  <kbd className="mx-0.5 inline-flex items-center justify-center rounded border border-gray-200 bg-gray-50 px-1.5 py-0.5 text-[10px] font-medium text-gray-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400">
                    ?
                  </kbd>{" "}
                  anytime in the Design Studio to show this
                </p>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

interface ShortcutsButtonProps {
  onClick: () => void;
}

export function ShortcutsButton({ onClick }: ShortcutsButtonProps) {
  return (
    <button
      onClick={onClick}
      className="flex items-center justify-center rounded-lg p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-gray-200"
      title="Keyboard shortcuts (?)"
      aria-label="Show keyboard shortcuts"
    >
      <Keyboard className="h-4 w-4" />
    </button>
  );
}
