"use client";

import { useState, useRef, useCallback, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ShoppingCart,
  Check,
  ImageIcon,
  Package,
  ChevronDown,
  Percent,
  X,
  Sparkles,
} from "lucide-react";
import { useProducts } from "@/features/products/useProducts";
import { useCart } from "@/features/cart/useCart";
import { useDesign } from "./useDesign";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";
import { getMinPrice } from "@/lib/product-utils";
import { toast } from "@/lib/useToast";
import { ROUTES } from "@/lib/constants";
import type { PrintifyProduct } from "@/types/product";

/**
 * Bundle discount tiers:
 *  - 3+ distinct products with the same design = 10% off the bundle
 *  - 5+ distinct products with the same design = 15% off the bundle
 */
export const BUNDLE_TIERS = [
  { minProducts: 3, discountPercent: 10, label: "Bundle 3+" },
  { minProducts: 5, discountPercent: 15, label: "Bundle 5+" },
] as const;

/** Compute the bundle discount % for a given product count. */
export function getBundleDiscount(productCount: number): number {
  for (let i = BUNDLE_TIERS.length - 1; i >= 0; i--) {
    const tier = BUNDLE_TIERS[i];
    if (tier && productCount >= tier.minProducts) return tier.discountPercent;
  }
  return 0;
}

interface BundleBuilderProps {
  currentProductId: string;
}

