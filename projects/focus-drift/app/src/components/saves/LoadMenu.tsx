import { useState, useRef, useEffect, useCallback } from "react";
import { ChevronDown, Trash2, FolderOpen, Check } from "lucide-react";
import clsx from "clsx";
import { useMixerStore } from "@/stores/mixerStore";

function LoadMenu() {
  const [open, setOpen] = useState(false);
  const [confirmingId, setConfirmingId] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const confirmTimerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const savedMixes = useMixerStore((s) => s.savedMixes);
  const loadMix = useMixerStore((s) => s.loadMix);
  const deleteMix = useMixerStore((s) => s.deleteMix);

  const clearConfirm = useCallback(() => {
    setConfirmingId(null);
    if (confirmTimerRef.current) clearTimeout(confirmTimerRef.current);
  }, []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
        clearConfirm();
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [clearConfirm]);

  useEffect(() => {
    if (!open) clearConfirm();
  }, [open, clearConfirm]);

  useEffect(() => {
    return () => {
      if (confirmTimerRef.current) clearTimeout(confirmTimerRef.current);
    };
  }, []);

  function handleDeleteClick(e: React.MouseEvent, mixId: string) {
    e.stopPropagation();
    if (confirmingId === mixId) {
      deleteMix(mixId);
      clearConfirm();
    } else {
      setConfirmingId(mixId);
      if (confirmTimerRef.current) clearTimeout(confirmTimerRef.current);
      confirmTimerRef.current = setTimeout(() => {
        setConfirmingId(null);
      }, 3000);
    }
  }

  if (savedMixes.length === 0) return null;

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 rounded-lg border border-border px-2 py-2 text-sm text-text-secondary transition-colors hover:bg-surface-hover sm:px-3 dark:border-[#2E2E36] dark:text-[#9CA3AF] dark:hover:bg-[#28282F]"
        aria-label="Load saved mix"
      >
        <FolderOpen className="size-4" />
        <span className="hidden sm:inline">Load</span>
        <ChevronDown className={clsx("size-3 transition-transform", open && "rotate-180")} />
      </button>

      {open && (
        <div className="absolute right-0 top-full z-20 mt-1 w-56 rounded-lg border border-border bg-surface py-1 shadow-lg dark:border-[#2E2E36] dark:bg-[#1E1E24]">
          {savedMixes.map((mix) => {
            const isConfirming = confirmingId === mix.id;
            return (
              <div
                key={mix.id}
                className="flex items-center justify-between px-3 py-2 hover:bg-surface-hover dark:hover:bg-[#28282F]"
              >
                <button
                  onClick={() => {
                    loadMix(mix);
                    setOpen(false);
                  }}
                  className="flex-1 text-left text-sm text-text-primary dark:text-[#EDEDEF]"
                >
                  {mix.name}
                </button>
                <button
                  onClick={(e) => handleDeleteClick(e, mix.id)}
                  className={clsx(
                    "ml-2 transition-colors",
                    isConfirming
                      ? "text-red-500 dark:text-red-400"
                      : "text-text-muted hover:text-red-500 dark:text-[#9CA3AF]"
                  )}
                  aria-label={isConfirming ? `Confirm delete ${mix.name}` : `Delete ${mix.name}`}
                  title={isConfirming ? "Click again to confirm" : `Delete ${mix.name}`}
                >
                  {isConfirming ? (
                    <Check className="size-3.5" />
                  ) : (
                    <Trash2 className="size-3.5" />
                  )}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default LoadMenu;
