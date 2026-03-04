"use client";

import { useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Trash2 } from "lucide-react";
import { useWishlist } from "@/features/wishlist/useWishlist";
import { useProducts } from "@/features/products/useProducts";
import { ProductCard } from "@/features/products/ProductCard";
import { ProductGridSkeleton } from "@/components/skeletons/ProductGridSkeleton";
import { Skeleton } from "@/components/ui/Skeleton";
import { EmptyWishlistIllustration } from "@/components/illustrations/EmptyWishlistIllustration";
import { Button } from "@/components/ui/Button";
import { toast } from "@/lib/useToast";
import { ROUTES } from "@/lib/constants";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: {
    transition: { staggerChildren: 0.06 },
  },
};

export default function WishlistPage() {
  const wishlistItems = useWishlist((s) => s.items);
  const clearWishlist = useWishlist((s) => s.clear);
  const { data: allProducts, isLoading } = useProducts();

  const wishlisted = useMemo(() => {
    if (!allProducts) return [];
    const ids = new Set(wishlistItems.map((i) => i.productId));
    return allProducts.filter((p) => ids.has(p.id));
  }, [allProducts, wishlistItems]);

  if (wishlistItems.length === 0) {
    return (
      <motion.div
        className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6 lg:px-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <EmptyWishlistIllustration className="mx-auto h-40 w-48" />
        <h1 className="mt-4 text-2xl font-bold text-gray-900 dark:text-gray-100">
          Your wishlist is empty
        </h1>
        <p className="mt-2 text-gray-500 dark:text-gray-400">
          Save products you love by tapping the heart icon.
        </p>
        <Link href={ROUTES.products}>
          <Button className="mt-6">Browse Products</Button>
        </Link>
      </motion.div>
    );
  }

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Skeleton className="mb-8 h-8 w-48" />
        <ProductGridSkeleton />
      </div>
    );
  }

  return (
    <motion.div
      className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
      initial="hidden"
      animate="visible"
      variants={stagger}
    >
      <motion.div
        variants={fadeUp}
        transition={{ duration: 0.4 }}
        className="flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <Heart className="h-6 w-6 text-red-500" />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            My Wishlist ({wishlisted.length})
          </h1>
        </div>
        {wishlisted.length > 0 && (
          <button
            onClick={() => {
              clearWishlist();
              toast.info("Wishlist cleared");
            }}
            className="flex items-center gap-1.5 text-xs text-gray-400 transition-colors hover:text-red-500 dark:text-gray-500 dark:hover:text-red-400"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear all
          </button>
        )}
      </motion.div>

      <motion.div
        variants={fadeUp}
        transition={{ duration: 0.4 }}
        className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
      >
        {wishlisted.map((product) => (
          <motion.div
            key={product.id}
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
