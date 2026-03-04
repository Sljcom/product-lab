import { useState } from "react";
import { Check, Copy, Pencil } from "lucide-react";
import clsx from "clsx";
import type { ExtractedColor } from "@/features/color-extraction/types";

interface ColorSwatchProps {
  color: ExtractedColor;
  onEdit?: (hex: string) => void;
  size?: "sm" | "md" | "lg";
}

export function ColorSwatch({ color, onEdit, size = "md" }: ColorSwatchProps) {
  const [copied, setCopied] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(color.hex);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(color.hex);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleEditSubmit = () => {
    const hex = editValue.trim();
    if (/^#[0-9A-Fa-f]{6}$/.test(hex)) {
      onEdit?.(hex);
    }
    setEditing(false);
  };

  const swatchSizes = {
    sm: "h-12 w-12 rounded-xl",
    md: "h-20 w-full rounded-2xl",
    lg: "h-28 w-full rounded-2xl",
  };

  return (
    <div className={clsx("flex flex-col gap-1.5", size !== "sm" && "w-full")}>
      {/* Role label */}
      <p className="text-xs font-medium uppercase tracking-widest text-ash">
        {color.label}
      </p>

      {/* Swatch */}
      <div
        className={clsx(
          "relative group cursor-pointer transition-transform hover:scale-[1.02]",
          swatchSizes[size]
        )}
        style={{ backgroundColor: color.hex }}
        onClick={handleCopy}
        title="Click to copy hex code"
      >
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          {copied ? (
            <Check
              size={18}
              className="text-white drop-shadow"
              strokeWidth={2.5}
            />
          ) : (
            <Copy
              size={18}
              className="text-white drop-shadow"
              strokeWidth={1.5}
            />
          )}
        </div>
      </div>

      {/* Hex code */}
      <div className="flex items-center justify-between">
        {editing ? (
          <input
            type="text"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={handleEditSubmit}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleEditSubmit();
              if (e.key === "Escape") setEditing(false);
            }}
            className="w-full rounded-lg border border-plum-200 bg-plum-50 px-2 py-1 font-mono text-sm text-obsidian focus:outline-none focus:ring-2 focus:ring-plum-300"
            autoFocus
            maxLength={7}
          />
        ) : (
          <>
            <code className="font-mono text-sm font-bold text-obsidian">
              {color.hex}
            </code>
            {onEdit && (
              <button
                onClick={() => {
                  setEditValue(color.hex);
                  setEditing(true);
                }}
                className="rounded p-1 text-ash hover:text-obsidian transition-colors"
                title="Edit color"
              >
                <Pencil size={12} />
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
