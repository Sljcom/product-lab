"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle,
  AlertTriangle,
  XCircle,
  Info,
  ChevronDown,
} from "lucide-react";
import clsx from "clsx";
import { useState } from "react";

/** Standard print areas for POD products (in pixels at 150 DPI — minimum acceptable) */
const PRINT_AREAS: Record<string, { label: string; widthPx: number; heightPx: number }> = {
  "t-shirt": { label: "T-Shirts", widthPx: 4500, heightPx: 5400 },
  hoodie: { label: "Hoodies", widthPx: 4500, heightPx: 5400 },
  mug: { label: "Mugs", widthPx: 4500, heightPx: 1890 },
  "phone-case": { label: "Phone Cases", widthPx: 1290, heightPx: 2550 },
  "tote-bag": { label: "Tote Bags", widthPx: 4500, heightPx: 4800 },
  sticker: { label: "Stickers", widthPx: 1800, heightPx: 1800 },
};

type QualityLevel = "excellent" | "good" | "fair" | "poor";

interface QualityResult {
  level: QualityLevel;
  percentage: number;
  label: string;
  description: string;
}

function getQualityForProduct(
  imageWidth: number,
  imageHeight: number,
  printWidthPx: number,
  printHeightPx: number
): QualityResult {
  // Calculate what percentage of the recommended print area the image covers
  // Use the smaller ratio (most constraining dimension)
  const widthRatio = imageWidth / printWidthPx;
  const heightRatio = imageHeight / printHeightPx;
  const ratio = Math.min(widthRatio, heightRatio);
  const percentage = Math.min(Math.round(ratio * 100), 100);

  if (ratio >= 0.9) {
    return {
      level: "excellent",
      percentage,
      label: "Excellent",
      description: "Your image exceeds the recommended resolution. Prints will be crisp and sharp.",
    };
  }
  if (ratio >= 0.6) {
    return {
      level: "good",
      percentage,
      label: "Good",
      description: "Your image meets the minimum quality threshold. Prints should look good.",
    };
  }
  if (ratio >= 0.35) {
    return {
      level: "fair",
      percentage,
      label: "Fair",
      description: "Your image is below ideal resolution. Prints may appear slightly soft or pixelated on larger products.",
    };
  }
  return {
    level: "poor",
    percentage,
    label: "Low Resolution",
    description: "Your image is significantly below the recommended resolution. Prints will likely appear blurry or pixelated.",
  };
}

function inferProductCategory(productTitle: string): string | null {
  const lower = productTitle.toLowerCase();
  if (lower.includes("t-shirt") || lower.includes("tshirt") || lower.includes("tee")) return "t-shirt";
  if (lower.includes("hoodie") || lower.includes("sweatshirt")) return "hoodie";
  if (lower.includes("mug") || lower.includes("cup")) return "mug";
  if (lower.includes("phone") || lower.includes("case")) return "phone-case";
  if (lower.includes("tote") || lower.includes("bag")) return "tote-bag";
  if (lower.includes("sticker")) return "sticker";
  return null;
}

const QUALITY_CONFIG: Record<QualityLevel, {
  Icon: typeof CheckCircle;
  bgClass: string;
  borderClass: string;
  iconClass: string;
  textClass: string;
  labelClass: string;
  barClass: string;
}> = {
  excellent: {
    Icon: CheckCircle,
    bgClass: "bg-green-50 dark:bg-green-950/40",
    borderClass: "border-green-200 dark:border-green-800",
    iconClass: "text-green-500",
    textClass: "text-green-700 dark:text-green-300",
    labelClass: "text-green-800 dark:text-green-200",
    barClass: "bg-green-500",
  },
  good: {
    Icon: CheckCircle,
    bgClass: "bg-emerald-50 dark:bg-emerald-950/40",
    borderClass: "border-emerald-200 dark:border-emerald-800",
    iconClass: "text-emerald-500",
    textClass: "text-emerald-700 dark:text-emerald-300",
    labelClass: "text-emerald-800 dark:text-emerald-200",
    barClass: "bg-emerald-500",
  },
  fair: {
    Icon: AlertTriangle,
    bgClass: "bg-amber-50 dark:bg-amber-950/40",
    borderClass: "border-amber-200 dark:border-amber-800",
    iconClass: "text-amber-500",
    textClass: "text-amber-700 dark:text-amber-300",
    labelClass: "text-amber-800 dark:text-amber-200",
    barClass: "bg-amber-500",
  },
  poor: {
    Icon: XCircle,
    bgClass: "bg-red-50 dark:bg-red-950/40",
    borderClass: "border-red-200 dark:border-red-800",
    iconClass: "text-red-500",
    textClass: "text-red-700 dark:text-red-300",
    labelClass: "text-red-800 dark:text-red-200",
    barClass: "bg-red-500",
  },
};

