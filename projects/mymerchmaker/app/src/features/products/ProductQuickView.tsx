"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ImageIcon,
  Truck,
  Shield,
} from "lucide-react";
import clsx from "clsx";
import { Button } from "@/components/ui/Button";
import { WishlistButton } from "@/features/wishlist/WishlistButton";
import { SizeGuide } from "@/features/design/SizeGuide";
import { ColorSwatchList } from "@/components/ColorSwatchList";
import { formatPrice } from "@/lib/utils";
import { useFocusTrap } from "@/lib/useFocusTrap";
import { ROUTES } from "@/lib/constants";
import { getUniqueOptions, stripHtml } from "@/lib/product-utils";
import type { PrintifyProduct } from "@/types/product";

interface ProductQuickViewProps {
  product: PrintifyProduct;
  open: boolean;
  onClose: () => void;
}

export function ProductQuickView({ product, open, onClose }: ProductQuickViewProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const focusTrapRef = useFocusTrap<HTMLDivElement>(open);

  // Escape key and scroll lock
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (open) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, handleKeyDown]);

  const enabledVariants = product.variants.filter((v) => v.is_enabled);
  const prices = enabledVariants.map((v) => v.price);
  const minPrice = prices.length > 0 ? Math.min(...prices) : 0;
  const maxPrice = prices.length > 0 ? Math.max(...prices) : 0;

  // Extract unique size and color options
  const sizes = getUniqueOptions(enabledVariants, "size");
  const colors = getUniqueOptions(enabledVariants, "color");

  const images = product.images.length > 0 ? product.images : [];
  const currentImage = images[currentImageIndex]?.src;

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            ref={focusTrapRef}
            className="relative z-10 w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-gray-900"
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            role="dialog"
            aria-modal="true"
            aria-label={`Quick view: ${product.title}`}
          >
            {/* Top-right actions: wishlist + close */}
            <div className="absolute right-3 top-3 z-20 flex items-center gap-1.5">
              <WishlistButton productId={product.id} size="sm" />
              <button
                onClick={onClose}
                className="rounded-full bg-white/90 p-1.5 text-gray-500 shadow-sm backdrop-blur-sm transition-colors hover:bg-white hover:text-gray-700 dark:bg-gray-800/90 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-200"
                aria-label="Close quick view"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Left: Image gallery */}
              <div className="relative aspect-square bg-gray-50 md:aspect-auto md:min-h-[420px] dark:bg-gray-800">
                {currentImage ? (
                  <Image
                    src={currentImage}
                    alt={product.title}
                    fill
                    className="object-contain p-6"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-gray-300">
                    <ImageIcon className="h-16 w-16" />
                  </div>
                )}

                {/* Image navigation arrows */}
                {images.length > 1 && (
                  <>
                    <button
                      onClick={handlePrevImage}
                      className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-1.5 text-gray-600 shadow-sm backdrop-blur-sm transition-colors hover:bg-white hover:text-gray-900 dark:bg-gray-800/90 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      onClick={handleNextImage}
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-1.5 text-gray-600 shadow-sm backdrop-blur-sm transition-colors hover:bg-white hover:text-gray-900 dark:bg-gray-800/90 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"
                      aria-label="Next image"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}

                {/* Image dots */}
                {images.length > 1 && (
                  <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
                    {images.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentImageIndex(idx)}
                        className={clsx(
                          "h-1.5 rounded-full transition-all",
                          idx === currentImageIndex
                            ? "w-4 bg-brand-600"
                            : "w-1.5 bg-gray-300 hover:bg-gray-400 dark:bg-gray-600 dark:hover:bg-gray-500"
                        )}
                        aria-label={`View image ${idx + 1}`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Right: Product details */}
              <div className="flex flex-col p-6 md:max-h-[520px] md:overflow-y-auto">
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-gray-900 sm:text-2xl dark:text-gray-100">
                    {product.title}
                  </h2>

                  {/* Price */}
                  <div className="mt-2 flex items-baseline gap-2">
                    {minPrice === maxPrice ? (
                      <span className="text-2xl font-bold text-brand-600">
                        {formatPrice(minPrice)}
                      </span>
                    ) : (
                      <>
                        <span className="text-2xl font-bold text-brand-600">
                          {formatPrice(minPrice)}
                        </span>
                        <span className="text-sm text-gray-400">
                          – {formatPrice(maxPrice)}
                        </span>
                      </>
                    )}
                  </div>

                  {/* Description */}
                  {product.description && (
                    <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                      {stripHtml(product.description)}
                    </p>
                  )}

                  {/* Sizes */}
                  {sizes.length > 0 && (
                    <div className="mt-5">
                      <div className="mb-2 flex items-center gap-3">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                          Available Sizes
                        </h3>
                        <SizeGuide productTitle={product.title} />
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {sizes.map((size) => (
                          <span
                            key={size}
                            className="rounded-md border border-gray-200 bg-gray-50 px-2.5 py-1 text-xs font-medium text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300"
                          >
                            {size}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Colors */}
                  {colors.length > 0 && (
                    <div className="mt-4">
                      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Available Colors ({colors.length})
                      </h3>
                      <ColorSwatchList colors={colors} maxVisible={12} size="sm" />
                    </div>
                  )}

                  {/* Trust badges */}
                  <div className="mt-5 flex flex-wrap gap-3 border-t border-gray-100 pt-4 dark:border-gray-800">
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                      <Truck className="h-3.5 w-3.5 text-green-500" />
                      Free shipping on $50+
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                      <Shield className="h-3.5 w-3.5 text-blue-500" />
                      Quality guaranteed
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                      <Sparkles className="h-3.5 w-3.5 text-accent-500" />
                      AI design tools
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <div className="mt-6 flex flex-col gap-2 border-t border-gray-100 pt-5 dark:border-gray-800">
                  <Link href={ROUTES.create(product.id)} onClick={onClose}>
                    <Button size="lg" className="w-full">
                      <Sparkles className="h-4 w-4" />
                      Customize This Product
                    </Button>
                  </Link>
                  <Link
                    href={ROUTES.product(product.id)}
                    onClick={onClose}
                    className="text-center text-sm font-medium text-brand-600 transition-colors hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300"
                  >
                    View full details
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

