"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Ruler, X, Info, ChevronDown } from "lucide-react";
import clsx from "clsx";
import { useFocusTrap } from "@/lib/useFocusTrap";

/**
 * Size guide data for POD product categories.
 * Measurements are in inches (standard for US-based Printify products).
 * Each category has a measurements table and optional fit notes.
 */

interface SizeMeasurement {
  size: string;
  chest: string;
  length: string;
  sleeve?: string;
}

interface SizeGuideData {
  category: string;
  /** Keywords to match against product title (lowercase) */
  keywords: string[];
  unit: "in" | "cm";
  measurements: SizeMeasurement[];
  columns: Array<{ key: keyof SizeMeasurement; label: string }>;
  fitNotes: string[];
}

const SIZE_GUIDES: SizeGuideData[] = [
  {
    category: "T-Shirts",
    keywords: ["t-shirt", "tee", "tshirt", "t shirt", "unisex"],
    unit: "in",
    measurements: [
      { size: "S", chest: "34-36", length: "28", sleeve: "8" },
      { size: "M", chest: "38-40", length: "29", sleeve: "8.5" },
      { size: "L", chest: "42-44", length: "30", sleeve: "9" },
      { size: "XL", chest: "46-48", length: "31", sleeve: "9.5" },
      { size: "2XL", chest: "50-52", length: "32", sleeve: "10" },
      { size: "3XL", chest: "54-56", length: "33", sleeve: "10.5" },
    ],
    columns: [
      { key: "size", label: "Size" },
      { key: "chest", label: "Chest" },
      { key: "length", label: "Length" },
      { key: "sleeve", label: "Sleeve" },
    ],
    fitNotes: [
      "Measurements are for the garment laid flat, in inches.",
      "For a relaxed fit, size up one from your measured chest size.",
      "Chest is measured across the front, 1 inch below the armhole.",
    ],
  },
  {
    category: "Hoodies",
    keywords: ["hoodie", "sweatshirt", "pullover", "zip-up"],
    unit: "in",
    measurements: [
      { size: "S", chest: "38-40", length: "26", sleeve: "21" },
      { size: "M", chest: "41-43", length: "27", sleeve: "22" },
      { size: "L", chest: "44-46", length: "28", sleeve: "23" },
      { size: "XL", chest: "47-49", length: "29", sleeve: "24" },
      { size: "2XL", chest: "50-53", length: "30", sleeve: "24.5" },
      { size: "3XL", chest: "54-57", length: "31", sleeve: "25" },
    ],
    columns: [
      { key: "size", label: "Size" },
      { key: "chest", label: "Chest" },
      { key: "length", label: "Length" },
      { key: "sleeve", label: "Sleeve" },
    ],
    fitNotes: [
      "Hoodies have a relaxed fit. If between sizes, size down for a snugger fit.",
      "Length is measured from the highest point of the shoulder to the bottom hem.",
      "Sleeve is measured from center back to wrist.",
    ],
  },
];

/** Fallback guide for products without a specific category match */
const GENERIC_GUIDE: SizeGuideData = {
  category: "Apparel",
  keywords: [],
  unit: "in",
  measurements: [
    { size: "S", chest: "34-36", length: "27-28" },
    { size: "M", chest: "38-40", length: "28-29" },
    { size: "L", chest: "42-44", length: "29-30" },
    { size: "XL", chest: "46-48", length: "30-31" },
    { size: "2XL", chest: "50-52", length: "31-32" },
    { size: "3XL", chest: "54-56", length: "32-33" },
  ],
  columns: [
    { key: "size", label: "Size" },
    { key: "chest", label: "Chest" },
    { key: "length", label: "Length" },
  ],
  fitNotes: [
    "Measurements are approximate and may vary slightly by product.",
    "For the best fit, measure a garment you already own and compare.",
  ],
};

function findGuide(productTitle: string): SizeGuideData {
  const lower = productTitle.toLowerCase();
  for (const guide of SIZE_GUIDES) {
    if (guide.keywords.some((kw) => lower.includes(kw))) {
      return guide;
    }
  }
  return GENERIC_GUIDE;
}

interface HowToMeasureProps {
  expanded: boolean;
  onToggle: () => void;
}

