"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageIcon, Minus, Plus, Trash2, Maximize2, Heart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/features/cart/useCart";
import { useWishlist } from "@/features/wishlist/useWishlist";
import { useFocusTrap } from "@/lib/useFocusTrap";
import { formatPrice } from "@/lib/utils";
import { toast } from "@/lib/useToast";
import type { CartItem as CartItemType } from "@/types/cart";

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const removeItem = useCart((s) => s.removeItem);
  const updateQuantity = useCart((s) => s.updateQuantity);
  const addToWishlist = useWishlist((s) => s.addItem);
  const isWishlisted = useWishlist((s) => s.isWishlisted);
  const [designPreviewOpen, setDesignPreviewOpen] = useState(false);
  const focusTrapRef = useFocusTrap<HTMLDivElement>(designPreviewOpen);
  const alreadyWishlisted = isWishlisted(item.product_id);

  return (
    <>
      <motion.div
        layout
        className="flex gap-4 rounded-lg border border-gray-200 bg-white p-4 transition-shadow hover:shadow-sm dark:border-gray-700 dark:bg-gray-800"
      >
        {/* Product image with design overlay thumbnail */}
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-700">
          {item.mockup_url ? (
            <Image
              src={item.mockup_url}
              alt={item.product_title}
              fill
              className="object-cover"
              sizes="80px"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-gray-300">
              <ImageIcon className="h-6 w-6" />
            </div>
          )}

          {/* Design thumbnail badge — overlaid on bottom-right of product image */}
          {item.design_url && (
            <button
              onClick={() => setDesignPreviewOpen(true)}
              className="group/design absolute -bottom-0.5 -right-0.5 h-9 w-9 overflow-hidden rounded-md border-2 border-white bg-gray-50 shadow-md transition-transform hover:scale-110 dark:border-gray-700 dark:bg-gray-600"
              aria-label="View your design"
              title="View your design"
            >
              <Image
                src={item.design_url}
                alt="Your design"
                fill
                className="object-contain"
                sizes="36px"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover/design:bg-black/20">
                <Maximize2 className="h-3 w-3 text-white opacity-0 drop-shadow-sm transition-opacity group-hover/design:opacity-100" />
              </div>
            </button>
          )}
        </div>

        <div className="flex flex-1 flex-col gap-1">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">{item.product_title}</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400">{item.variant_title}</p>
          <p className="text-sm font-medium text-brand-600">
            {formatPrice(item.unit_price * item.quantity)}
          </p>

          <div className="mt-auto flex items-center gap-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                className="flex h-7 w-7 items-center justify-center rounded border border-gray-300 text-sm transition-colors hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-700"
                aria-label="Decrease quantity"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-6 text-center text-sm">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.id, Math.min(99, item.quantity + 1))}
                className="flex h-7 w-7 items-center justify-center rounded border border-gray-300 text-sm transition-colors hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-700"
                aria-label="Increase quantity"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="ml-auto flex items-center gap-3">
              <button
                onClick={() => {
                  addToWishlist(item.product_id);
                  removeItem(item.id);
                  toast.success(
                    alreadyWishlisted
                      ? `${item.product_title} removed — already in wishlist`
                      : `${item.product_title} saved to wishlist`
                  );
                }}
                className="inline-flex items-center gap-1 text-xs text-gray-400 transition-colors hover:text-red-500 dark:text-gray-500 dark:hover:text-red-400"
                aria-label="Save for later"
              >
                <Heart className="h-3.5 w-3.5" />
                Save for later
              </button>
              <span className="h-3 w-px bg-gray-200 dark:bg-gray-700" aria-hidden="true" />
              <button
                onClick={() => {
                  removeItem(item.id);
                  toast.info(`${item.product_title} removed`);
                }}
                className="inline-flex items-center gap-1 text-xs text-red-500 transition-colors hover:text-red-700"
                aria-label="Remove item"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Remove
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Design preview modal */}
      <AnimatePresence>
        {designPreviewOpen && item.design_url && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={() => setDesignPreviewOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={`Design preview for ${item.product_title}`}
          >
            <motion.div
              ref={focusTrapRef}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="relative max-h-[80vh] max-w-lg overflow-hidden rounded-2xl bg-white p-2 shadow-2xl dark:bg-gray-800"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="mb-2 flex items-center justify-between px-2 pt-1">
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">Your Design</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{item.product_title}</p>
                </div>
                <button
                  onClick={() => setDesignPreviewOpen(false)}
                  className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-700 dark:hover:text-gray-300"
                  aria-label="Close preview"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              {/* Design + Product side by side */}
              <div className="grid grid-cols-2 gap-2">
                {/* Design */}
                <div className="overflow-hidden rounded-xl bg-gray-50 p-3 dark:bg-gray-700/50">
                  <div className="relative aspect-square">
                    <Image
                      src={item.design_url}
                      alt="Your custom design"
                      fill
                      className="object-contain"
                      sizes="(max-width: 512px) 45vw, 240px"
                    />
                  </div>
                  <p className="mt-2 text-center text-[11px] font-medium uppercase tracking-wide text-gray-400">
                    Design
                  </p>
                </div>

                {/* Product mockup */}
                {item.mockup_url && (
                  <div className="overflow-hidden rounded-xl bg-gray-50 p-3 dark:bg-gray-700/50">
                    <div className="relative aspect-square">
                      <Image
                        src={item.mockup_url}
                        alt={item.product_title}
                        fill
                        className="object-cover rounded-lg"
                        sizes="(max-width: 512px) 45vw, 240px"
                      />
                    </div>
                    <p className="mt-2 text-center text-[11px] font-medium uppercase tracking-wide text-gray-400">
                      Product
                    </p>
                  </div>
                )}
              </div>

              {/* Details */}
              <div className="mt-2 flex items-center justify-between rounded-xl bg-gray-50 px-3 py-2 dark:bg-gray-700/50">
                <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                  <span className="font-medium text-gray-700 dark:text-gray-300">{item.variant_title}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>Qty: {item.quantity}</span>
                </div>
                <span className="text-sm font-semibold text-brand-600">
                  {formatPrice(item.unit_price * item.quantity)}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
