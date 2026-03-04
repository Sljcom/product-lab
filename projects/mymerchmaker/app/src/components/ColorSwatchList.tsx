"use client";

import clsx from "clsx";
import { resolveColor, isLightColor } from "@/lib/colors";

interface ColorSwatchListProps {
  colors: string[];
  /** Max colors to show before "+N more" overflow. Default: all */
  maxVisible?: number;
  /** Swatch size. Default: "sm" */
  size?: "sm" | "md";
}

/**
 * Display-only color swatch list. Shows resolved colors as circles
 * and unresolved colors as text pills. Used on product detail and
 * quick view pages (not for selection — see VariantSelector for that).
 */
export function ColorSwatchList({
  colors,
  maxVisible,
  size = "sm",
}: ColorSwatchListProps) {
  if (colors.length === 0) return null;

  const visibleColors = maxVisible ? colors.slice(0, maxVisible) : colors;
  const overflowCount = maxVisible ? Math.max(0, colors.length - maxVisible) : 0;

  const swatchSize = size === "md" ? "h-7 w-7" : "h-5 w-5";

  return (
    <div className="flex flex-wrap items-center gap-2">
      {visibleColors.map((color) => {
        const hex = resolveColor(color);

        if (hex) {
          const light = isLightColor(hex);
          return (
            <div
              key={color}
              className={clsx(
                "relative shrink-0 rounded-full",
                swatchSize,
              )}
              style={{ backgroundColor: hex }}
              title={color}
              aria-label={color}
            >
              {light && (
                <span
                  className="pointer-events-none absolute inset-0 rounded-full border border-gray-300 dark:border-gray-600"
                  aria-hidden="true"
                />
              )}
            </div>
          );
        }

        // Fallback: text pill for unrecognized color names
        return (
          <span
            key={color}
            className="rounded-full border border-gray-200 bg-gray-50 px-2.5 py-0.5 text-xs font-medium text-gray-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400"
            title={color}
          >
            {color}
          </span>
        );
      })}

      {overflowCount > 0 && (
        <span className="text-xs font-medium text-gray-400 dark:text-gray-500">
          +{overflowCount} more
        </span>
      )}
    </div>
  );
}
