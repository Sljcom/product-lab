"use client";

import { useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  ShoppingCart,
  ArrowRight,
  Truck,
  Package,
  Palette,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/features/cart/useCart";
import { useFocusTrap } from "@/lib/useFocusTrap";
import { formatPrice } from "@/lib/utils";
import { ROUTES, FREE_SHIPPING_THRESHOLD } from "@/lib/constants";

interface AddToCartSuccessProps {
  open: boolean;
  onClose: () => void;
  productTitle: string;
  variantTitle: string;
  quantity: number;
  unitPrice: number;
  productImageUrl: string | null;
  designImageUrl: string;
}

export function AddToCartSuccess({
  open,
  onClose,
  productTitle,
  variantTitle,
  quantity,
  unitPrice,
  productImageUrl,
  designImageUrl,
}: AddToCartSuccessProps) {
  // Keyboard: Escape to close
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (!open) return;
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, handleKeyDown]);

  return (
    <AnimatePresence>
      {open && (
        <AddToCartSuccessContent
          onClose={onClose}
          productTitle={productTitle}
          variantTitle={variantTitle}
          quantity={quantity}
          unitPrice={unitPrice}
          productImageUrl={productImageUrl}
          designImageUrl={designImageUrl}
        />
      )}
    </AnimatePresence>
  );
}

interface AddToCartSuccessContentProps {
  onClose: () => void;
  productTitle: string;
  variantTitle: string;
  quantity: number;
  unitPrice: number;
  productImageUrl: string | null;
  designImageUrl: string;
}

function AddToCartSuccessContent({
  onClose,
  productTitle,
  variantTitle,
  quantity,
  unitPrice,
  productImageUrl,
  designImageUrl,
}: AddToCartSuccessContentProps) {
  const focusTrapRef = useFocusTrap<HTMLDivElement>(true);
  const totalItems = useCart((s) => s.totalItems());
  const totalPrice = useCart((s) => s.totalPrice());

  const itemTotal = unitPrice * quantity;
  const shippingRemaining = FREE_SHIPPING_THRESHOLD - totalPrice;
  const hasFreeShipping = shippingRemaining <= 0;

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center pt-[10vh] sm:items-center sm:pt-0">
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
      />

      {/* Modal */}
      <motion.div
        ref={focusTrapRef}
        className="relative z-10 mx-4 w-full max-w-md overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl dark:border-gray-700 dark:bg-gray-900"
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 20 }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        role="dialog"
        aria-modal="true"
        aria-label="Item added to cart"
      >
        {/* Success header */}
        <div className="flex items-center gap-3 border-b border-gray-100 bg-gradient-to-r from-green-50 to-emerald-50 px-5 py-3.5 dark:border-gray-800 dark:from-green-950/30 dark:to-emerald-950/30">
          <motion.div
            className="flex h-8 w-8 items-center justify-center rounded-full bg-green-500"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 20, delay: 0.15 }}
          >
            <Check className="h-4.5 w-4.5 text-white" strokeWidth={3} />
          </motion.div>
          <div>
            <p className="text-sm font-semibold text-green-800 dark:text-green-300">
              Added to cart
            </p>
            <p className="text-xs text-green-600 dark:text-green-400">
              {totalItems} {totalItems === 1 ? "item" : "items"} in your cart
            </p>
          </div>
        </div>

        {/* Product details */}
        <div className="px-5 py-4">
          <div className="flex gap-4">
            {/* Product + design image */}
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800">
              {productImageUrl ? (
                <Image
                  src={productImageUrl}
                  alt={productTitle}
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-gray-300 dark:text-gray-600">
                  <Package className="h-8 w-8" />
                </div>
              )}
              {/* Design thumbnail overlay */}
              <div className="absolute bottom-1 right-1 h-7 w-7 overflow-hidden rounded-md border-2 border-white bg-white shadow-sm dark:border-gray-700 dark:bg-gray-700">
                <Image
                  src={designImageUrl}
                  alt="Your design"
                  fill
                  className="object-contain"
                  sizes="28px"
                />
              </div>
            </div>

            {/* Info */}
            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-semibold text-gray-900 line-clamp-1 dark:text-gray-100">
                {productTitle}
              </h3>
              <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
                {variantTitle}
              </p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-sm font-bold text-gray-900 dark:text-gray-100">
                  {formatPrice(itemTotal)}
                </span>
                {quantity > 1 && (
                  <span className="text-xs text-gray-400 dark:text-gray-500">
                    {quantity} &times; {formatPrice(unitPrice)}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Free shipping progress */}
          <motion.div
            className="mt-4 rounded-lg border border-gray-100 bg-gray-50 p-3 dark:border-gray-800 dark:bg-gray-800/50"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {hasFreeShipping ? (
              <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                <Truck className="h-4 w-4 shrink-0" />
                <p className="text-xs font-medium">
                  You qualify for free shipping!
                </p>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 font-medium text-gray-600 dark:text-gray-400">
                    <Truck className="h-3.5 w-3.5" />
                    Add {formatPrice(shippingRemaining)} for free shipping
                  </span>
                  <span className="text-gray-400 dark:text-gray-500">
                    {formatPrice(totalPrice)} / {formatPrice(FREE_SHIPPING_THRESHOLD)}
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-600"
                    initial={{ width: 0 }}
                    animate={{
                      width: `${Math.min(100, (totalPrice / FREE_SHIPPING_THRESHOLD) * 100)}%`,
                    }}
                    transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
                  />
                </div>
              </div>
            )}
          </motion.div>

          {/* Cart total */}
          <div className="mt-3 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
            <span>Cart subtotal</span>
            <span className="font-semibold text-gray-900 dark:text-gray-100">
              {formatPrice(totalPrice)}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="border-t border-gray-100 px-5 py-4 dark:border-gray-800">
          <div className="flex flex-col gap-2.5">
            <Link href={ROUTES.cart} className="block">
              <Button size="lg" className="w-full gap-2">
                <ShoppingCart className="h-4 w-4" />
                View Cart & Checkout
              </Button>
            </Link>
            <button
              onClick={onClose}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition-all hover:bg-gray-50 active:scale-[0.98] dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
            >
              <Palette className="h-4 w-4" />
              Continue Designing
            </button>
          </div>

          {/* Subtle hint to add to more products */}
          <p className="mt-3 text-center text-[11px] text-gray-400 dark:text-gray-500">
            <button
              onClick={onClose}
              className="inline-flex items-center gap-1 text-brand-600 transition-colors hover:text-brand-700 hover:underline dark:text-brand-400 dark:hover:text-brand-300"
            >
              <ArrowRight className="h-3 w-3" />
              Add this design to more products
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
