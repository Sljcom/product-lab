"use client";

import { useState, useMemo, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X, ArrowUpDown, SlidersHorizontal, DollarSign } from "lucide-react";
import clsx from "clsx";
import { useProducts } from "@/features/products/useProducts";
import { ProductCard } from "@/features/products/ProductCard";
import { ProductGridSkeleton } from "@/components/skeletons/ProductGridSkeleton";
import { EmptyProductsIllustration } from "@/components/illustrations/EmptyProductsIllustration";
import { formatPrice } from "@/lib/utils";
import { getMinPrice } from "@/lib/product-utils";
import type { PrintifyProduct } from "@/types/product";

type SortOption = "default" | "price-asc" | "price-desc" | "name-asc" | "name-desc";

const SORT_OPTIONS: Array<{ value: SortOption; label: string }> = [
  { value: "default", label: "Default" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name-asc", label: "Name: A \u2192 Z" },
  { value: "name-desc", label: "Name: Z \u2192 A" },
];

interface PricePreset {
  label: string;
  min: number | null;
  max: number | null;
}

const PRICE_PRESETS: PricePreset[] = [
  { label: "Under $15", min: null, max: 1500 },
  { label: "$15 – $30", min: 1500, max: 3000 },
  { label: "$30 – $50", min: 3000, max: 5000 },
  { label: "$50+", min: 5000, max: null },
];

function sortProducts(products: PrintifyProduct[], sort: SortOption): PrintifyProduct[] {
  if (sort === "default") return products;

  return [...products].sort((a, b) => {
    switch (sort) {
      case "price-asc":
        return getMinPrice(a) - getMinPrice(b);
      case "price-desc":
        return getMinPrice(b) - getMinPrice(a);
      case "name-asc":
        return a.title.localeCompare(b.title);
      case "name-desc":
        return b.title.localeCompare(a.title);
      default:
        return 0;
    }
  });
}

/** Parse a dollar string like "12.50" to cents (1250). Returns null for invalid input. */
function dollarsToCents(value: string): number | null {
  const cleaned = value.replace(/[^0-9.]/g, "");
  if (!cleaned) return null;
  const num = parseFloat(cleaned);
  if (isNaN(num) || num < 0) return null;
  return Math.round(num * 100);
}

/** Format cents to a dollar string without the $ sign, e.g. 1250 -> "12.50" */
function centsToDollars(cents: number): string {
  return (cents / 100).toFixed(2);
}

interface PriceFilterProps {
  priceMin: string;
  priceMax: string;
  onPriceMinChange: (value: string) => void;
  onPriceMaxChange: (value: string) => void;
  onClear: () => void;
  onPresetClick: (preset: PricePreset) => void;
  activePreset: PricePreset | null;
  catalogMin: number;
  catalogMax: number;
}

function PriceFilter({
  priceMin,
  priceMax,
  onPriceMinChange,
  onPriceMaxChange,
  onClear,
  onPresetClick,
  activePreset,
  catalogMin,
  catalogMax,
}: PriceFilterProps) {
  return (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.2, ease: "easeInOut" }}
      className="overflow-hidden"
    >
      <div className="mb-5 rounded-xl border border-gray-200 bg-gray-50/80 p-4 dark:border-gray-700 dark:bg-gray-800/80">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
            Price Range
          </h4>
          <span className="text-[11px] text-gray-400 dark:text-gray-500">
            Catalog: {formatPrice(catalogMin)} – {formatPrice(catalogMax)}
          </span>
        </div>

        {/* Quick presets */}
        <div className="mt-3 flex flex-wrap gap-2">
          {PRICE_PRESETS.map((preset) => {
            const isActive = activePreset?.label === preset.label;
            return (
              <button
                key={preset.label}
                onClick={() => onPresetClick(preset)}
                className={clsx(
                  "rounded-full border px-3 py-1 text-xs font-medium transition-all",
                  isActive
                    ? "border-brand-300 bg-brand-50 text-brand-700 shadow-sm dark:border-brand-700 dark:bg-brand-950 dark:text-brand-300"
                    : "border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-300 dark:hover:border-gray-500 dark:hover:bg-gray-600"
                )}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        {/* Min / Max inputs */}
        <div className="mt-3 flex items-center gap-3">
          <div className="relative flex-1">
            <DollarSign className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              inputMode="decimal"
              value={priceMin}
              onChange={(e) => onPriceMinChange(e.target.value)}
              placeholder={centsToDollars(catalogMin)}
              className="w-full rounded-lg border border-gray-200 bg-white py-2 pl-7 pr-3 text-sm text-gray-900 placeholder:text-gray-300 outline-none transition-colors focus:border-brand-400 focus:ring-2 focus:ring-brand-100 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 dark:placeholder:text-gray-500 dark:focus:border-brand-500 dark:focus:ring-brand-900"
              aria-label="Minimum price"
            />
          </div>
          <span className="text-xs text-gray-400 dark:text-gray-500">to</span>
          <div className="relative flex-1">
            <DollarSign className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              inputMode="decimal"
              value={priceMax}
              onChange={(e) => onPriceMaxChange(e.target.value)}
              placeholder={centsToDollars(catalogMax)}
              className="w-full rounded-lg border border-gray-200 bg-white py-2 pl-7 pr-3 text-sm text-gray-900 placeholder:text-gray-300 outline-none transition-colors focus:border-brand-400 focus:ring-2 focus:ring-brand-100 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 dark:placeholder:text-gray-500 dark:focus:border-brand-500 dark:focus:ring-brand-900"
              aria-label="Maximum price"
            />
          </div>
          {(priceMin || priceMax) && (
            <button
              onClick={onClear}
              className="shrink-0 rounded-lg px-2.5 py-2 text-xs font-medium text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-600 dark:hover:text-gray-200"
              aria-label="Clear price filter"
            >
              Clear
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}

interface ProductGridProps {
  category?: string;
  showSearch?: boolean;
}

export function ProductGrid({ category, showSearch = false }: ProductGridProps) {
  const { data: products, isLoading, error } = useProducts(category);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortOption>("default");
  const [filterOpen, setFilterOpen] = useState(false);
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");

  // Compute catalog price range
  const { catalogMin, catalogMax } = useMemo(() => {
    if (!products || products.length === 0) return { catalogMin: 0, catalogMax: 0 };
    const prices = products.map(getMinPrice).filter((p) => p > 0);
    if (prices.length === 0) return { catalogMin: 0, catalogMax: 0 };
    return {
      catalogMin: Math.min(...prices),
      catalogMax: Math.max(...prices),
    };
  }, [products]);

  const priceFilterActive = priceMin !== "" || priceMax !== "";

  const activePreset = useMemo(() => {
    const minCents = priceMin ? dollarsToCents(priceMin) : null;
    const maxCents = priceMax ? dollarsToCents(priceMax) : null;
    return (
      PRICE_PRESETS.find(
        (p) =>
          (p.min === null ? minCents === null : minCents === p.min) &&
          (p.max === null ? maxCents === null : maxCents === p.max)
      ) ?? null
    );
  }, [priceMin, priceMax]);

  const handlePresetClick = useCallback(
    (preset: PricePreset) => {
      const minCents = priceMin ? dollarsToCents(priceMin) : null;
      const maxCents = priceMax ? dollarsToCents(priceMax) : null;
      const isActive =
        (preset.min === null ? minCents === null : minCents === preset.min) &&
        (preset.max === null ? maxCents === null : maxCents === preset.max);

      if (isActive) {
        setPriceMin("");
        setPriceMax("");
      } else {
        setPriceMin(preset.min !== null ? centsToDollars(preset.min) : "");
        setPriceMax(preset.max !== null ? centsToDollars(preset.max) : "");
      }
    },
    [priceMin, priceMax]
  );

  const clearPriceFilter = useCallback(() => {
    setPriceMin("");
    setPriceMax("");
  }, []);

  const filtered = useMemo(() => {
    if (!products) return [];

    let result = products;

    // Text search
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    // Price filter
    if (priceMin || priceMax) {
      const minCents = priceMin ? dollarsToCents(priceMin) : null;
      const maxCents = priceMax ? dollarsToCents(priceMax) : null;
      result = result.filter((p) => {
        const price = getMinPrice(p);
        if (minCents !== null && price < minCents) return false;
        if (maxCents !== null && price > maxCents) return false;
        return true;
      });
    }

    return sortProducts(result, sort);
  }, [products, search, sort, priceMin, priceMax]);

  if (isLoading) {
    return <ProductGridSkeleton />;
  }

  if (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-center dark:border-red-800 dark:bg-red-950">
        <p className="text-sm text-red-600 dark:text-red-400">Failed to load products. Please try again later.</p>
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="rounded-xl border border-gray-200 bg-gray-50 p-12 text-center dark:border-gray-700 dark:bg-gray-800/50">
        <EmptyProductsIllustration className="mx-auto h-36 w-44" />
        <p className="mt-4 text-sm font-medium text-gray-700 dark:text-gray-300">No products available yet</p>
        <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">
          Check back soon — we&apos;re adding new products all the time.
        </p>
      </div>
    );
  }

  const showToolbar = showSearch && products.length > 3;
  const hasActiveFilters = search.trim() || sort !== "default" || priceFilterActive;

  return (
    <div>
      {showToolbar && (
        <div className="mb-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {/* Search input */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-10 pr-10 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition-colors focus:border-brand-400 focus:ring-2 focus:ring-brand-100 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-500 dark:focus:border-brand-500 dark:focus:ring-brand-900"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-0.5 text-gray-400 hover:text-gray-600"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Filter toggle */}
            <button
              onClick={() => setFilterOpen(!filterOpen)}
              className={clsx(
                "relative inline-flex shrink-0 items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-all",
                filterOpen || priceFilterActive
                  ? "border-brand-300 bg-brand-50 text-brand-700 dark:border-brand-700 dark:bg-brand-950 dark:text-brand-300"
                  : "border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-gray-600 dark:hover:bg-gray-700"
              )}
              aria-expanded={filterOpen}
              aria-label="Toggle price filter"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
              {priceFilterActive && (
                <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-brand-600 text-[10px] font-bold text-white">
                  1
                </span>
              )}
            </button>

            {/* Sort dropdown */}
            <div className="relative shrink-0">
              <ArrowUpDown className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                className="appearance-none rounded-lg border border-gray-200 bg-white py-2.5 pl-10 pr-9 text-sm text-gray-700 outline-none transition-colors focus:border-brand-400 focus:ring-2 focus:ring-brand-100 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:focus:border-brand-500 dark:focus:ring-brand-900"
                aria-label="Sort products"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <svg
                className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 6l4 4 4-4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* Price filter panel */}
          <AnimatePresence>
            {filterOpen && (
              <div className="mt-3">
                <PriceFilter
                  priceMin={priceMin}
                  priceMax={priceMax}
                  onPriceMinChange={setPriceMin}
                  onPriceMaxChange={setPriceMax}
                  onClear={clearPriceFilter}
                  onPresetClick={handlePresetClick}
                  activePreset={activePreset}
                  catalogMin={catalogMin}
                  catalogMax={catalogMax}
                />
              </div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Result count when filtering or sorting */}
      {showToolbar && hasActiveFilters && filtered.length > 0 && (
        <p className="mb-4 text-xs text-gray-400 dark:text-gray-500">
          {filtered.length} {filtered.length === 1 ? "product" : "products"}
          {search.trim() ? ` matching \u201c${search}\u201d` : ""}
          {priceFilterActive
            ? ` \u00b7 ${priceMin ? formatPrice(dollarsToCents(priceMin) ?? 0) : "$0"}\u2013${priceMax ? formatPrice(dollarsToCents(priceMax) ?? 0) : "any"}`
            : ""}
          {sort !== "default"
            ? ` \u00b7 sorted by ${SORT_OPTIONS.find((o) => o.value === sort)?.label ?? sort}`
            : ""}
        </p>
      )}

      {filtered.length === 0 && hasActiveFilters ? (
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-12 text-center dark:border-gray-700 dark:bg-gray-800/50">
          <EmptyProductsIllustration className="mx-auto h-32 w-40" />
          <p className="mt-4 text-sm font-medium text-gray-700 dark:text-gray-300">
            {search.trim()
              ? <>No products matching &ldquo;{search}&rdquo;</>
              : "No products in this price range"}
          </p>
          <button
            onClick={() => {
              setSearch("");
              clearPriceFilter();
              setSort("default");
            }}
            className="mt-2 text-sm font-medium text-brand-600 hover:text-brand-700"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <motion.div
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
          initial="hidden"
          animate="visible"
          variants={{
            visible: { transition: { staggerChildren: 0.05 } },
          }}
        >
          {filtered.map((product) => (
            <motion.div
              key={product.id}
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
