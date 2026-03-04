"use client";

import { useMemo } from "react";
import clsx from "clsx";
import { Check } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { resolveColor, isLightColor, isDarkColor } from "@/lib/colors";
import { SizeGuide } from "./SizeGuide";
import type { PrintifyVariant } from "@/types/product";

interface VariantSelectorProps {
  variants: PrintifyVariant[];
  selectedVariantId: number | null;
  onVariantChange: (variantId: number) => void;
  productTitle?: string;
}

interface GroupedOptions {
  sizes: string[];
  colors: string[];
  sizeVariantMap: Map<string, Map<string, PrintifyVariant>>;
}

function groupVariantOptions(variants: PrintifyVariant[]): GroupedOptions {
  const sizeSet = new Set<string>();
  const colorSet = new Set<string>();
  // Map: size -> (color -> variant)
  const sizeVariantMap = new Map<string, Map<string, PrintifyVariant>>();

  for (const v of variants) {
    const size = v.options["size"] ?? "";
    const color = v.options["color"] ?? "";

    if (size) sizeSet.add(size);
    if (color) colorSet.add(color);

    const sizeKey = size || "__no_size__";
    const colorKey = color || "__no_color__";

    if (!sizeVariantMap.has(sizeKey)) {
      sizeVariantMap.set(sizeKey, new Map());
    }
    sizeVariantMap.get(sizeKey)!.set(colorKey, v);
  }

  return {
    sizes: Array.from(sizeSet),
    colors: Array.from(colorSet),
    sizeVariantMap,
  };
}

/** Find the variant matching a size+color combo, or the closest match */
function findVariant(
  sizeVariantMap: Map<string, Map<string, PrintifyVariant>>,
  size: string | null,
  color: string | null,
): PrintifyVariant | null {
  const sizeKey = size || "__no_size__";
  const colorKey = color || "__no_color__";
  return sizeVariantMap.get(sizeKey)?.get(colorKey) ?? null;
}

