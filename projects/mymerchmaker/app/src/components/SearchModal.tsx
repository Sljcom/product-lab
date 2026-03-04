"use client";

import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useFocusTrap } from "@/lib/useFocusTrap";
import {
  Search,
  X,
  ArrowRight,
  ImageIcon,
  Sparkles,
  ShoppingCart,
  Package,
  Heart,
  Settings,
  Shield,
  FileText,
  Palette,
  CornerDownLeft,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import clsx from "clsx";
import { useProducts } from "@/features/products/useProducts";
import { PRODUCT_CATEGORIES } from "@/types/product";
import { CategoryIcon } from "@/components/CategoryIcon";
import { ROUTES, APP_NAME } from "@/lib/constants";
import { formatPrice } from "@/lib/utils";
import type { PrintifyProduct } from "@/types/product";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface SearchResult {
  id: string;
  type: "product" | "category" | "page";
  title: string;
  subtitle?: string;
  href: string;
  image?: string;
  icon?: string;
}

/* ------------------------------------------------------------------ */
/*  Quick-access pages                                                 */
/* ------------------------------------------------------------------ */

const QUICK_PAGES: SearchResult[] = [
  { id: "page-create", type: "page", title: "Design Studio", subtitle: "Create custom designs with AI", href: ROUTES.products, icon: "sparkles" },
  { id: "page-designs", type: "page", title: "My Designs", subtitle: "Your design gallery", href: ROUTES.myDesigns, icon: "palette" },
  { id: "page-cart", type: "page", title: "Shopping Cart", subtitle: "View your cart", href: ROUTES.cart, icon: "cart" },
  { id: "page-orders", type: "page", title: "My Orders", subtitle: "Track your orders", href: ROUTES.orders, icon: "package" },
  { id: "page-wishlist", type: "page", title: "Wishlist", subtitle: "Your saved products", href: ROUTES.wishlist, icon: "heart" },
  { id: "page-settings", type: "page", title: "Settings", subtitle: "Account & preferences", href: ROUTES.settings, icon: "settings" },
  { id: "page-privacy", type: "page", title: "Privacy Policy", subtitle: "How we handle your data", href: "/privacy", icon: "shield" },
  { id: "page-terms", type: "page", title: "Terms of Service", subtitle: "Our terms & conditions", href: "/terms", icon: "file" },
];

function PageIcon({ icon, className }: { icon: string; className?: string }) {
  switch (icon) {
    case "sparkles":
      return <Sparkles className={className} />;
    case "cart":
      return <ShoppingCart className={className} />;
    case "package":
      return <Package className={className} />;
    case "heart":
      return <Heart className={className} />;
    case "settings":
      return <Settings className={className} />;
    case "shield":
      return <Shield className={className} />;
    case "file":
      return <FileText className={className} />;
    case "palette":
      return <Palette className={className} />;
  }
  return <ArrowRight className={className} />;
}

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function productToResult(product: PrintifyProduct): SearchResult {
  const enabledPrices = product.variants.filter((v) => v.is_enabled).map((v) => v.price);
  const minPrice = enabledPrices.length > 0 ? Math.min(...enabledPrices) : 0;

  return {
    id: `product-${product.id}`,
    type: "product",
    title: product.title,
    subtitle: `From ${formatPrice(minPrice)}`,
    href: ROUTES.product(product.id),
    image: product.images[0]?.src,
  };
}

function categoryToResult(cat: (typeof PRODUCT_CATEGORIES)[number]): SearchResult {
  return {
    id: `category-${cat.id}`,
    type: "category",
    title: cat.name,
    subtitle: cat.description,
    href: ROUTES.category(cat.slug),
    icon: cat.icon,
  };
}

/* ------------------------------------------------------------------ */
/*  SearchModal                                                        */
/* ------------------------------------------------------------------ */

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const focusTrapRef = useFocusTrap<HTMLDivElement>(open);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const { data: products } = useProducts();

  // Build results
  const results = useMemo<SearchResult[]>(() => {
    const q = query.toLowerCase().trim();

    if (!q) {
      // Show categories + quick pages when empty
      const cats = PRODUCT_CATEGORIES.map(categoryToResult);
      return [...cats, ...QUICK_PAGES.slice(0, 5)];
    }

    const matched: SearchResult[] = [];

    // Search products
    if (products) {
      const productMatches = products
        .filter(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q)
        )
        .slice(0, 6)
        .map(productToResult);
      matched.push(...productMatches);
    }

    // Search categories
    const catMatches = PRODUCT_CATEGORIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
    ).map(categoryToResult);
    matched.push(...catMatches);

    // Search pages
    const pageMatches = QUICK_PAGES.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        (p.subtitle?.toLowerCase().includes(q) ?? false)
    );
    matched.push(...pageMatches);

    return matched;
  }, [query, products]);

  // Reset active index when results change
  useEffect(() => {
    setActiveIndex(0);
  }, [results.length, query]);

  // Focus input when opened
  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActiveIndex(0);
    // Small delay to let animation start
    const t = setTimeout(() => inputRef.current?.focus(), 50);
    return () => clearTimeout(t);
  }, [open]);

  // Scroll active item into view
  useEffect(() => {
    if (!listRef.current) return;
    const active = listRef.current.querySelector("[data-active='true']");
    active?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  const navigate = useCallback(
    (href: string) => {
      onClose();
      router.push(href);
    },
    [onClose, router]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          setActiveIndex((i) => (i + 1) % Math.max(results.length, 1));
          break;
        case "ArrowUp":
          e.preventDefault();
          setActiveIndex((i) => (i - 1 + results.length) % Math.max(results.length, 1));
          break;
        case "Enter":
          e.preventDefault();
          if (results[activeIndex]) {
            navigate(results[activeIndex].href);
          }
          break;
        case "Escape":
          e.preventDefault();
          onClose();
          break;
      }
    },
    [results, activeIndex, navigate, onClose]
  );

  // Group results by type for section headers
  const grouped = useMemo(() => {
    const groups: Array<{ label: string; items: Array<SearchResult & { globalIndex: number }> }> = [];
    let globalIndex = 0;

    const products = results.filter((r) => r.type === "product");
    const categories = results.filter((r) => r.type === "category");
    const pages = results.filter((r) => r.type === "page");

    if (products.length > 0) {
      groups.push({
        label: "Products",
        items: products.map((r) => ({ ...r, globalIndex: globalIndex++ })),
      });
    }
    if (categories.length > 0) {
      groups.push({
        label: query.trim() ? "Categories" : "Browse Categories",
        items: categories.map((r) => ({ ...r, globalIndex: globalIndex++ })),
      });
    }
    if (pages.length > 0) {
      groups.push({
        label: query.trim() ? "Pages" : "Quick Access",
        items: pages.map((r) => ({ ...r, globalIndex: globalIndex++ })),
      });
    }

    return groups;
  }, [results, query]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true" aria-label={`Search ${APP_NAME}`}>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Modal */}
          <div className="relative flex min-h-full items-start justify-center px-4 pt-[15vh] sm:pt-[20vh]">
            <motion.div
              ref={focusTrapRef}
              initial={{ opacity: 0, scale: 0.96, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -8 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              className="w-full max-w-xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl dark:border-gray-700 dark:bg-gray-900"
              onKeyDown={handleKeyDown}
            >
              {/* Search input */}
              <div className="flex items-center gap-3 border-b border-gray-200 px-4 dark:border-gray-700">
                <Search className="h-5 w-5 shrink-0 text-gray-400" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products, categories, pages..."
                  className="flex-1 bg-transparent py-4 text-sm text-gray-900 placeholder:text-gray-400 outline-none dark:text-gray-100 dark:placeholder:text-gray-500"
                  role="combobox"
                  aria-expanded={results.length > 0}
                  aria-controls="search-results"
                  aria-activedescendant={results[activeIndex] ? `search-result-${results[activeIndex].id}` : undefined}
                />
                {query && (
                  <button
                    onClick={() => setQuery("")}
                    className="rounded p-1 text-gray-400 transition-colors hover:text-gray-600 dark:hover:text-gray-300"
                    aria-label="Clear search"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
                <kbd className="hidden shrink-0 rounded-md border border-gray-200 bg-gray-50 px-1.5 py-0.5 text-[11px] font-medium text-gray-400 sm:inline-block dark:border-gray-600 dark:bg-gray-800 dark:text-gray-500">
                  ESC
                </kbd>
              </div>

              {/* Results */}
              <div
                ref={listRef}
                id="search-results"
                role="listbox"
                className="max-h-[360px] overflow-y-auto overscroll-contain p-2"
              >
                {grouped.length === 0 && query.trim() && (
                  <div className="px-3 py-8 text-center">
                    <Search className="mx-auto h-8 w-8 text-gray-300 dark:text-gray-600" />
                    <p className="mt-2 text-sm font-medium text-gray-500 dark:text-gray-400">
                      No results for &ldquo;{query}&rdquo;
                    </p>
                    <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">
                      Try searching for a product name or category
                    </p>
                  </div>
                )}

                {grouped.map((group) => (
                  <div key={group.label} className="mb-1">
                    <div className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                      {group.label}
                    </div>
                    {group.items.map((item) => (
                      <button
                        key={item.id}
                        id={`search-result-${item.id}`}
                        role="option"
                        aria-selected={item.globalIndex === activeIndex}
                        data-active={item.globalIndex === activeIndex}
                        onClick={() => navigate(item.href)}
                        onMouseEnter={() => setActiveIndex(item.globalIndex)}
                        className={clsx(
                          "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                          item.globalIndex === activeIndex
                            ? "bg-brand-50 text-brand-700 dark:bg-brand-950 dark:text-brand-300"
                            : "text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-800/50"
                        )}
                      >
                        {/* Icon / Image */}
                        {item.type === "product" ? (
                          <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-800">
                            {item.image ? (
                              <Image
                                src={item.image}
                                alt=""
                                width={40}
                                height={40}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <div className="flex h-full items-center justify-center">
                                <ImageIcon className="h-4 w-4 text-gray-400" />
                              </div>
                            )}
                          </div>
                        ) : item.type === "category" && item.icon ? (
                          <div
                            className={clsx(
                              "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
                              item.globalIndex === activeIndex
                                ? "bg-brand-100 dark:bg-brand-900"
                                : "bg-gray-100 dark:bg-gray-800"
                            )}
                          >
                            <CategoryIcon
                              icon={item.icon}
                              className={clsx(
                                "h-5 w-5",
                                item.globalIndex === activeIndex
                                  ? "text-brand-600 dark:text-brand-400"
                                  : "text-gray-500 dark:text-gray-400"
                              )}
                            />
                          </div>
                        ) : (
                          <div
                            className={clsx(
                              "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
                              item.globalIndex === activeIndex
                                ? "bg-brand-100 dark:bg-brand-900"
                                : "bg-gray-100 dark:bg-gray-800"
                            )}
                          >
                            <PageIcon
                              icon={item.icon ?? "arrow"}
                              className={clsx(
                                "h-5 w-5",
                                item.globalIndex === activeIndex
                                  ? "text-brand-600 dark:text-brand-400"
                                  : "text-gray-500 dark:text-gray-400"
                              )}
                            />
                          </div>
                        )}

                        {/* Text */}
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium">{item.title}</p>
                          {item.subtitle && (
                            <p
                              className={clsx(
                                "truncate text-xs",
                                item.globalIndex === activeIndex
                                  ? "text-brand-500 dark:text-brand-400"
                                  : "text-gray-400 dark:text-gray-500"
                              )}
                            >
                              {item.subtitle}
                            </p>
                          )}
                        </div>

                        {/* Arrow */}
                        <ArrowRight
                          className={clsx(
                            "h-4 w-4 shrink-0 transition-transform",
                            item.globalIndex === activeIndex
                              ? "translate-x-0 text-brand-400 opacity-100"
                              : "-translate-x-1 opacity-0"
                          )}
                        />
                      </button>
                    ))}
                  </div>
                ))}
              </div>

              {/* Footer hints */}
              <div className="flex items-center gap-4 border-t border-gray-200 px-4 py-2.5 dark:border-gray-700">
                <span className="flex items-center gap-1 text-[11px] text-gray-400 dark:text-gray-500">
                  <ArrowUp className="h-3 w-3" />
                  <ArrowDown className="h-3 w-3" />
                  Navigate
                </span>
                <span className="flex items-center gap-1 text-[11px] text-gray-400 dark:text-gray-500">
                  <CornerDownLeft className="h-3 w-3" />
                  Open
                </span>
                <span className="flex items-center gap-1 text-[11px] text-gray-400 dark:text-gray-500">
                  <kbd className="rounded border border-gray-200 px-1 py-0.5 text-[10px] font-medium dark:border-gray-600">ESC</kbd>
                  Close
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/*  useSearchShortcut — global Cmd+K / Ctrl+K listener                */
/* ------------------------------------------------------------------ */

export function useSearchShortcut() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      // Cmd+K or Ctrl+K
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return { open, setOpen };
}
