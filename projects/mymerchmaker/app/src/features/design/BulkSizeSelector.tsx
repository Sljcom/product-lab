"use client";

import { useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import {
  Users,
  Minus,
  Plus,
  ShoppingCart,
  ChevronDown,
  Package,
  Trash2,
} from "lucide-react";
import { formatPrice } from "@/lib/utils";
import type { PrintifyVariant } from "@/types/product";

interface BulkSizeSelectorProps {
  variants: PrintifyVariant[];
  selectedColor: string | null;
  designImageUrl: string | null;
  onAddBulkToCart: (
    items: Array<{
      variantId: number;
      variantTitle: string;
      unitPrice: number;
      quantity: number;
    }>
  ) => void;
}

export function BulkSizeSelector({
  variants,
  selectedColor,
  designImageUrl,
  onAddBulkToCart,
}: BulkSizeSelectorProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const enabledVariants = useMemo(
    () => variants.filter((v) => v.is_enabled),
    [variants]
  );

  // Get sizes available for the selected color (or all sizes if no color selected)
  const sizeEntries = useMemo(() => {
    const filtered = selectedColor
      ? enabledVariants.filter(
          (v) => (v.options["color"] ?? "") === selectedColor
        )
      : enabledVariants;

    // Deduplicate by size — if no color is selected and multiple colors exist,
    // pick the first variant for each size
    const sizeMap = new Map<string, PrintifyVariant>();
    for (const v of filtered) {
      const size = v.options["size"] ?? "";
      if (size && !sizeMap.has(size)) {
        sizeMap.set(size, v);
      }
    }

    return Array.from(sizeMap.entries()).map(([size, variant]) => ({
      size,
      variantId: variant.id,
      variantTitle: variant.title,
      unitPrice: variant.price,
    }));
  }, [enabledVariants, selectedColor]);

  // Need at least 2 sizes to make bulk ordering meaningful
  if (sizeEntries.length < 2) return null;

  return (
    <div className="mt-4">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="group flex w-full items-center gap-2 rounded-lg border border-dashed border-gray-300 bg-gray-50/50 px-3 py-2.5 text-left transition-colors hover:border-brand-300 hover:bg-brand-50/30 dark:border-gray-600 dark:bg-gray-800/50 dark:hover:border-brand-700 dark:hover:bg-brand-950/30"
      >
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-brand-100 text-brand-600 transition-colors group-hover:bg-brand-200 dark:bg-brand-900/50 dark:text-brand-400 dark:group-hover:bg-brand-900">
          <Users className="h-3.5 w-3.5" />
        </div>
        <div className="min-w-0 flex-1">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
            Ordering for a group?
          </span>
          <span className="ml-1.5 text-xs text-gray-400 dark:text-gray-500">
            Set quantities per size
          </span>
        </div>
        <ChevronDown
          className={clsx(
            "h-4 w-4 text-gray-400 transition-transform duration-200",
            isExpanded && "rotate-180"
          )}
        />
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <BulkSizeTable
              sizeEntries={sizeEntries}
              designImageUrl={designImageUrl}
              onAddBulkToCart={onAddBulkToCart}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------- Bulk Size Table ---------- */

interface BulkSizeTableProps {
  sizeEntries: Array<{
    size: string;
    variantId: number;
    variantTitle: string;
    unitPrice: number;
  }>;
  designImageUrl: string | null;
  onAddBulkToCart: (
    items: Array<{
      variantId: number;
      variantTitle: string;
      unitPrice: number;
      quantity: number;
    }>
  ) => void;
}

function BulkSizeTable({
  sizeEntries,
  designImageUrl,
  onAddBulkToCart,
}: BulkSizeTableProps) {
  const [quantities, setQuantities] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    for (const entry of sizeEntries) {
      initial[entry.size] = 0;
    }
    return initial;
  });

  const updateQuantity = useCallback((size: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [size]: Math.max(0, Math.min(99, (prev[size] ?? 0) + delta)),
    }));
  }, []);

  const setQuantity = useCallback((size: string, value: number) => {
    setQuantities((prev) => ({
      ...prev,
      [size]: Math.max(0, Math.min(99, value)),
    }));
  }, []);

  const clearAll = useCallback(() => {
    setQuantities((prev) => {
      const cleared: Record<string, number> = {};
      for (const key of Object.keys(prev)) {
        cleared[key] = 0;
      }
      return cleared;
    });
  }, []);

  const { totalItems, totalPrice, hasItems } = useMemo(() => {
    let items = 0;
    let price = 0;
    for (const entry of sizeEntries) {
      const qty = quantities[entry.size] ?? 0;
      items += qty;
      price += qty * entry.unitPrice;
    }
    return { totalItems: items, totalPrice: price, hasItems: items > 0 };
  }, [quantities, sizeEntries]);

  const handleAddToCart = () => {
    const items = sizeEntries
      .filter((entry) => (quantities[entry.size] ?? 0) > 0)
      .map((entry) => ({
        variantId: entry.variantId,
        variantTitle: entry.variantTitle,
        unitPrice: entry.unitPrice,
        quantity: quantities[entry.size] ?? 0,
      }));

    if (items.length > 0) {
      onAddBulkToCart(items);
    }
  };

  return (
    <div className="mt-3 rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800/80">
      {/* Header */}
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Package className="h-4 w-4 text-brand-500" />
          <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
            Size Distribution
          </h4>
        </div>
        {hasItems && (
          <button
            onClick={clearAll}
            className="flex items-center gap-1 rounded-md px-2 py-1 text-xs text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 dark:text-gray-500 dark:hover:bg-gray-700 dark:hover:text-gray-300"
          >
            <Trash2 className="h-3 w-3" />
            Clear
          </button>
        )}
      </div>

      {/* Size rows */}
      <div className="flex flex-col gap-2">
        {sizeEntries.map((entry, index) => {
          const qty = quantities[entry.size] ?? 0;

          return (
            <motion.div
              key={entry.size}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2, delay: index * 0.03 }}
              className={clsx(
                "flex items-center gap-3 rounded-lg px-3 py-2 transition-colors",
                qty > 0
                  ? "bg-brand-50/50 dark:bg-brand-950/20"
                  : "bg-gray-50/50 dark:bg-gray-800/30"
              )}
            >
              {/* Size label */}
              <span
                className={clsx(
                  "min-w-[48px] text-sm font-semibold",
                  qty > 0
                    ? "text-brand-700 dark:text-brand-300"
                    : "text-gray-600 dark:text-gray-400"
                )}
              >
                {entry.size}
              </span>

              {/* Price per unit */}
              <span className="min-w-[56px] text-xs text-gray-400 dark:text-gray-500">
                {formatPrice(entry.unitPrice)}
              </span>

              {/* Quantity controls */}
              <div className="ml-auto flex items-center gap-2">
                <button
                  onClick={() => updateQuantity(entry.size, -1)}
                  disabled={qty === 0}
                  className="flex h-7 w-7 items-center justify-center rounded-md border border-gray-200 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 disabled:cursor-not-allowed disabled:opacity-30 dark:border-gray-600 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-gray-200"
                  aria-label={`Decrease ${entry.size} quantity`}
                >
                  <Minus className="h-3 w-3" />
                </button>

                <input
                  type="text"
                  inputMode="numeric"
                  value={qty}
                  onChange={(e) => {
                    const num = parseInt(e.target.value, 10);
                    if (!isNaN(num)) {
                      setQuantity(entry.size, num);
                    } else if (e.target.value === "") {
                      setQuantity(entry.size, 0);
                    }
                  }}
                  className={clsx(
                    "h-7 w-10 rounded-md border text-center text-sm font-medium tabular-nums transition-colors focus:border-brand-400 focus:outline-none focus:ring-1 focus:ring-brand-400",
                    qty > 0
                      ? "border-brand-200 bg-brand-50 text-brand-700 dark:border-brand-700 dark:bg-brand-950 dark:text-brand-300"
                      : "border-gray-200 bg-white text-gray-700 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300"
                  )}
                  aria-label={`Quantity for size ${entry.size}`}
                />

                <button
                  onClick={() => updateQuantity(entry.size, 1)}
                  disabled={qty >= 99}
                  className="flex h-7 w-7 items-center justify-center rounded-md border border-gray-200 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 disabled:cursor-not-allowed disabled:opacity-30 dark:border-gray-600 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-gray-200"
                  aria-label={`Increase ${entry.size} quantity`}
                >
                  <Plus className="h-3 w-3" />
                </button>

                {/* Subtotal for this size */}
                {qty > 0 && (
                  <span className="min-w-[56px] text-right text-xs font-medium text-brand-600 dark:text-brand-400">
                    {formatPrice(entry.unitPrice * qty)}
                  </span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Summary + Add to Cart */}
      <AnimatePresence>
        {hasItems && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="mt-4 border-t border-gray-200 pt-4 dark:border-gray-700">
              {/* Summary row */}
              <div className="mb-3 flex items-center justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">
                  <span className="font-semibold text-gray-900 dark:text-gray-100">
                    {totalItems}
                  </span>{" "}
                  item{totalItems !== 1 ? "s" : ""} across{" "}
                  <span className="font-semibold text-gray-900 dark:text-gray-100">
                    {
                      sizeEntries.filter(
                        (e) => (quantities[e.size] ?? 0) > 0
                      ).length
                    }
                  </span>{" "}
                  size{sizeEntries.filter((e) => (quantities[e.size] ?? 0) > 0).length !== 1 ? "s" : ""}
                </span>
                <span className="text-lg font-bold text-brand-600">
                  {formatPrice(totalPrice)}
                </span>
              </div>

              {/* Add all to cart button */}
              <button
                onClick={handleAddToCart}
                disabled={!designImageUrl}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-600/20 transition-all hover:bg-brand-700 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
              >
                <ShoppingCart className="h-4 w-4" />
                Add All Sizes to Cart
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
