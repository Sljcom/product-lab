"use client";

import { clsx } from "clsx";

interface GeneratorTabsProps {
  activeType: "bingo" | "wordsearch";
  onChange: (type: "bingo" | "wordsearch") => void;
}

export function GeneratorTabs({ activeType, onChange }: GeneratorTabsProps) {
  return (
    <div className="flex rounded-xl bg-stone-100 p-1 gap-1 w-fit">
      {(["bingo", "wordsearch"] as const).map((type) => (
        <button
          key={type}
          onClick={() => onChange(type)}
          className={clsx(
            "px-5 py-2 rounded-lg text-sm font-semibold font-sans transition-all duration-150",
            activeType === type
              ? "bg-white text-brand-charcoal shadow-sm"
              : "text-stone-500 hover:text-stone-700"
          )}
          aria-pressed={activeType === type}
        >
          {type === "bingo" ? "Bingo Card" : "Word Search"}
        </button>
      ))}
    </div>
  );
}
