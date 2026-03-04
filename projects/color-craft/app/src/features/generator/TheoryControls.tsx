import { ChevronDown } from "lucide-react";
import type { HarmonyType } from "@/types/palette";
import { MIN_COLORS, MAX_COLORS } from "@/lib/constants";

interface TheoryControlsProps {
  harmony: HarmonyType;
  colorCount: number;
  onHarmonyChange: (harmony: HarmonyType) => void;
  onColorCountChange: (count: number) => void;
}

const HARMONIES: { value: HarmonyType; label: string }[] = [
  { value: "complementary", label: "Complementary" },
  { value: "analogous", label: "Analogous" },
  { value: "triadic", label: "Triadic" },
  { value: "split-complementary", label: "Split Complementary" },
  { value: "tetradic", label: "Tetradic" },
  { value: "monochromatic", label: "Monochromatic" },
];

function TheoryControls({
  harmony,
  colorCount,
  onHarmonyChange,
  onColorCountChange,
}: TheoryControlsProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="relative">
        <select
          value={harmony}
          onChange={(e) => onHarmonyChange(e.target.value as HarmonyType)}
          className="appearance-none rounded-lg border border-border bg-surface py-1.5 pl-3 pr-8 text-sm text-text-primary transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
        >
          {HARMONIES.map((h) => (
            <option key={h.value} value={h.value}>
              {h.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
      </div>

      <div className="flex items-center gap-2">
        <label className="text-xs font-medium text-text-secondary">Colors</label>
        <div className="flex items-center gap-1">
          {Array.from({ length: MAX_COLORS - MIN_COLORS + 1 }, (_, i) => {
            const count = MIN_COLORS + i;
            return (
              <button
                key={count}
                onClick={() => onColorCountChange(count)}
                className={`h-7 w-7 rounded-md text-xs font-medium transition-colors ${
                  colorCount === count
                    ? "bg-accent text-white"
                    : "border border-border text-text-secondary hover:bg-surface-elevated"
                }`}
              >
                {count}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default TheoryControls;