export function VariantSelector({
  variants,
  selectedVariantId,
  onVariantChange,
  productTitle = "",
}: VariantSelectorProps) {
  const enabledVariants = useMemo(
    () => variants.filter((v) => v.is_enabled),
    [variants],
  );

  const { sizes, colors, sizeVariantMap } = useMemo(
    () => groupVariantOptions(enabledVariants),
    [enabledVariants],
  );

  const selectedVariant =
    enabledVariants.find((v) => v.id === selectedVariantId) ??
    enabledVariants[0];

  const selectedSize = selectedVariant?.options["size"] ?? null;
  const selectedColor = selectedVariant?.options["color"] ?? null;

  const handleSizeChange = (size: string) => {
    const variant = findVariant(sizeVariantMap, size, selectedColor);
    if (variant) {
      onVariantChange(variant.id);
    } else {
      // If no exact match, pick first variant with this size
      const sizeMap = sizeVariantMap.get(size);
      if (sizeMap) {
        const first = sizeMap.values().next().value;
        if (first) onVariantChange(first.id);
      }
    }
  };

  const handleColorChange = (color: string) => {
    const variant = findVariant(sizeVariantMap, selectedSize, color);
    if (variant) {
      onVariantChange(variant.id);
    } else {
      // If no exact match, pick first variant with this color
      for (const [, colorMap] of sizeVariantMap) {
        const v = colorMap.get(color);
        if (v) {
          onVariantChange(v.id);
          break;
        }
      }
    }
  };

  // Check which colors are available for the selected size
  const availableColorsForSize = useMemo(() => {
    if (!selectedSize) return new Set(colors);
    const sizeKey = selectedSize || "__no_size__";
    const colorMap = sizeVariantMap.get(sizeKey);
    if (!colorMap) return new Set<string>();
    return new Set(colorMap.keys());
  }, [selectedSize, colors, sizeVariantMap]);

  const hasColors = colors.length > 0;
  const hasSizes = sizes.length > 0;

  // If only 1 variant total, don't show the selector
  if (enabledVariants.length <= 1) return null;

  // If there are no distinct color/size options, fall back to title-based list
  if (!hasColors && !hasSizes) {
    return (
      <div>
        <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400 dark:text-gray-500">
          Options
        </h4>
        <div className="flex flex-wrap gap-2">
          {enabledVariants.map((v) => (
            <button
              key={v.id}
              onClick={() => onVariantChange(v.id)}
              className={clsx(
                "rounded-lg border px-3 py-1.5 text-sm font-medium transition-all",
                v.id === selectedVariantId
                  ? "border-brand-400 bg-brand-50 text-brand-700 shadow-sm ring-1 ring-brand-200 dark:border-brand-600 dark:bg-brand-950 dark:text-brand-300 dark:ring-brand-800"
                  : "border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-gray-600 dark:hover:bg-gray-700",
              )}
            >
              {v.title}
              <span className="ml-1.5 text-xs text-gray-400 dark:text-gray-500">
                {formatPrice(v.price)}
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Color swatches */}
      {hasColors && (
        <div>
          <div className="mb-2.5 flex items-baseline justify-between">
            <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-400 dark:text-gray-500">
              Color
            </h4>
            {selectedColor && (
              <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
                {selectedColor}
              </span>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {colors.map((color) => {
              const isSelected = color === selectedColor;
              const hex = resolveColor(color);
              const isAvailable = availableColorsForSize.has(color);
              const isLight = hex ? isLightColor(hex) : false;
              const isDark = hex ? isDarkColor(hex) : true;

              if (hex) {
                // Render as a color circle swatch
                return (
                  <button
                    key={color}
                    onClick={() => handleColorChange(color)}
                    disabled={!isAvailable}
                    className={clsx(
                      "group relative flex h-8 w-8 items-center justify-center rounded-full transition-all",
                      isSelected && "ring-2 ring-brand-500 ring-offset-2",
                      !isAvailable && "cursor-not-allowed opacity-30",
                      isAvailable &&
                        !isSelected &&
                        "hover:ring-2 hover:ring-gray-300 hover:ring-offset-1",
                    )}
                    style={{ backgroundColor: hex }}
                    title={color}
                    aria-label={`${color}${!isAvailable ? " (unavailable)" : ""}`}
                  >
                    {/* Border for light colors */}
                    {isLight && (
                      <span
                        className="pointer-events-none absolute inset-0 rounded-full border border-gray-300 dark:border-gray-600"
                        aria-hidden="true"
                      />
                    )}
                    {/* Selected check */}
                    {isSelected && (
                      <Check
                        className={clsx(
                          "h-3.5 w-3.5",
                          isDark ? "text-white" : "text-gray-800",
                        )}
                        strokeWidth={3}
                      />
                    )}
                    {/* Strikethrough for unavailable */}
                    {!isAvailable && (
                      <span
                        className="pointer-events-none absolute inset-0 flex items-center justify-center"
                        aria-hidden="true"
                      >
                        <span className="block h-px w-6 rotate-45 bg-gray-400" />
                      </span>
                    )}
                  </button>
                );
              }

              // Fallback: render as a text pill (for unrecognized color names)
              return (
                <button
                  key={color}
                  onClick={() => handleColorChange(color)}
                  disabled={!isAvailable}
                  className={clsx(
                    "rounded-full border px-3 py-1 text-xs font-medium transition-all",
                    isSelected
                      ? "border-brand-400 bg-brand-50 text-brand-700 shadow-sm dark:border-brand-600 dark:bg-brand-950 dark:text-brand-300"
                      : "border-gray-200 bg-white text-gray-600 hover:border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:border-gray-600",
                    !isAvailable && "cursor-not-allowed opacity-30",
                  )}
                  title={color}
                >
                  {color}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Size chips */}
      {hasSizes && (
        <div>
          <div className="mb-2.5 flex items-baseline justify-between">
            <div className="flex items-center gap-3">
              <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-400 dark:text-gray-500">
                Size
              </h4>
              <SizeGuide productTitle={productTitle} selectedSize={selectedSize} />
            </div>
            {selectedVariant && (
              <span className="text-xs font-medium text-brand-600 dark:text-brand-400">
                {formatPrice(selectedVariant.price)}
              </span>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {sizes.map((size) => {
              const isSelected = size === selectedSize;

              return (
                <button
                  key={size}
                  onClick={() => handleSizeChange(size)}
                  className={clsx(
                    "min-w-[40px] rounded-lg border px-3 py-1.5 text-center text-sm font-medium transition-all",
                    isSelected
                      ? "border-brand-400 bg-brand-50 text-brand-700 shadow-sm ring-1 ring-brand-200 dark:border-brand-600 dark:bg-brand-950 dark:text-brand-300 dark:ring-brand-800"
                      : "border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-gray-600 dark:hover:bg-gray-700",
                  )}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
