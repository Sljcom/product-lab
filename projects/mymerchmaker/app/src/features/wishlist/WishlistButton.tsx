"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";
import clsx from "clsx";
import { useWishlist } from "@/features/wishlist/useWishlist";
import { toast } from "@/lib/useToast";

interface WishlistButtonProps {
  productId: string;
  size?: "sm" | "md";
  className?: string;
}

export function WishlistButton({ productId, size = "md", className }: WishlistButtonProps) {
  const toggleItem = useWishlist((s) => s.toggleItem);
  const isWishlisted = useWishlist((s) => s.isWishlisted)(productId);

  const iconSize = size === "sm" ? "h-4 w-4" : "h-5 w-5";
  const buttonSize = size === "sm" ? "p-1.5" : "p-2";

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        const wasWishlisted = isWishlisted;
        toggleItem(productId);
        toast.success(wasWishlisted ? "Removed from wishlist" : "Added to wishlist");
      }}
      className={clsx(
        "rounded-full transition-all",
        buttonSize,
        isWishlisted
          ? "bg-red-50 text-red-500 hover:bg-red-100 dark:bg-red-950/50 dark:text-red-400 dark:hover:bg-red-950"
          : "bg-white/90 text-gray-400 hover:bg-white hover:text-red-400 dark:bg-gray-800/90 dark:text-gray-500 dark:hover:bg-gray-800 dark:hover:text-red-400",
        "shadow-sm backdrop-blur-sm",
        className
      )}
      aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={isWishlisted ? "filled" : "outline"}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.5, opacity: 0 }}
          transition={{ duration: 0.15, ease: "easeOut" }}
        >
          <Heart
            className={clsx(iconSize, isWishlisted && "fill-current")}
          />
        </motion.div>
      </AnimatePresence>
    </button>
  );
}
