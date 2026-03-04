"use client";

import { useRef, useState, useEffect, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ChevronLeft, ChevronRight, ImageIcon, ArrowRight } from "lucide-react";
import { useProducts } from "@/features/products/useProducts";
import { useCart } from "@/features/cart/useCart";
import { formatPrice } from "@/lib/utils";
import { ROUTES } from "@/lib/constants";
import { getMinPrice } from "@/lib/product-utils";
import type { PrintifyProduct } from "@/types/product";

/** Rough category inference from product title (since cart items store product_id, not category) */
function inferCategory(title: string): string {
  const lower = title.toLowerCase();
  if (lower.includes("mug") || lower.includes("cup") || lower.includes("drinkware")) return "mugs";
  if (lower.includes("t-shirt") || lower.includes("tee") || lower.includes("shirt")) return "tshirts";
  if (lower.includes("hoodie") || lower.includes("sweatshirt")) return "hoodies";
  if (lower.includes("phone") || lower.includes("case")) return "phone-cases";
  if (lower.includes("tote") || lower.includes("bag")) return "tote-bags";
  if (lower.includes("sticker")) return "stickers";
  return "other";
}

interface CartCrossSellProps {
  maxItems?: number;
}

export function CartCrossSell({ maxItems = 8 }: CartCrossSellProps) {
  const { data: products, isLoading } = useProducts();
  const items = useCart((s) => s.items);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  // Get product IDs already in cart
  const cartProductIds = useMemo(
    () => new Set(items.map((item) => item.product_id)),
    [items]
  );

  // Get categories of products already in cart
  const cartCategories = useMemo(
    () => new Set(items.map((item) => inferCategory(item.product_title))),
    [items]
  );

  // Build recommendation list: prioritize products from different categories
  const recommendations = useMemo(() => {
    if (!products) return [];

    const available = products.filter((p) => !cartProductIds.has(p.id));
    if (available.length === 0) return [];

    // Split into "different category" (priority) and "same category" (fill)
    const differentCategory: PrintifyProduct[] = [];
    const sameCategory: PrintifyProduct[] = [];

    for (const product of available) {
      const category = inferCategory(product.title);
      if (cartCategories.has(category)) {
        sameCategory.push(product);
      } else {
        differentCategory.push(product);
      }
    }

    // Prioritize different categories, then fill with same category
    return [...differentCategory, ...sameCategory].slice(0, maxItems);
  }, [products, cartProductIds, cartCategories, maxItems]);

  const updateScrollState = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    updateScrollState();
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateScrollState, { passive: true });
    const observer = new ResizeObserver(updateScrollState);
    observer.observe(el);
    return () => {
      el.removeEventListener("scroll", updateScrollState);
      observer.disconnect();
    };
  }, [recommendations.length]);

  const scroll = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = 200;
    const gap = 16;
    const scrollAmount = (cardWidth + gap) * 2;
    el.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  if (isLoading || recommendations.length === 0) return null;

  return (
    <motion.section
      className="mt-10 border-t border-gray-100 pt-8 dark:border-gray-700"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-brand-500" />
          <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">Complete your set</h3>
          <span className="text-xs text-gray-400">Apply your design to more products</span>
        </div>
        <div className="flex items-center gap-1">
          <AnimatePresence>
            {canScrollLeft && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.15 }}
                onClick={() => scroll("left")}
                className="flex h-7 w-7 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 shadow-sm transition-colors hover:bg-gray-50 hover:text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-gray-300"
                aria-label="Scroll left"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </motion.button>
            )}
          </AnimatePresence>
          <AnimatePresence>
            {canScrollRight && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.15 }}
                onClick={() => scroll("right")}
                className="flex h-7 w-7 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 shadow-sm transition-colors hover:bg-gray-50 hover:text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-gray-300"
                aria-label="Scroll right"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="relative">
        {/* Fade edges */}
        {canScrollLeft && (
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-8 bg-gradient-to-r from-white to-transparent dark:from-gray-950" />
        )}
        {canScrollRight && (
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-8 bg-gradient-to-l from-white to-transparent dark:from-gray-950" />
        )}

        <div
          ref={scrollRef}
          className="scrollbar-hide flex gap-4 overflow-x-auto pb-2"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {recommendations.map((product, index) => {
            const imageUrl = product.images[0]?.src;
            const minPrice = getMinPrice(product);

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25, delay: index * 0.04 }}
                className="flex-shrink-0"
              >
                <Link
                  href={ROUTES.product(product.id)}
                  className="group block w-[180px] overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md dark:border-gray-700 dark:bg-gray-800 dark:hover:border-brand-700"
                >
                  <div className="relative aspect-square overflow-hidden bg-gray-100 dark:bg-gray-700">
                    {imageUrl ? (
                      <Image
                        src={imageUrl}
                        alt={product.title}
                        fill
                        className="object-cover transition-transform group-hover:scale-105"
                        sizes="180px"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-gray-300">
                        <ImageIcon className="h-8 w-8" />
                      </div>
                    )}

                    {/* "Design this" overlay on hover */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/20">
                      <span className="flex items-center gap-1 rounded-full bg-white/95 px-3 py-1.5 text-xs font-medium text-gray-700 opacity-0 shadow-lg backdrop-blur-sm transition-opacity group-hover:opacity-100 dark:bg-gray-800/95 dark:text-gray-300">
                        Design this
                        <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                  </div>
                  <div className="p-3">
                    <p className="text-xs font-semibold text-gray-900 line-clamp-1 dark:text-gray-100">{product.title}</p>
                    <p className="mt-1 text-xs text-gray-500">
                      From {formatPrice(minPrice)}
                    </p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Browse all CTA */}
      <div className="mt-4 text-center">
        <Link
          href={ROUTES.products}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-600 transition-colors hover:text-brand-700"
        >
          Browse all products
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
    </motion.section>
  );
}
