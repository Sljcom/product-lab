import { Palette, Image, Sparkles } from "lucide-react";
import clsx from "clsx";
import type { GeneratorMode } from "@/types/palette";

interface ModeToggleProps {
  mode: GeneratorMode;
  onChange: (mode: GeneratorMode) => void;
}

const MODES = [
  { value: "theory" as const, label: "Theory", icon: Palette },
  { value: "photo" as const, label: "Photo", icon: Image },
  { value: "mood" as const, label: "Mood", icon: Sparkles },
] as const;

function ModeToggle({ mode, onChange }: ModeToggleProps) {
  return (
    <div className="inline-flex rounded-lg border border-border bg-surface-elevated p-0.5">
      {MODES.map((m) => (
        <button
          key={m.value}
          onClick={() => onChange(m.value)}
          className={clsx(
            "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-all",
            mode === m.value
              ? "bg-surface text-text-primary shadow-sm"
              : "text-text-secondary hover:text-text-primary"
          )}
        >
          <m.icon className="h-4 w-4" strokeWidth={1.5} />
          {m.label}
        </button>
      ))}
    </div>
  );
}

export default ModeToggle;
