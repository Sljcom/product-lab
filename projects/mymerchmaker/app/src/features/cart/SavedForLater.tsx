"use client";

import { useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, Sparkles, ImageIcon, X } from "lucide-react";
import { useWishlist } from "@/features/wishlist/useWishlist";
import { useProducts } from "@/features/products/useProducts";
import { formatPrice } from "@/lib/utils";
import { toast } from "@/lib/useToast";
import { ROUTES } from "@/lib/constants";
import { getMinPrice } from "@/lib/product-utils";
import type { PrintifyProduct } from "@/types/product";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

interface SavedItemCardProps {
  product: PrintifyProduct;
  onRemove: () => void;
}

function SavedItemCard({ product, onRemove }: SavedItemCardProps) {
  const imageUrl = product.images[0]?.src;
  const minPrice = getMinPrice(product);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className="group relative flex gap-3 rounded-lg border border-gray-200 bg-white p-3 transition-shadow hover:shadow-sm dark:border-gray-700 dark:bg-gray-800"
    >
      {/* Product thumbnail */}
      <Link
        href={ROUTES.product(product.id)}
        className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-700"
      >
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={product.title}
            fill
            className="object-cover transition-transform group-hover:scale-105"
            sizes="64px"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-gray-300">
            <ImageIcon className="h-5 w-5" />
          </div>
        )}
      </Link>

      {/* Info */}
      <div className="flex min-w-0 flex-1 flex-col">
        <Link
          href={ROUTES.product(product.id)}
          className="truncate text-sm font-medium text-gray-900 transition-colors hover:text-brand-600 dark:text-gray-100 dark:hover:text-brand-400"
        >
          {product.title}
        </Link>
        <p className="mt-0.5 text-xs font-medium text-brand-600">
          From {formatPrice(minPrice)}
        </p>
        <div className="mt-auto flex items-center gap-2 pt-1">
          <Link
            href={ROUTES.create(product.id)}
            className="inline-flex items-center gap-1 text-xs font-medium text-brand-600 transition-colors hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300"
          >
            <Sparkles className="h-3 w-3" />
            Customize
          </Link>
        </div>
      </div>

      {/* Remove from saved */}
      <button
        onClick={onRemove}
        className="absolute right-2 top-2 rounded-md p-1 text-gray-300 opacity-0 transition-all hover:bg-gray-100 hover:text-gray-500 group-hover:opacity-100 dark:text-gray-600 dark:hover:bg-gray-700 dark:hover:text-gray-400"
        aria-label={`Remove ${product.title} from saved`}
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </motion.div>
  );
}

export function SavedForLater() {
  const wishlistItems = useWishlist((s) => s.items);
  const removeFromWishlist = useWishlist((s) => s.removeItem);
  const { data: allProducts } = useProducts();

  const savedProducts = useMemo(() => {
    if (!allProducts || wishlistItems.length === 0) return [];
    const ids = new Set(wishlistItems.map((i) => i.productId));
    return allProducts.filter((p) => ids.has(p.id));
  }, [allProducts, wishlistItems]);

  if (savedProducts.length === 0) return null;

  return (
    <motion.div
      variants={fadeUp}
      transition={{ duration: 0.4 }}
      className="mt-10 border-t border-gray-200 pt-8 dark:border-gray-700"
    >
      <div className="mb-4 flex items-center gap-2">
        <Heart className="h-4.5 w-4.5 text-red-400" />
        <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">
          Saved for Later ({savedProducts.length})
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {savedProducts.slice(0, 6).map((product) => (
          <SavedItemCard
            key={product.id}
            product={product}
            onRemove={() => {
              removeFromWishlist(product.id);
              toast.info(`${product.title} removed from saved`);
            }}
          />
        ))}
      </div>

      {savedProducts.length > 6 && (
        <Link
          href={ROUTES.wishlist}
          className="mt-3 inline-flex text-sm font-medium text-brand-600 transition-colors hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300"
        >
          View all {savedProducts.length} saved items
        </Link>
      )}
    </motion.div>
  );
}
