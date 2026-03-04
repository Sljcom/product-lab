import { Copy, Check } from "lucide-react";
import { useState } from "react";
import type { Color } from "@/types/palette";
import { hexToRgb, hexToHsl, hexToOklch, formatRgb, formatHsl, formatOklch } from "@/lib/colors";

interface ColorDetailsProps {
  colors: Color[];
}

interface CopyValueProps {
  label: string;
  value: string;
}

function CopyValue({ label, value }: CopyValueProps) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <button
      onClick={() => void copy()}
      className="group/copy flex items-center gap-1.5 rounded-md px-2 py-1 text-left transition-colors hover:bg-surface-elevated"
    >
      <span className="text-xs text-text-muted">{label}</span>
      <span className="font-mono text-xs text-text-primary">{value}</span>
      {copied ? (
        <Check className="ml-auto h-3 w-3 shrink-0 text-success" strokeWidth={1.5} />
      ) : (
        <Copy className="ml-auto h-3 w-3 shrink-0 text-text-muted opacity-0 transition-opacity group-hover/copy:opacity-100" strokeWidth={1.5} />
      )}
    </button>
  );
}

function ColorDetails({ colors }: ColorDetailsProps) {
  return (
    <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
      {colors.map((color, i) => {
        const rgb = hexToRgb(color.hex);
        const hsl = hexToHsl(color.hex);
        const oklch = hexToOklch(color.hex);

        return (
          <div
            key={i}
            className="flex items-start gap-3 rounded-xl border border-border bg-surface p-3"
          >
            <div
              className="mt-0.5 h-8 w-8 shrink-0 rounded-lg"
              style={{ backgroundColor: color.hex }}
            />
            <div className="flex-1 space-y-0.5">
              <p className="text-xs font-medium capitalize text-text-primary">
                {color.name}
              </p>
              <CopyValue label="HEX" value={color.hex.toUpperCase()} />
              <CopyValue label="RGB" value={formatRgb(rgb)} />
              <CopyValue label="HSL" value={formatHsl(hsl)} />
              <CopyValue label="OKLCH" value={formatOklch(oklch)} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default ColorDetails;
