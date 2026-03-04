import { useState, useCallback } from "react";
import clsx from "clsx";
import { MAX_STEPS, MAX_TRACKS } from "@/lib/constants";
import { createEmptyPattern } from "@/lib/utils";
import type { TrackColor } from "@/types/beat";

const COLORS: TrackColor[] = ["violet", "pink", "cyan", "lime"];
const COLOR_BG: Record<TrackColor, string> = {
  violet: "bg-violet",
  pink: "bg-pink",
  cyan: "bg-cyan",
  lime: "bg-lime",
};
const COLOR_GLOW: Record<TrackColor, string> = {
  violet: "shadow-[0_0_8px_rgba(139,92,246,0.35)]",
  pink: "shadow-[0_0_8px_rgba(236,72,153,0.35)]",
  cyan: "shadow-[0_0_8px_rgba(6,182,212,0.35)]",
  lime: "shadow-[0_0_8px_rgba(132,204,22,0.35)]",
};
const COLOR_HOVER: Record<TrackColor, string> = {
  violet: "hover:bg-violet/25",
  pink: "hover:bg-pink/25",
  cyan: "hover:bg-cyan/25",
  lime: "hover:bg-lime/25",
};

function HeroSequencer() {
  const [pattern, setPattern] = useState(() => {
    // Pre-fill a catchy pattern
    const p = createEmptyPattern(MAX_TRACKS, MAX_STEPS);
    // Kick pattern (4 on the floor)
    [0, 4, 8, 12].forEach((s) => { if (p[0]) p[0][s] = true; });
    // Snare (2 and 4)
    [4, 12].forEach((s) => { if (p[1]) p[1][s] = true; });
    // Hi-hat (every other)
    [0, 2, 4, 6, 8, 10, 12, 14].forEach((s) => { if (p[2]) p[2][s] = true; });
    // Melody
    [0, 3, 7, 11].forEach((s) => { if (p[3]) p[3][s] = true; });
    return p;
  });

  const toggleCell = useCallback((track: number, step: number) => {
    setPattern((prev) =>
      prev.map((row, i) =>
        i === track ? row.map((cell, j) => (j === step ? !cell : cell)) : row,
      ),
    );
  }, []);

  return (
    <div className="inline-block p-4 sm:p-5 bg-bg-surface rounded-[var(--radius-xl)] border border-border shadow-card">
      <div className="flex flex-col gap-[3px]">
        {Array.from({ length: MAX_TRACKS }, (_, track) => (
          <div key={track} className="flex gap-[3px]">
            {Array.from({ length: MAX_STEPS }, (_, step) => {
              const color = COLORS[track] ?? "violet";
              const active = pattern[track]?.[step] ?? false;
              return (
                <button
                  key={step}
                  onClick={() => toggleCell(track, step)}
                  className={clsx(
                    "w-5 h-5 sm:w-7 sm:h-7 lg:w-8 lg:h-8 rounded-[3px] sm:rounded-[var(--radius-sm)] transition-all duration-100 cursor-pointer",
                    active
                      ? `${COLOR_BG[color]} ${COLOR_GLOW[color]}`
                      : `bg-bg-elevated border border-border/50 ${COLOR_HOVER[color]}`,
                  )}
                />
              );
            })}
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-text-muted text-center">
        Tap the cells above to preview the beat grid
      </p>
    </div>
  );
}

export default HeroSequencer;
