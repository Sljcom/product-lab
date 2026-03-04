"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import { ALargeSmall, Trash2, Check, ChevronDown, Type } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useDesign } from "./useDesign";
import { TextSuggest } from "./TextSuggest";
import {
  DESIGN_FONTS,
  getFontsByCategory,
  loadGoogleFont,
  type FontCategory,
} from "./fonts";

const COLORS = [
  { hex: "#000000", name: "Black" },
  { hex: "#FFFFFF", name: "White" },
  { hex: "#EF4444", name: "Red" },
  { hex: "#F59E0B", name: "Amber" },
  { hex: "#22C55E", name: "Green" },
  { hex: "#3B82F6", name: "Blue" },
  { hex: "#8B5CF6", name: "Purple" },
  { hex: "#EC4899", name: "Pink" },
  { hex: "#F97316", name: "Orange" },
  { hex: "#06B6D4", name: "Cyan" },
];

const CATEGORY_LABELS: Record<FontCategory, string> = {
  System: "System Fonts",
  Display: "Display & Bold",
  Handwritten: "Handwritten & Script",
  Serif: "Serif & Elegant",
  Monospace: "Monospace & Code",
};

export function TextEditor() {
  const [text, setText] = useState("");
  const [fontFamily, setFontFamily] = useState("Inter");
  const [fontSize, setFontSize] = useState(24);
  const [color, setColor] = useState("#000000");
  const [hasApplied, setHasApplied] = useState(false);
  const [fontPickerOpen, setFontPickerOpen] = useState(false);

  const setTextOverlay = useDesign((s) => s.setTextOverlay);
  const currentOverlay = useDesign((s) => s.textOverlay);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(null);
  const fontPickerRef = useRef<HTMLDivElement>(null);

  // Auto-apply text changes to canvas with debounce
  useEffect(() => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    debounceRef.current = setTimeout(() => {
      if (text.trim()) {
        setTextOverlay({
          text: text.trim(),
          fontFamily,
          fontSize,
          color,
          position: currentOverlay?.position ?? {
            x: 50,
            y: 80,
            width: 80,
            height: 20,
            rotation: 0,
          },
        });
        setHasApplied(true);
      } else if (hasApplied) {
        setTextOverlay(null);
        setHasApplied(false);
      }
    }, 200);

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, [text, fontFamily, fontSize, color]); // eslint-disable-line react-hooks/exhaustive-deps

  // Close font picker on click outside
  useEffect(() => {
    if (!fontPickerOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        fontPickerRef.current &&
        !fontPickerRef.current.contains(e.target as Node)
      ) {
        setFontPickerOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [fontPickerOpen]);

  // Preload selected font on mount (in case it's a Google Font from a restored state)
  useEffect(() => {
    loadGoogleFont(fontFamily);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleFontSelect = useCallback((family: string) => {
    loadGoogleFont(family);
    setFontFamily(family);
    setFontPickerOpen(false);
  }, []);

  const handleRemove = () => {
    setTextOverlay(null);
    setText("");
    setHasApplied(false);
  };

  const trimmedText = text.trim();
  const fontsByCategory = getFontsByCategory();

  return (
    <div className="flex flex-col gap-4">
      {/* Live preview card */}
      <div className="relative overflow-hidden rounded-xl border border-gray-200 bg-gradient-to-br from-gray-50 to-gray-100/80 p-4 dark:border-gray-700 dark:from-gray-800 dark:to-gray-800/80">
        <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-gray-400 dark:text-gray-500">
          <ALargeSmall className="h-3.5 w-3.5" />
          Preview
        </div>
        <div className="flex min-h-[64px] items-center justify-center rounded-lg border border-dashed border-gray-200 bg-white/60 px-4 py-3 dark:border-gray-600 dark:bg-gray-700/60">
          {trimmedText ? (
            <span
              className="break-words text-center leading-snug transition-all duration-150"
              style={{
                fontFamily,
                fontSize: `${Math.min(fontSize, 40)}px`,
                color,
                textShadow:
                  color === "#FFFFFF" ? "0 0 1px rgba(0,0,0,0.15)" : undefined,
              }}
            >
              {trimmedText}
            </span>
          ) : (
            <span className="text-sm italic text-gray-300 dark:text-gray-500">
              Type something to preview...
            </span>
          )}
        </div>
        {hasApplied && trimmedText && (
          <div className="mt-2 flex items-center gap-1 text-xs text-green-600">
            <Check className="h-3 w-3" />
            Applied to canvas
          </div>
        )}
      </div>

      <Input
        label="Your Text"
        placeholder='e.g., "Best Dog Dad Ever"'
        value={text}
        onChange={(e) => setText(e.target.value)}
        maxLength={100}
      />

      {/* AI Text Suggestions */}
      <TextSuggest onSelect={(suggestion) => setText(suggestion)} />

      {/* Font Picker */}
      <div ref={fontPickerRef} className="relative">
        <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Font
        </label>
        <button
          onClick={() => {
            // Preload all visible fonts when opening picker for the first time
            if (!fontPickerOpen) {
              DESIGN_FONTS.forEach((f) => loadGoogleFont(f.family));
            }
            setFontPickerOpen(!fontPickerOpen);
          }}
          className={clsx(
            "flex w-full items-center justify-between rounded-lg border bg-white px-3 py-2.5 text-left text-sm transition-colors dark:bg-gray-800",
            fontPickerOpen
              ? "border-brand-500 ring-2 ring-brand-500/20"
              : "border-gray-300 hover:border-gray-400 dark:border-gray-600 dark:hover:border-gray-500"
          )}
          aria-expanded={fontPickerOpen}
          aria-haspopup="listbox"
        >
          <span
            className="truncate text-gray-900 dark:text-gray-100"
            style={{ fontFamily }}
          >
            {fontFamily}
          </span>
          <ChevronDown
            className={clsx(
              "ml-2 h-4 w-4 shrink-0 text-gray-400 transition-transform duration-200",
              fontPickerOpen && "rotate-180"
            )}
          />
        </button>

        <AnimatePresence>
          {fontPickerOpen && (
            <motion.div
              initial={{ opacity: 0, y: -4, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.98 }}
              transition={{ duration: 0.15 }}
              className="absolute left-0 right-0 top-full z-30 mt-1 max-h-72 overflow-y-auto rounded-lg border border-gray-200 bg-white shadow-lg dark:border-gray-700 dark:bg-gray-800"
              role="listbox"
              aria-label="Choose a font"
            >
              {fontsByCategory.map((group) => (
                <div key={group.category}>
                  <div className="sticky top-0 z-10 border-b border-gray-100 bg-gray-50/95 px-3 py-1.5 backdrop-blur-sm dark:border-gray-700 dark:bg-gray-800/95">
                    <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                      <Type className="h-3 w-3" />
                      {CATEGORY_LABELS[group.category]}
                    </span>
                  </div>
                  {group.fonts.map((font) => {
                    const isSelected = fontFamily === font.family;
                    return (
                      <button
                        key={font.family}
                        onClick={() => handleFontSelect(font.family)}
                        role="option"
                        aria-selected={isSelected}
                        className={clsx(
                          "flex w-full items-center gap-2 px-3 py-2 text-left transition-colors",
                          isSelected
                            ? "bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-300"
                            : "text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-700/50"
                        )}
                      >
                        <span
                          className="min-w-0 flex-1 truncate text-[15px]"
                          style={{ fontFamily: font.family }}
                        >
                          {font.family}
                        </span>
                        {isSelected && (
                          <Check className="h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
                        )}
                      </button>
                    );
                  })}
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div>
        <label className="mb-1.5 flex items-center justify-between text-sm font-medium text-gray-700 dark:text-gray-300">
          <span>Font Size</span>
          <span className="tabular-nums text-gray-400 dark:text-gray-500">{fontSize}px</span>
        </label>
        <div className="relative py-1">
          <input
            type="range"
            min={12}
            max={72}
            value={fontSize}
            onChange={(e) => setFontSize(Number(e.target.value))}
            className="range-slider w-full"
          />
          <div className="mt-1 flex justify-between px-0.5 text-[10px] text-gray-300 dark:text-gray-600">
            <span>12</span>
            <span>36</span>
            <span>72</span>
          </div>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">Color</label>
        <div className="flex flex-wrap gap-2">
          {COLORS.map((c) => (
            <button
              key={c.hex}
              onClick={() => setColor(c.hex)}
              className="group relative h-8 w-8 rounded-full border-2 transition-all hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              style={{
                backgroundColor: c.hex,
                borderColor:
                  color === c.hex
                    ? "#3B82F6"
                    : c.hex === "#FFFFFF"
                      ? "#D1D5DB"
                      : c.hex,
                boxShadow:
                  color === c.hex
                    ? "0 0 0 2px rgba(59, 130, 246, 0.2)"
                    : undefined,
              }}
              aria-label={`${c.name}${color === c.hex ? " (selected)" : ""}`}
              title={c.name}
            >
              {color === c.hex && (
                <Check
                  className="absolute inset-0 m-auto h-4 w-4"
                  style={{
                    color:
                      c.hex === "#FFFFFF" || c.hex === "#F59E0B"
                        ? "#000"
                        : "#FFF",
                  }}
                  strokeWidth={3}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {hasApplied && (
        <Button variant="outline" onClick={handleRemove} className="gap-1.5">
          <Trash2 className="h-3.5 w-3.5" />
          Remove Text
        </Button>
      )}
    </div>
  );
}