function HowToMeasure({ expanded, onToggle }: HowToMeasureProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-gray-50/80 dark:border-gray-700 dark:bg-gray-800/80">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-gray-700 transition-colors hover:text-gray-900 dark:text-gray-300 dark:hover:text-gray-100"
        aria-expanded={expanded}
      >
        <span className="flex items-center gap-2">
          <Info className="h-4 w-4 text-brand-500" />
          How to measure
        </span>
        <ChevronDown
          className={clsx(
            "h-4 w-4 text-gray-400 transition-transform",
            expanded && "rotate-180"
          )}
        />
      </button>
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="border-t border-gray-200 px-4 pb-4 pt-3 dark:border-gray-700">
              {/* Measurement illustration */}
              <div className="mb-3 flex justify-center">
                <MeasurementIllustration />
              </div>
              <div className="space-y-2 text-xs text-gray-600 dark:text-gray-400">
                <div className="flex items-start gap-2">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-[10px] font-bold text-brand-700">
                    1
                  </span>
                  <p>
                    <strong>Chest:</strong> Measure across the fullest part of your chest, keeping the tape level under your arms.
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-[10px] font-bold text-brand-700">
                    2
                  </span>
                  <p>
                    <strong>Length:</strong> Measure from the highest point of the shoulder straight down to the desired hem.
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-[10px] font-bold text-brand-700">
                    3
                  </span>
                  <p>
                    <strong>Sleeve:</strong> Measure from the center back of the neck, across the shoulder, and down to the wrist.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Simple SVG illustration showing measurement points on a shirt silhouette */
function MeasurementIllustration() {
  return (
    <svg
      viewBox="0 0 180 160"
      fill="none"
      className="h-28 w-32"
      aria-hidden="true"
    >
      {/* Shirt silhouette */}
      <path
        d="M50 30 L30 50 L40 55 L40 130 L80 130 L80 135 L100 135 L100 130 L140 130 L140 55 L150 50 L130 30 L110 40 L90 35 L70 40 Z"
        fill="var(--color-brand-50)"
        stroke="var(--color-brand-300)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Chest measurement line */}
      <line
        x1="42"
        y1="70"
        x2="138"
        y2="70"
        stroke="var(--color-accent-500)"
        strokeWidth="1.5"
        strokeDasharray="4 2"
      />
      <circle cx="42" cy="70" r="2.5" fill="var(--color-accent-500)" />
      <circle cx="138" cy="70" r="2.5" fill="var(--color-accent-500)" />
      <text
        x="90"
        y="64"
        textAnchor="middle"
        fill="var(--color-accent-700)"
        fontSize="9"
        fontWeight="600"
      >
        Chest
      </text>

      {/* Length measurement line */}
      <line
        x1="90"
        y1="32"
        x2="90"
        y2="132"
        stroke="var(--color-brand-500)"
        strokeWidth="1.5"
        strokeDasharray="4 2"
      />
      <circle cx="90" cy="32" r="2.5" fill="var(--color-brand-500)" />
      <circle cx="90" cy="132" r="2.5" fill="var(--color-brand-500)" />
      <text
        x="104"
        y="86"
        fill="var(--color-brand-700)"
        fontSize="9"
        fontWeight="600"
      >
        Length
      </text>

      {/* Sleeve measurement line */}
      <line
        x1="90"
        y1="35"
        x2="38"
        y2="55"
        stroke="#16a34a"
        strokeWidth="1.5"
        strokeDasharray="4 2"
      />
      <circle cx="90" cy="35" r="2.5" fill="#16a34a" />
      <circle cx="38" cy="55" r="2.5" fill="#16a34a" />
      <text
        x="52"
        y="38"
        fill="#15803d"
        fontSize="9"
        fontWeight="600"
      >
        Sleeve
      </text>
    </svg>
  );
}

interface SizeGuideProps {
  productTitle: string;
  selectedSize?: string | null;
}

export function SizeGuide({ productTitle, selectedSize }: SizeGuideProps) {
  const [open, setOpen] = useState(false);
  const [showMeasure, setShowMeasure] = useState(false);
  const [unitOverride, setUnitOverride] = useState<"in" | "cm" | null>(null);
  const focusTrapRef = useFocusTrap<HTMLDivElement>(open);

  const guide = useMemo(() => findGuide(productTitle), [productTitle]);
  const displayUnit = unitOverride ?? guide.unit;

  /** Convert inches string like "34-36" to cm */
  const convertToCm = (value: string): string => {
    return value
      .split("-")
      .map((v) => {
        const num = parseFloat(v.trim());
        if (isNaN(num)) return v;
        return Math.round(num * 2.54).toString();
      })
      .join("-");
  };

  const getMeasurement = (value: string | undefined): string => {
    if (!value) return "—";
    if (displayUnit === "cm" && guide.unit === "in") {
      return convertToCm(value);
    }
    return value;
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-600 transition-colors hover:text-brand-700"
      >
        <Ruler className="h-3.5 w-3.5" />
        Size Guide
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center"
            onClick={(e) => {
              if (e.target === e.currentTarget) setOpen(false);
            }}
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm"
              aria-hidden="true"
            />

            {/* Modal content */}
            <motion.div
              ref={focusTrapRef}
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-gray-900"
              role="dialog"
              aria-modal="true"
              aria-label={`Size Guide — ${guide.category}`}
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4 dark:border-gray-700">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-100 dark:bg-brand-900/50">
                    <Ruler className="h-4 w-4 text-brand-600" />
                  </div>
                  <div>
                    <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">
                      Size Guide
                    </h2>
                    <p className="text-xs text-gray-500">{guide.category}</p>
                  </div>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 dark:text-gray-500 dark:hover:bg-gray-800 dark:hover:text-gray-300"
                  aria-label="Close size guide"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Content */}
              <div className="max-h-[70vh] overflow-y-auto px-5 py-4">
                {/* Unit toggle */}
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-xs text-gray-500">
                    All measurements in {displayUnit === "in" ? "inches" : "centimeters"}
                  </p>
                  <div className="flex overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700">
                    <button
                      onClick={() => setUnitOverride("in")}
                      className={clsx(
                        "px-3 py-1 text-xs font-medium transition-colors",
                        displayUnit === "in"
                          ? "bg-brand-600 text-white"
                          : "bg-white text-gray-600 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700"
                      )}
                    >
                      Inches
                    </button>
                    <button
                      onClick={() => setUnitOverride("cm")}
                      className={clsx(
                        "border-l border-gray-200 px-3 py-1 text-xs font-medium transition-colors dark:border-gray-700",
                        displayUnit === "cm"
                          ? "bg-brand-600 text-white"
                          : "bg-white text-gray-600 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700"
                      )}
                    >
                      CM
                    </button>
                  </div>
                </div>

                {/* Measurements table */}
                <div className="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800">
                        {guide.columns.map((col) => (
                          <th
                            key={col.key}
                            className={clsx(
                              "px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-gray-500",
                              col.key === "size" ? "text-left" : "text-center"
                            )}
                          >
                            {col.label}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {guide.measurements.map((row, i) => {
                        const isSelected = selectedSize === row.size;
                        return (
                          <tr
                            key={row.size}
                            className={clsx(
                              "border-b border-gray-100 last:border-b-0 transition-colors dark:border-gray-800",
                              isSelected
                                ? "bg-brand-50 dark:bg-brand-950/50"
                                : i % 2 === 0
                                  ? "bg-white dark:bg-gray-900"
                                  : "bg-gray-50/50 dark:bg-gray-800/50"
                            )}
                          >
                            {guide.columns.map((col) => (
                              <td
                                key={col.key}
                                className={clsx(
                                  "px-4 py-2.5",
                                  col.key === "size"
                                    ? "text-left font-semibold"
                                    : "text-center tabular-nums",
                                  isSelected
                                    ? "text-brand-700 dark:text-brand-400"
                                    : "text-gray-700 dark:text-gray-300"
                                )}
                              >
                                {col.key === "size" ? (
                                  <span className="flex items-center gap-2">
                                    {row.size}
                                    {isSelected && (
                                      <span className="rounded-full bg-brand-200 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-brand-700">
                                        Selected
                                      </span>
                                    )}
                                  </span>
                                ) : (
                                  getMeasurement(row[col.key])
                                )}
                              </td>
                            ))}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Fit notes */}
                {guide.fitNotes.length > 0 && (
                  <div className="mt-4 space-y-1.5">
                    {guide.fitNotes.map((note, i) => (
                      <p key={i} className="text-xs leading-relaxed text-gray-500">
                        {note}
                      </p>
                    ))}
                  </div>
                )}

                {/* How to measure accordion */}
                <div className="mt-4">
                  <HowToMeasure
                    expanded={showMeasure}
                    onToggle={() => setShowMeasure(!showMeasure)}
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
