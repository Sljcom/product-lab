import { cn } from "@/lib/utils";
import { DEFAULT_PALETTE } from "@/lib/constants";

interface ColorPaletteProps {
  currentColor: string;
  onColorSelect: (color: string) => void;
  palette?: readonly string[];
  orientation?: "horizontal" | "grid";
}

export function ColorPalette({
  currentColor,
  onColorSelect,
  palette = DEFAULT_PALETTE,
  orientation = "grid",
}: ColorPaletteProps) {
  return (
    <div
      className={cn(
        "flex gap-1.5 p-2 bg-charcoal rounded-xl border border-dim",
        orientation === "grid" ? "flex-wrap max-w-[160px]" : "flex-row overflow-x-auto"
      )}
      role="radiogroup"
      aria-label="Color palette"
    >
      {palette.map((color, i) => (
        <button
          key={color}
          role="radio"
          aria-checked={currentColor === color}
          aria-label={`Color ${i + 1}`}
          title={color}
          onClick={() => onColorSelect(color)}
          className={cn(
            "w-7 h-7 rounded transition-all duration-100 shrink-0",
            "hover:scale-110 active:scale-95",
            currentColor === color
              ? "ring-2 ring-white ring-offset-1 ring-offset-charcoal scale-110"
              : "ring-1 ring-white/10"
          )}
          style={{ backgroundColor: color }}
        />
      ))}
      {/* Eraser/transparent swatch */}
      <button
        role="radio"
        aria-checked={currentColor === ""}
        aria-label="Eraser color (transparent)"
        title="Transparent (Eraser)"
        onClick={() => onColorSelect("")}
        className={cn(
          "w-7 h-7 rounded shrink-0 relative overflow-hidden hover:scale-110 active:scale-95 transition-all",
          currentColor === "" ? "ring-2 ring-white ring-offset-1 ring-offset-charcoal scale-110" : "ring-1 ring-white/10"
        )}
        style={{ background: "linear-gradient(45deg, #fff 25%, #ccc 25%, #ccc 50%, #fff 50%, #fff 75%, #ccc 75%)", backgroundSize: "8px 8px" }}
      />
    </div>
  );
}
