"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { ImageIcon, Eye } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { ProductQuickView } from "@/features/products/ProductQuickView";
import { WishlistButton } from "@/features/wishlist/WishlistButton";
import { ROUTES } from "@/lib/constants";
import { formatPrice } from "@/lib/utils";
import { getUniqueOptions } from "@/lib/product-utils";
import { resolveColor, isLightColor } from "@/lib/colors";
import type { PrintifyProduct } from "@/types/product";

/** Max color swatches to show on a card before "+N" overflow */
const MAX_CARD_SWATCHES = 5;

interface ProductCardProps {
  product: PrintifyProduct;
}

export function ProductCard({ product }: ProductCardProps) {
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [quickViewKey, setQuickViewKey] = useState(0);

  const enabledVariants = useMemo(
    () => product.variants.filter((v) => v.is_enabled),
    [product.variants]
  );
  const enabledPrices = enabledVariants.map((v) => v.price);
  const minPrice = enabledPrices.length > 0 ? Math.min(...enabledPrices) : 0;
  const imageUrl = product.images[0]?.src;
  const hoverImageUrl = product.images[1]?.src;

  // Resolve colors that have valid hex representations
  const colorSwatches = useMemo(() => {
    const colorNames = getUniqueOptions(enabledVariants, "color");
    const resolved: Array<{ name: string; hex: string; light: boolean }> = [];
    for (const name of colorNames) {
      const hex = resolveColor(name);
      if (hex) resolved.push({ name, hex, light: isLightColor(hex) });
    }
    return resolved;
  }, [enabledVariants]);

  return (
    <>
      <Card hover className="group relative overflow-hidden p-0">
        <Link href={ROUTES.product(product.id)}>
          <div className="relative aspect-square overflow-hidden bg-gray-100 dark:bg-gray-800">
            {imageUrl ? (
              <>
                {/* Primary image — scales up slightly on hover */}
                <Image
                  src={imageUrl}
                  alt={product.title}
                  fill
                  className={`object-cover transition-all duration-500 ease-out ${
                    hoverImageUrl
                      ? "group-hover:scale-105 group-hover:opacity-0"
                      : "group-hover:scale-105"
                  }`}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
                {/* Secondary image — crossfades in on hover (only if product has 2+ images) */}
                {hoverImageUrl && (
                  <Image
                    src={hoverImageUrl}
                    alt={`${product.title} — alternate view`}
                    fill
                    className="object-cover opacity-0 transition-all duration-500 ease-out group-hover:scale-105 group-hover:opacity-100"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                )}
              </>
            ) : (
              <div className="flex h-full items-center justify-center text-gray-300">
                <ImageIcon className="h-10 w-10" />
              </div>
            )}

            {/* Multi-image indicator dots — bottom-left, visible only when 2+ images */}
            {hoverImageUrl && (
              <div className="pointer-events-none absolute bottom-2 left-2 z-10 flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-white/90 shadow-sm transition-all duration-500 group-hover:bg-white/40" />
                <span className="h-1.5 w-1.5 rounded-full bg-white/40 shadow-sm transition-all duration-500 group-hover:bg-white/90" />
                {product.images.length > 2 && (
                  <span className="h-1.5 w-1.5 rounded-full bg-white/30 shadow-sm" />
                )}
              </div>
            )}

            {/* Wishlist heart — top-right corner */}
            <div className="absolute right-2 top-2 opacity-0 transition-opacity group-hover:opacity-100">
              <WishlistButton productId={product.id} size="sm" />
            </div>

            {/* Quick view button — centered in image area, appears on hover */}
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setQuickViewKey((k) => k + 1);
                setQuickViewOpen(true);
              }}
              className="absolute bottom-3 left-1/2 z-10 -translate-x-1/2 translate-y-2 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-medium text-gray-700 opacity-0 shadow-lg backdrop-blur-sm transition-all group-hover:translate-y-0 group-hover:opacity-100 hover:bg-white hover:text-gray-900 dark:bg-gray-800/95 dark:text-gray-200 dark:hover:bg-gray-700"
              aria-label={`Quick view ${product.title}`}
            >
              <span className="flex items-center gap-1.5">
                <Eye className="h-3.5 w-3.5" />
                Quick View
              </span>
            </button>
          </div>
          <div className="p-4">
            <h3 className="text-sm font-semibold text-gray-900 line-clamp-1 dark:text-gray-100">{product.title}</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">From {formatPrice(minPrice)}</p>
            {/* Color swatch strip — compact color preview */}
            {colorSwatches.length > 0 && (
              <div className="mt-2 flex items-center gap-1">
                {colorSwatches.slice(0, MAX_CARD_SWATCHES).map((swatch) => (
                  <span
                    key={swatch.name}
                    className={`inline-block h-3.5 w-3.5 rounded-full ${
                      swatch.light ? "ring-1 ring-gray-300 dark:ring-gray-600" : ""
                    }`}
                    style={{ backgroundColor: swatch.hex }}
                    title={swatch.name}
                  />
                ))}
                {colorSwatches.length > MAX_CARD_SWATCHES && (
                  <span className="text-[10px] font-medium text-gray-400 dark:text-gray-500">
                    +{colorSwatches.length - MAX_CARD_SWATCHES}
                  </span>
                )}
              </div>
            )}
          </div>
        </Link>

      </Card>

      <ProductQuickView
        key={quickViewKey}
        product={product}
        open={quickViewOpen}
        onClose={() => setQuickViewOpen(false)}
      />
    </>
  );
}