export function BundleBuilder({ currentProductId }: BundleBuilderProps) {
  const designImageUrl = useDesign((s) => s.designImageUrl);
  const { data: allProducts } = useProducts();
  const addItem = useCart((s) => s.addItem);
  const cartItems = useCart((s) => s.items);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [expanded, setExpanded] = useState(false);
  const [bundleAdded, setBundleAdded] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const otherProducts = useMemo(() => {
    if (!allProducts) return [];
    return allProducts.filter((p) => p.id !== currentProductId);
  }, [allProducts, currentProductId]);

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 2);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 2);
  }, []);

  const scroll = useCallback((direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: direction === "left" ? -220 : 220, behavior: "smooth" });
  }, []);

  const toggleProduct = useCallback((productId: string) => {
    setBundleAdded(false);
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(productId)) {
        next.delete(productId);
      } else {
        next.add(productId);
      }
      return next;
    });
  }, []);

  // +1 for the current product
  const totalBundleProducts = selectedIds.size + 1;
  const discountPercent = getBundleDiscount(totalBundleProducts);
  const nextTier = BUNDLE_TIERS.find((t) => totalBundleProducts < t.minProducts);

  // Calculate bundle pricing
  const bundlePricing = useMemo(() => {
    if (!allProducts) return { subtotal: 0, discount: 0, total: 0 };

    let subtotal = 0;
    for (const id of selectedIds) {
      const product = allProducts.find((p) => p.id === id);
      if (product) {
        subtotal += getMinPrice(product);
      }
    }

    const discount = discountPercent > 0 ? Math.round((subtotal * discountPercent) / 100) : 0;
    return { subtotal, discount, total: subtotal - discount };
  }, [allProducts, selectedIds, discountPercent]);

  // Already in cart with this design
  const inCartIds = useMemo(() => {
    if (!designImageUrl) return new Set<string>();
    return new Set(
      cartItems
        .filter((item) => item.design_url === designImageUrl)
        .map((item) => item.product_id)
    );
  }, [cartItems, designImageUrl]);

  const handleAddBundle = useCallback(() => {
    if (!designImageUrl || !allProducts || selectedIds.size === 0) return;

    let addedCount = 0;
    for (const productId of selectedIds) {
      // Skip if already in cart with this design
      if (inCartIds.has(productId)) continue;

      const product = allProducts.find((p) => p.id === productId);
      if (!product) continue;

      const enabledVariants = product.variants.filter((v) => v.is_enabled);
      const defaultVariant = enabledVariants[0];
      if (!defaultVariant) continue;

      addItem({
        id: crypto.randomUUID(),
        product_id: product.id,
        variant_id: defaultVariant.id,
        design_id: "",
        product_title: product.title,
        variant_title: defaultVariant.title,
        quantity: 1,
        unit_price: defaultVariant.price,
        mockup_url: product.images[0]?.src ?? "",
        design_url: designImageUrl,
      });
      addedCount++;
    }

    if (addedCount > 0) {
      setBundleAdded(true);
      const savings = bundlePricing.discount > 0 ? ` (save ${formatPrice(bundlePricing.discount)})` : "";
      toast.success(`${addedCount} ${addedCount === 1 ? "product" : "products"} added to cart${savings}`);
    }
  }, [designImageUrl, allProducts, selectedIds, inCartIds, addItem, bundlePricing.discount]);

  // Don't render if no design or no other products
  if (!designImageUrl || otherProducts.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="overflow-hidden"
    >
      <div className="rounded-xl border border-dashed border-brand-200 bg-gradient-to-r from-brand-50/50 to-accent-50/50 p-4 dark:border-brand-800 dark:from-brand-950/20 dark:to-accent-950/20">
        {/* Header */}
        <button
          onClick={() => setExpanded((e) => !e)}
          className="flex w-full items-center justify-between gap-2 text-left"
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-100 text-brand-600 dark:bg-brand-900/50 dark:text-brand-400">
              <Package className="h-4 w-4" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                Create a Matching Set
              </h4>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Same design on multiple products
                {BUNDLE_TIERS[0] && (
                  <span className="ml-1 font-medium text-brand-600 dark:text-brand-400">
                    — save up to {BUNDLE_TIERS[BUNDLE_TIERS.length - 1]?.discountPercent ?? 15}% on bundles
                  </span>
                )}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {selectedIds.size > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-600 px-1.5 text-[10px] font-bold text-white">
                {selectedIds.size}
              </span>
            )}
            <motion.div
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown className="h-4 w-4 text-gray-400" />
            </motion.div>
          </div>
        </button>

        {/* Expandable content */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              {/* Discount tier progress */}
              <div className="mt-4 rounded-lg border border-gray-100 bg-white p-3 dark:border-gray-800 dark:bg-gray-800/50">
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 font-medium text-gray-600 dark:text-gray-400">
                    <Percent className="h-3.5 w-3.5" />
                    Bundle discount
                  </span>
                  {discountPercent > 0 ? (
                    <span className="font-semibold text-green-600 dark:text-green-400">
                      {discountPercent}% off applied
                    </span>
                  ) : nextTier ? (
                    <span className="text-gray-400 dark:text-gray-500">
                      Add {nextTier.minProducts - totalBundleProducts} more for {nextTier.discountPercent}% off
                    </span>
                  ) : null}
                </div>

                {/* Tier indicators */}
                <div className="mt-2 flex items-center gap-1.5">
                  {BUNDLE_TIERS.map((tier) => {
                    const reached = totalBundleProducts >= tier.minProducts;
                    return (
                      <div key={tier.minProducts} className="flex flex-1 flex-col items-center gap-1">
                        <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-700">
                          <motion.div
                            className={`absolute inset-y-0 left-0 rounded-full ${
                              reached
                                ? "bg-green-500"
                                : "bg-brand-300 dark:bg-brand-700"
                            }`}
                            initial={{ width: 0 }}
                            animate={{
                              width: reached
                                ? "100%"
                                : `${Math.min(100, (totalBundleProducts / tier.minProducts) * 100)}%`,
                            }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                          />
                        </div>
                        <span
                          className={`text-[10px] font-medium ${
                            reached
                              ? "text-green-600 dark:text-green-400"
                              : "text-gray-400 dark:text-gray-500"
                          }`}
                        >
                          {tier.minProducts}+ = {tier.discountPercent}% off
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Product selection carousel */}
              <div className="relative mt-3">
                {canScrollLeft && (
                  <button
                    onClick={() => scroll("left")}
                    className="absolute -left-1 top-1/2 z-10 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm transition-all hover:bg-gray-50 hover:shadow dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700"
                    aria-label="Scroll left"
                  >
                    <ChevronLeft className="h-3.5 w-3.5 text-gray-600 dark:text-gray-300" />
                  </button>
                )}
                {canScrollRight && (
                  <button
                    onClick={() => scroll("right")}
                    className="absolute -right-1 top-1/2 z-10 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm transition-all hover:bg-gray-50 hover:shadow dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700"
                    aria-label="Scroll right"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-gray-600 dark:text-gray-300" />
                  </button>
                )}

                <div
                  ref={scrollRef}
                  onScroll={updateScrollState}
                  onLoad={updateScrollState}
                  className="scrollbar-hide flex gap-3 overflow-x-auto px-0.5 py-1"
                >
                  {otherProducts.map((product) => {
                    const isSelected = selectedIds.has(product.id);
                    const isInCart = inCartIds.has(product.id);
                    const minPrice = getMinPrice(product);

                    return (
                      <BundleProductCard
                        key={product.id}
                        product={product}
                        minPrice={minPrice}
                        isSelected={isSelected}
                        isInCart={isInCart}
                        onToggle={() => toggleProduct(product.id)}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Selected items summary + add bundle */}
              <AnimatePresence>
                {selectedIds.size > 0 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-3 rounded-lg border border-gray-100 bg-white p-3 dark:border-gray-800 dark:bg-gray-800/50">
                      {/* Selected product chips */}
                      <div className="mb-3 flex flex-wrap gap-1.5">
                        {Array.from(selectedIds).map((id) => {
                          const product = otherProducts.find((p) => p.id === id);
                          if (!product) return null;
                          return (
                            <span
                              key={id}
                              className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-medium text-brand-700 dark:bg-brand-950/50 dark:text-brand-300"
                            >
                              {product.title}
                              <button
                                onClick={() => toggleProduct(id)}
                                className="ml-0.5 rounded-full p-0.5 text-brand-400 transition-colors hover:bg-brand-100 hover:text-brand-600 dark:hover:bg-brand-900 dark:hover:text-brand-200"
                                aria-label={`Remove ${product.title}`}
                              >
                                <X className="h-2.5 w-2.5" />
                              </button>
                            </span>
                          );
                        })}
                      </div>

                      {/* Pricing breakdown */}
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center justify-between text-gray-500 dark:text-gray-400">
                          <span>{selectedIds.size} additional {selectedIds.size === 1 ? "product" : "products"}</span>
                          <span>{formatPrice(bundlePricing.subtotal)}</span>
                        </div>
                        {bundlePricing.discount > 0 && (
                          <motion.div
                            className="flex items-center justify-between font-medium text-green-600 dark:text-green-400"
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                          >
                            <span className="flex items-center gap-1">
                              <Sparkles className="h-3 w-3" />
                              Bundle discount ({discountPercent}%)
                            </span>
                            <span>-{formatPrice(bundlePricing.discount)}</span>
                          </motion.div>
                        )}
                        <div className="flex items-center justify-between border-t border-gray-100 pt-1 font-semibold text-gray-900 dark:border-gray-700 dark:text-gray-100">
                          <span>Bundle total</span>
                          <span>{formatPrice(bundlePricing.total)}</span>
                        </div>
                      </div>

                      {/* Add bundle to cart */}
                      <div className="mt-3">
                        {bundleAdded ? (
                          <Link href={ROUTES.cart}>
                            <Button size="sm" className="w-full gap-2">
                              <ShoppingCart className="h-3.5 w-3.5" />
                              View Cart & Checkout
                            </Button>
                          </Link>
                        ) : (
                          <Button
                            size="sm"
                            onClick={handleAddBundle}
                            className="w-full gap-2"
                          >
                            <ShoppingCart className="h-3.5 w-3.5" />
                            Add Bundle to Cart
                            {bundlePricing.discount > 0 && (
                              <span className="rounded-full bg-white/20 px-1.5 py-0.5 text-[10px]">
                                Save {formatPrice(bundlePricing.discount)}
                              </span>
                            )}
                          </Button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

interface BundleProductCardProps {
  product: PrintifyProduct;
  minPrice: number;
  isSelected: boolean;
  isInCart: boolean;
  onToggle: () => void;
}

function BundleProductCard({ product, minPrice, isSelected, isInCart, onToggle }: BundleProductCardProps) {
  const imageUrl = product.images[0]?.src;

  return (
    <button
      onClick={onToggle}
      disabled={isInCart}
      className={`flex w-[140px] shrink-0 flex-col overflow-hidden rounded-lg border-2 bg-white shadow-sm transition-all ${
        isSelected
          ? "border-brand-500 shadow-brand-100 ring-1 ring-brand-200 dark:border-brand-400 dark:shadow-brand-900/20 dark:ring-brand-800"
          : isInCart
            ? "border-gray-200 opacity-50 dark:border-gray-700"
            : "border-gray-200 hover:border-gray-300 hover:shadow dark:border-gray-700 dark:bg-gray-800 dark:hover:border-gray-600"
      }`}
      aria-pressed={isSelected}
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-gray-100 dark:bg-gray-700">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={product.title}
            fill
            className="object-cover"
            sizes="140px"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-gray-300 dark:text-gray-500">
            <ImageIcon className="h-8 w-8" />
          </div>
        )}

        {/* Selection indicator */}
        {isSelected && (
          <motion.div
            className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-brand-600 shadow-sm"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 20 }}
          >
            <Check className="h-3 w-3 text-white" strokeWidth={3} />
          </motion.div>
        )}

        {/* Already in cart badge */}
        {isInCart && (
          <div className="absolute inset-x-0 bottom-0 bg-green-600/90 px-2 py-1 text-center text-[10px] font-semibold text-white">
            In cart
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-0.5 p-2.5 text-left">
        <p className="text-xs font-medium text-gray-900 line-clamp-1 dark:text-gray-100">
          {product.title}
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          From {formatPrice(minPrice)}
        </p>
      </div>
    </button>
  );
}
