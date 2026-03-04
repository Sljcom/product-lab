"use client";

import { useState, useRef, useEffect } from "react";
import { Check, ChevronDown } from "lucide-react";
import clsx from "clsx";

const PRESET_COLORS = [
  { name: "Forge Teal", hex: "#62B6CB" },
  { name: "Forest Green", hex: "#2D6A4F" },
  { name: "Craft Gold", hex: "#CAA53D" },
  { name: "Terracotta", hex: "#C2714F" },
  { name: "Plum", hex: "#7B2D8E" },
  { name: "Coral", hex: "#E07A5F" },
  { name: "Ocean Blue", hex: "#1B4965" },
  { name: "Sage", hex: "#87A878" },
  { name: "Slate Blue", hex: "#5B7FA5" },
  { name: "Rose", hex: "#C4687A" },
  { name: "Warm Brown", hex: "#8B5E3C" },
  { name: "Charcoal", hex: "#3D3D4F" },
];

interface ColorPickerProps {
  value: string | null;
  onChange: (color: string | null) => void;
  disabled?: boolean;
}

function isValidHex(color: string): boolean {
  return /^#[0-9A-Fa-f]{6}$/.test(color);
}

export default function ColorPicker({ value, onChange, disabled }: ColorPickerProps) {
  const [open, setOpen] = useState(false);
  const [customHex, setCustomHex] = useState(value ?? "");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCustomHex(value ?? "");
  }, [value]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const activeColor = value && isValidHex(value) ? value : null;

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        disabled={disabled}
        onClick={() => setOpen(!open)}
        className={clsx(
          "flex items-center gap-3 w-full px-3.5 py-2.5 rounded-button border border-cloud",
          "bg-white text-left transition-colors",
          "hover:border-slate focus:border-forge-blue focus:ring-2 focus:ring-forge-teal/20",
          "outline-none",
          disabled && "opacity-50 cursor-not-allowed"
        )}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Choose accent color"
      >
        <div
          className="w-6 h-6 rounded-full border border-cloud shrink-0"
          style={{ backgroundColor: activeColor ?? "#E5E7EB" }}
        />
        <span className="text-sm text-charcoal flex-1 truncate">
          {activeColor
            ? PRESET_COLORS.find((c) => c.hex.toLowerCase() === activeColor.toLowerCase())?.name ?? activeColor
            : "Default (Forge Teal)"}
        </span>
        <ChevronDown className={clsx("h-4 w-4 text-slate transition-transform", open && "rotate-180")} />
      </button>

      {open && !disabled && (
        <div
          className="absolute top-full left-0 right-0 mt-1 bg-white border border-cloud rounded-card shadow-card-hover z-50 p-3"
          role="listbox"
          aria-label="Accent color options"
        >
          {/* Reset option */}
          <button
            type="button"
            onClick={() => {
              onChange(null);
              setOpen(false);
            }}
            className={clsx(
              "flex items-center gap-2 w-full px-2 py-1.5 rounded-button text-sm text-charcoal",
              "hover:bg-mist transition-colors",
              !activeColor && "bg-mist"
            )}
            role="option"
            aria-selected={!activeColor}
          >
            <div className="w-5 h-5 rounded-full border-2 border-dashed border-cloud" />
            <span>Default (Forge Teal)</span>
            {!activeColor && <Check className="h-3.5 w-3.5 text-success ml-auto" />}
          </button>

          {/* Preset grid */}
          <div className="grid grid-cols-6 gap-1.5 mt-2">
            {PRESET_COLORS.map((color) => {
              const isSelected = activeColor?.toLowerCase() === color.hex.toLowerCase();
              return (
                <button
                  key={color.hex}
                  type="button"
                  onClick={() => {
                    onChange(color.hex);
                    setOpen(false);
                  }}
                  className={clsx(
                    "w-full aspect-square rounded-full border-2 transition-all",
                    "hover:scale-110 focus:scale-110 outline-none",
                    isSelected ? "border-ink ring-2 ring-forge-teal/30" : "border-transparent hover:border-cloud"
                  )}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                  role="option"
                  aria-selected={isSelected}
                  aria-label={color.name}
                >
                  {isSelected && (
                    <Check className="h-3.5 w-3.5 text-white mx-auto drop-shadow-sm" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Custom hex input */}
          <div className="mt-3 pt-2 border-t border-cloud">
            <label className="text-xs text-slate mb-1 block">Custom hex color</label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={customHex}
                  onChange={(e) => {
                    let val = e.target.value;
                    if (val && !val.startsWith("#")) val = "#" + val;
                    setCustomHex(val);
                  }}
                  placeholder="#1B4965"
                  maxLength={7}
                  className={clsx(
                    "w-full px-3 py-1.5 text-sm rounded-button border border-cloud",
                    "bg-white font-mono placeholder:text-slate/50",
                    "focus:border-forge-blue focus:ring-2 focus:ring-forge-teal/20 outline-none"
                  )}
                />
              </div>
              <button
                type="button"
                disabled={!isValidHex(customHex)}
                onClick={() => {
                  if (isValidHex(customHex)) {
                    onChange(customHex);
                    setOpen(false);
                  }
                }}
                className={clsx(
                  "px-3 py-1.5 text-xs font-medium rounded-button transition-colors",
                  isValidHex(customHex)
                    ? "bg-forge-blue text-white hover:bg-forge-blue-dark"
                    : "bg-mist text-slate cursor-not-allowed"
                )}
              >
                Apply
              </button>
            </div>
            {customHex && !isValidHex(customHex) && customHex.length > 1 && (
              <p className="text-xs text-error mt-1">Enter a valid hex color (e.g. #1B4965)</p>
            )}
          </div>

          {/* Live preview */}
          {activeColor && (
            <div className="mt-3 pt-2 border-t border-cloud">
              <p className="text-xs text-slate mb-1.5">Preview on passport page</p>
              <div className="bg-snow rounded-button p-3 border border-cloud">
                <div className="h-0.5 rounded-full mb-2" style={{ backgroundColor: activeColor }} />
                <div className="flex items-center gap-1.5 mb-1">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: activeColor }} />
                  <span className="text-xs font-serif text-ink">Material Composition</span>
                </div>
                <div className="flex h-2 rounded-pill overflow-hidden">
                  <div className="w-3/5" style={{ backgroundColor: activeColor }} />
                  <div className="w-2/5" style={{ backgroundColor: activeColor, opacity: 0.4 }} />
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
