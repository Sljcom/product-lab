"use client";

import { clsx } from "clsx";
import { BINGO_GRID_SIZES, WORDSEARCH_GRID_SIZES, WORDSEARCH_DIFFICULTIES } from "@/lib/constants";

interface GeneratorOptionsProps {
  type: "bingo" | "wordsearch";
  gridSize: number;
  difficulty: "easy" | "medium" | "hard";
  freeSpace: boolean;
  onGridSizeChange: (size: number) => void;
  onDifficultyChange: (d: "easy" | "medium" | "hard") => void;
  onFreeSpaceChange: (v: boolean) => void;
}

function OptionButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        "px-4 py-2 rounded-lg text-sm font-sans font-medium border transition-all",
        active
          ? "bg-brand-coral border-brand-coral text-white"
          : "bg-white border-stone-200 text-stone-600 hover:border-stone-300"
      )}
    >
      {children}
    </button>
  );
}

export function GeneratorOptions({
  type,
  gridSize,
  difficulty,
  freeSpace,
  onGridSizeChange,
  onDifficultyChange,
  onFreeSpaceChange,
}: GeneratorOptionsProps) {
  if (type === "bingo") {
    return (
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-stone-500 font-sans font-medium">Grid:</span>
          <div className="flex gap-1.5">
            {BINGO_GRID_SIZES.map((size) => (
              <OptionButton key={size} active={gridSize === size} onClick={() => onGridSizeChange(size)}>
                {size}x{size}
              </OptionButton>
            ))}
          </div>
        </div>
        <label className="flex items-center gap-2 cursor-pointer">
          <div
            onClick={() => onFreeSpaceChange(!freeSpace)}
            className={clsx(
              "w-10 h-6 rounded-full relative transition-colors cursor-pointer",
              freeSpace ? "bg-brand-coral" : "bg-stone-200"
            )}
            role="switch"
            aria-checked={freeSpace}
          >
            <span
              className={clsx(
                "absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform",
                freeSpace && "translate-x-4"
              )}
            />
          </div>
          <span className="text-sm text-stone-500 font-sans font-medium">Free Space</span>
        </label>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-4">
      <div className="flex items-center gap-2">
        <span className="text-sm text-stone-500 font-sans font-medium">Grid:</span>
        <div className="flex gap-1.5">
          {WORDSEARCH_GRID_SIZES.map((size) => (
            <OptionButton key={size} active={gridSize === size} onClick={() => onGridSizeChange(size)}>
              {size}x{size}
            </OptionButton>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-sm text-stone-500 font-sans font-medium">Difficulty:</span>
        <div className="flex gap-1.5">
          {WORDSEARCH_DIFFICULTIES.map((d) => (
            <OptionButton key={d} active={difficulty === d} onClick={() => onDifficultyChange(d)}>
              {d.charAt(0).toUpperCase() + d.slice(1)}
            </OptionButton>
          ))}
        </div>
      </div>
    </div>
  );
}
