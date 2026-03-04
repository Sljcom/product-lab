"use client";

import { useState, useRef, useCallback, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ShoppingCart,
  Check,
  ImageIcon,
  Package,
  ChevronDown,
} from "lucide-react";
import { useProducts } from "@/features/products/useProducts";
import { useCart } from "@/features/cart/useCart";
import { useDesign } from "./useDesign";
import { formatPrice } from "@/lib/utils";
import { getMinPrice } from "@/lib/product-utils";
import { toast } from "@/lib/useToast";
import type { PrintifyProduct } from "@/types/product";

interface AddDesignToMoreProps {
  currentProductId: string;
}

export function AddDesignToMore({ currentProductId }: AddDesignToMoreProps) {
  const designImageUrl = useDesign((s) => s.designImageUrl);
  const { data: allProducts } = useProducts();
  const addItem = useCart((s) => s.addItem);
  const cartItems = useCart((s) => s.items);
  const [addedIds, setAddedIds] = useState<Set<string>>(new Set());
  const [expanded, setExpanded] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  // Filter out current product and already-added products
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

  const handleAddToCart = useCallback(
    (product: PrintifyProduct) => {
      if (!designImageUrl) return;

      const enabledVariants = product.variants.filter((v) => v.is_enabled);
      const defaultVariant = enabledVariants[0];
      if (!defaultVariant) return;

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

      setAddedIds((prev) => new Set(prev).add(product.id));
      toast.success(`${product.title} added to cart`);
    },
    [designImageUrl, addItem]
  );

  // Don't render if no design or no other products
  if (!designImageUrl || otherProducts.length === 0) return null;

  // Check which products are already in the cart with this design
  const inCartIds = new Set(
    cartItems
      .filter((item) => item.design_url === designImageUrl)
      .map((item) => item.product_id)
  );

  const totalAddedCount = addedIds.size;

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="overflow-hidden"
    >
      <div className="rounded-xl border border-dashed border-brand-200 bg-gradient-to-r from-brand-50/50 to-accent-50/50 p-4 dark:border-brand-800 dark:from-brand-950/20 dark:to-accent-950/20">
        {/* Header — toggles section */}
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
                Add this design to more products
              </h4>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Create a matching set — same design, different products
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {totalAddedCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-600 px-1.5 text-[10px] font-bold text-white">
                +{totalAddedCount}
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

        {/* Expandable product row */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="relative mt-4">
                {/* Scroll arrows */}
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
                    const isAdded = addedIds.has(product.id) || inCartIds.has(product.id);
                    const minPrice = getMinPrice(product);

                    return (
                      <ProductMiniCard
                        key={product.id}
                        product={product}
                        minPrice={minPrice}
                        isAdded={isAdded}
                        onAdd={() => handleAddToCart(product)}
                      />
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

interface ProductMiniCardProps {
  product: PrintifyProduct;
  minPrice: number;
  isAdded: boolean;
  onAdd: () => void;
}

function ProductMiniCard({ product, minPrice, isAdded, onAdd }: ProductMiniCardProps) {
  const imageUrl = product.images[0]?.src;

  return (
    <div className="flex w-[140px] shrink-0 flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow dark:border-gray-700 dark:bg-gray-800">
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
      </div>

      {/* Info + action */}
      <div className="flex flex-1 flex-col gap-1.5 p-2.5">
        <p className="text-xs font-medium text-gray-900 line-clamp-1 dark:text-gray-100">
          {product.title}
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          From {formatPrice(minPrice)}
        </p>

        <button
          onClick={onAdd}
          disabled={isAdded}
          className={`mt-auto flex w-full items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-[11px] font-semibold transition-all ${
            isAdded
              ? "bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400"
              : "bg-brand-600 text-white shadow-sm hover:bg-brand-700 active:scale-[0.97]"
          }`}
        >
          {isAdded ? (
            <>
              <Check className="h-3 w-3" />
              Added
            </>
          ) : (
            <>
              <ShoppingCart className="h-3 w-3" />
              Add to Cart
            </>
          )}
        </button>
      </div>
    </div>
  );
}
