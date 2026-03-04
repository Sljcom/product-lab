import { useState, useRef, useEffect } from "react";
import { Music, ChevronDown, Lock } from "lucide-react";
import clsx from "clsx";
import { KITS } from "@/lib/audio/kits";
import { useBeatStore } from "@/stores/beat-store";

function KitSelector() {
  const { kitId, setKitId } = useBeatStore();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const currentKit = KITS.find((k) => k.id === kitId) ?? KITS[0]!;

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className={clsx(
          "flex items-center gap-2 px-3 py-2 rounded-[var(--radius-md)]",
          "bg-bg-elevated border border-border text-sm text-text-body",
          "hover:border-border-hover hover:text-text-bright transition-colors",
        )}
      >
        <Music className="size-4 text-violet" />
        <span>{currentKit.name}</span>
        <ChevronDown className={clsx("size-4 text-text-muted transition-transform", open && "rotate-180")} />
      </button>

      {open && (
        <div className="absolute top-full left-0 mt-1 w-56 bg-bg-surface border border-border rounded-[var(--radius-md)] shadow-card z-20 py-1">
          {KITS.map((kit) => (
            <button
              key={kit.id}
              onClick={() => {
                if (!kit.isPremium) {
                  setKitId(kit.id);
                  setOpen(false);
                }
              }}
              className={clsx(
                "w-full flex items-center justify-between px-3 py-2 text-sm transition-colors",
                kit.id === kitId
                  ? "text-violet bg-violet/10"
                  : kit.isPremium
                    ? "text-text-muted cursor-not-allowed"
                    : "text-text-body hover:bg-bg-elevated hover:text-text-bright",
              )}
            >
              <div className="flex items-center gap-2">
                <span>{kit.name}</span>
                <span className="text-xs text-text-muted">{kit.category}</span>
              </div>
              {kit.isPremium && <Lock className="size-3.5 text-warning" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default KitSelector;