interface ImageQualityIndicatorProps {
  imageWidth: number;
  imageHeight: number;
  productTitle?: string;
}

export function ImageQualityIndicator({
  imageWidth,
  imageHeight,
  productTitle,
}: ImageQualityIndicatorProps) {
  const [expanded, setExpanded] = useState(false);

  const analysis = useMemo(() => {
    if (imageWidth <= 0 || imageHeight <= 0) return null;

    // If we know the product, check quality for that specific product
    const category = productTitle ? inferProductCategory(productTitle) : null;

    // Calculate quality for all product types
    const allResults: Array<{ category: string; label: string; quality: QualityResult }> = [];
    for (const [cat, area] of Object.entries(PRINT_AREAS)) {
      allResults.push({
        category: cat,
        label: area.label,
        quality: getQualityForProduct(imageWidth, imageHeight, area.widthPx, area.heightPx),
      });
    }

    // Sort: best quality first
    allResults.sort((a, b) => b.quality.percentage - a.quality.percentage);

    // Primary result: the current product's category, or worst-case across all
    let primary: QualityResult;
    const categoryArea = category ? PRINT_AREAS[category] : undefined;
    if (categoryArea) {
      primary = getQualityForProduct(imageWidth, imageHeight, categoryArea.widthPx, categoryArea.heightPx);
    } else {
      // Show the quality for the "average" product — use t-shirt as representative
      primary = getQualityForProduct(imageWidth, imageHeight, 4500, 5400);
    }

    return { primary, allResults, currentCategory: category };
  }, [imageWidth, imageHeight, productTitle]);

  if (!analysis) return null;

  const { primary, allResults, currentCategory } = analysis;
  const config = QUALITY_CONFIG[primary.level];
  const { Icon } = config;

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="overflow-hidden"
    >
      <div className={clsx("rounded-lg border", config.bgClass, config.borderClass)}>
        {/* Main quality indicator */}
        <div className="px-3 py-2.5">
          <div className="flex items-start gap-2.5">
            <Icon className={clsx("mt-0.5 h-4 w-4 shrink-0", config.iconClass)} />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between">
                <p className={clsx("text-sm font-semibold", config.labelClass)}>
                  Print Quality: {primary.label}
                </p>
                <span className={clsx("text-xs font-mono tabular-nums", config.textClass)}>
                  {primary.percentage}%
                </span>
              </div>

              {/* Quality bar */}
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                <motion.div
                  className={clsx("h-full rounded-full", config.barClass)}
                  initial={{ width: 0 }}
                  animate={{ width: `${primary.percentage}%` }}
                  transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                />
              </div>

              <p className={clsx("mt-1.5 text-[11px] leading-relaxed", config.textClass)}>
                {primary.description}
              </p>

              {/* Recommendation for poor/fair quality */}
              {(primary.level === "poor" || primary.level === "fair") && (
                <p className={clsx("mt-1 text-[11px]", config.textClass)}>
                  <strong>Tip:</strong> For best results, use images at least{" "}
                  {currentCategory && PRINT_AREAS[currentCategory]
                    ? `${PRINT_AREAS[currentCategory].widthPx} x ${PRINT_AREAS[currentCategory].heightPx}px`
                    : "3000 x 3000px"}
                  . AI-generated designs are typically high resolution.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Expandable per-product breakdown */}
        <div className="border-t border-inherit">
          <button
            onClick={() => setExpanded(!expanded)}
            className={clsx(
              "flex w-full items-center justify-between px-3 py-1.5 text-[11px] font-medium transition-colors",
              config.textClass,
              "hover:bg-black/5 dark:hover:bg-white/5"
            )}
          >
            <span className="flex items-center gap-1">
              <Info className="h-3 w-3" />
              Quality by product type
            </span>
            <ChevronDown
              className={clsx(
                "h-3 w-3 transition-transform",
                expanded && "rotate-180"
              )}
            />
          </button>

          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="space-y-1 px-3 pb-2.5">
                {allResults.map((result) => {
                  const resultConfig = QUALITY_CONFIG[result.quality.level];
                  const isCurrent = result.category === currentCategory;

                  return (
                    <div
                      key={result.category}
                      className={clsx(
                        "flex items-center gap-2 rounded-md px-2 py-1",
                        isCurrent && "bg-black/5 dark:bg-white/5"
                      )}
                    >
                      <resultConfig.Icon
                        className={clsx("h-3 w-3 shrink-0", resultConfig.iconClass)}
                      />
                      <span className="flex-1 text-[11px] text-gray-700 dark:text-gray-300">
                        {result.label}
                        {isCurrent && (
                          <span className="ml-1 text-[10px] text-gray-400">(current)</span>
                        )}
                      </span>
                      <span className={clsx("text-[11px] font-medium", resultConfig.labelClass)}>
                        {result.quality.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
