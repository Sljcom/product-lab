import { Lock, Unlock, Copy, Check } from "lucide-react";
import { useState, useCallback } from "react";
import clsx from "clsx";
import ColorPicker from "./ColorPicker";

interface SwatchProps {
  hex: string;
  name: string;
  locked: boolean;
  onToggleLock: () => void;
  onColorChange: (hex: string) => void;
}

function Swatch({ hex, name, locked, onToggleLock, onColorChange }: SwatchProps) {
  const [showPicker, setShowPicker] = useState(false);
  const [copied, setCopied] = useState(false);

  const isLight = useCallback(() => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return (r * 299 + g * 587 + b * 114) / 1000 > 128;
  }, [hex]);

  const textClass = isLight() ? "text-zinc-800" : "text-white";

  const copyHex = async () => {
    await navigator.clipboard.writeText(hex.toUpperCase());
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="group relative flex flex-1 flex-col">
      <div
        className="relative flex min-h-[200px] flex-1 cursor-pointer flex-col items-center justify-end rounded-xl p-4 transition-all hover:scale-[1.02] sm:min-h-[280px]"
        style={{ backgroundColor: hex }}
        onClick={() => setShowPicker(!showPicker)}
      >
        <div
          className={clsx(
            "absolute right-2 top-2 flex gap-1 opacity-0 transition-opacity group-hover:opacity-100",
            textClass
          )}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleLock();
            }}
            className="rounded-lg p-1.5 backdrop-blur-sm transition-colors hover:bg-black/10"
            aria-label={locked ? "Unlock color" : "Lock color"}
          >
            {locked ? (
              <Lock className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <Unlock className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              void copyHex();
            }}
            className="rounded-lg p-1.5 backdrop-blur-sm transition-colors hover:bg-black/10"
            aria-label="Copy hex code"
          >
            {copied ? (
              <Check className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <Copy className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>
        </div>

        {locked && (
          <div className={clsx("absolute left-2 top-2", textClass)}>
            <Lock className="h-3.5 w-3.5" strokeWidth={1.5} />
          </div>
        )}

        <div className={clsx("text-center", textClass)}>
          <p className="font-mono text-sm font-medium">{hex.toUpperCase()}</p>
          <p className="mt-0.5 text-xs capitalize opacity-80">{name}</p>
        </div>
      </div>

      {showPicker && (
        <div className="absolute left-1/2 top-full z-30 mt-2 w-56 -translate-x-1/2 rounded-xl border border-border bg-surface p-3 shadow-lg">
          <ColorPicker hex={hex} onChange={onColorChange} />
          <button
            onClick={() => setShowPicker(false)}
            className="mt-2 w-full rounded-lg bg-surface-elevated py-1.5 text-xs font-medium text-text-secondary hover:text-text-primary"
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
}

export default Swatch;
