"use client";

import { useState, useMemo, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Truck,
  Shield,
  Printer,
  ImageIcon,
  ArrowLeft,
  Share2,
  Link2,
  Check,
  Package,
  Ruler,
  Palette,
  X,
  Minus,
  Plus,
  Search,
  Star,
} from "lucide-react";
import { useProduct, useProducts } from "@/features/products/useProducts";
import { useRecentlyViewed } from "@/features/products/useRecentlyViewed";
import { WishlistButton } from "@/features/wishlist/WishlistButton";
import { SizeGuide } from "@/features/design/SizeGuide";
import { ProductCard } from "@/features/products/ProductCard";
import { ProductReviews } from "@/features/products/ProductReviews";
import { RecentlyViewed } from "@/features/products/RecentlyViewed";
import { ColorSwatchList } from "@/components/ColorSwatchList";
import { SanitizedHtml } from "@/components/SanitizedHtml";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { EstimatedDelivery } from "@/components/EstimatedDelivery";
import {
  TwitterXIcon,
  FacebookIcon,
  WhatsAppIcon,
} from "@/components/SocialIcons";
import { formatPrice } from "@/lib/utils";
import { toast } from "@/lib/useToast";
import { useFocusTrap } from "@/lib/useFocusTrap";
import { ROUTES, APP_NAME, FREE_SHIPPING_THRESHOLD } from "@/lib/constants";
import { getUniqueOptions, stripHtml } from "@/lib/product-utils";
import type { PrintifyProduct } from "@/types/product";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

interface ProductDetailClientProps {
  productId: string;
}

export function ProductDetailClient({ productId }: ProductDetailClientProps) {
  const { data: product, isLoading, error } = useProduct(productId);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const ctaRef = useRef<HTMLDivElement>(null);

  // Track product view for recently-viewed carousel
  const trackView = useRecentlyViewed((s) => s.trackView);
  useEffect(() => {
    if (!product) return;
    const enabledPrices = product.variants.filter((v) => v.is_enabled).map((v) => v.price);
    trackView({
      productId: product.id,
      title: product.title,
      imageUrl: product.images[0]?.src ?? "",
      minPrice: enabledPrices.length > 0 ? Math.min(...enabledPrices) : 0,
    });
  }, [product, trackView]);

  // Sticky bar: show when the main CTA button scrolls out of view
  useEffect(() => {
    const el = ctaRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setShowStickyBar(!entry.isIntersecting);
      },
      { threshold: 0 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (isLoading) return <ProductDetailSkeleton />;

  if (error || !product) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <p className="text-sm text-red-600 dark:text-red-400">
          Failed to load product. Please try again.
        </p>
        <Link href={ROUTES.products}>
          <Button variant="outline" className="mt-4">
            <ArrowLeft className="h-4 w-4" />
            Back to Products
          </Button>
        </Link>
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
      {/* Breadcrumb */}
      <motion.nav
        variants={fadeUp}
        transition={{ duration: 0.3 }}
        className="mb-6"
        aria-label="Breadcrumb"
      >
        <ol className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400">
          <li>
            <Link
              href={ROUTES.products}
              className="inline-flex items-center gap-1 transition-colors hover:text-brand-600 dark:hover:text-brand-400"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Products
            </Link>
          </li>
          <li>
            <ChevronRight className="h-3 w-3 text-gray-300 dark:text-gray-600" />
          </li>
          <li className="truncate font-medium text-gray-900 dark:text-gray-100">
            {product.title}
          </li>
        </ol>
      </motion.nav>

      {/* Main content: Image gallery + Product info */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        {/* Left: Image gallery */}
        <motion.div variants={fadeUp} transition={{ duration: 0.4 }}>
          <ImageGallery product={product} />
        </motion.div>

        {/* Right: Product details */}
        <motion.div variants={fadeUp} transition={{ duration: 0.4 }}>
          <ProductInfo product={product} ctaRef={ctaRef} />
        </motion.div>
      </div>

      {/* Product description (full) */}
      {product.description && (
        <motion.section
          variants={fadeUp}
          transition={{ duration: 0.4 }}
          className="mt-12 border-t border-gray-200 pt-8 dark:border-gray-700"
        >
          <h2 className="mb-4 text-lg font-bold text-gray-900 dark:text-gray-100">
            Product Description
          </h2>
          <SanitizedHtml
            html={product.description}
            className="prose prose-sm max-w-none text-gray-600 dark:prose-invert dark:text-gray-400"
          />
        </motion.section>
      )}

      {/* Features grid */}
      <motion.section
        variants={fadeUp}
        transition={{ duration: 0.4 }}
        className="mt-12 border-t border-gray-200 pt-8 dark:border-gray-700"
      >
        <FeatureGrid />
      </motion.section>

      {/* Customer Reviews */}
      <motion.section
        id="customer-reviews"
        variants={fadeUp}
        transition={{ duration: 0.4 }}
        className="mt-12 scroll-mt-24 border-t border-gray-200 pt-8 dark:border-gray-700"
      >
        <ProductReviews productId={productId} />
      </motion.section>

      {/* Related products */}
      <motion.section
        variants={fadeUp}
        transition={{ duration: 0.4 }}
        className="mt-12 border-t border-gray-200 pt-8 dark:border-gray-700"
      >
        <RelatedProducts currentProductId={productId} />
      </motion.section>

      {/* Recently viewed */}
      <motion.div
        variants={fadeUp}
        transition={{ duration: 0.4 }}
        className="mt-8 border-t border-gray-200 pt-4 dark:border-gray-700"
      >
        <RecentlyViewed maxItems={6} />
      </motion.div>

      {/* Sticky bottom CTA bar — visible when main CTA scrolls out of view */}
      <StickyProductBar
        product={product}
        visible={showStickyBar}
      />
    </motion.div>
  );
}

/* ---------- Image Gallery ---------- */

const ZOOM_LEVEL = 2.5; // magnification factor for hover zoom
const LIGHTBOX_ZOOM_LEVELS = [1, 1.5, 2, 3];

/** Swipe threshold: min px or velocity to trigger a slide */
const SWIPE_THRESHOLD = 50;
const SWIPE_VELOCITY = 300;

function ImageGallery({ product }: { product: PrintifyProduct }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [swipeDirection, setSwipeDirection] = useState<1 | -1>(1);
  const images = product.images;
  const hasMultiple = images.length > 1;

  const handlePrev = useCallback(() => {
    setSwipeDirection(-1);
    setActiveIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  }, [images.length]);

  const handleNext = useCallback(() => {
    setSwipeDirection(1);
    setActiveIndex((i) => (i === images.length - 1 ? 0 : i + 1));
  }, [images.length]);

  const handleSwipeEnd = useCallback(
    (_: unknown, info: { offset: { x: number }; velocity: { x: number } }) => {
      const { offset, velocity } = info;
      if (offset.x < -SWIPE_THRESHOLD || velocity.x < -SWIPE_VELOCITY) {
        handleNext();
      } else if (offset.x > SWIPE_THRESHOLD || velocity.x > SWIPE_VELOCITY) {
        handlePrev();
      }
    },
    [handleNext, handlePrev]
  );

  return (
    <div className="flex flex-col gap-3">
      {/* Main image with hover zoom + touch swipe */}
      <div className="relative">
        <ZoomableImage
          src={images[activeIndex]?.src}
          alt={product.title}
          onZoomClick={() => setLightboxOpen(true)}
          swipeDirection={swipeDirection}
          activeIndex={activeIndex}
          onSwipeEnd={hasMultiple ? handleSwipeEnd : undefined}
        >
          {/* Navigation arrows (desktop) */}
          {hasMultiple && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                className="absolute left-3 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-white/90 p-2 text-gray-600 shadow-md backdrop-blur-sm transition-all hover:bg-white hover:text-gray-900 hover:shadow-lg sm:block dark:bg-gray-800/90 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                className="absolute right-3 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-white/90 p-2 text-gray-600 shadow-md backdrop-blur-sm transition-all hover:bg-white hover:text-gray-900 hover:shadow-lg sm:block dark:bg-gray-800/90 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"
                aria-label="Next image"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          {/* Image counter (desktop only — dots used on mobile) */}
          {hasMultiple && (
            <div className="absolute bottom-3 right-3 z-10 hidden rounded-full bg-black/50 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm sm:block">
              {activeIndex + 1} / {images.length}
            </div>
          )}

          {/* Wishlist button */}
          <div className="absolute right-3 top-3 z-10">
            <WishlistButton productId={product.id} size="md" />
          </div>
        </ZoomableImage>

        {/* Swipe dot indicators (mobile only) */}
        {hasMultiple && (
          <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/40 px-2.5 py-1.5 backdrop-blur-sm sm:hidden">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setSwipeDirection(i > activeIndex ? 1 : -1);
                  setActiveIndex(i);
                }}
                className={clsx(
                  "rounded-full transition-all duration-200",
                  i === activeIndex
                    ? "h-2 w-2 bg-white"
                    : "h-1.5 w-1.5 bg-white/40"
                )}
                aria-label={`Go to image ${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Thumbnail strip (hidden on mobile — dots used instead) */}
      {hasMultiple && (
        <div className="hidden gap-2 overflow-x-auto py-1 scrollbar-hide sm:flex">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => {
                setSwipeDirection(i > activeIndex ? 1 : -1);
                setActiveIndex(i);
              }}
              className={clsx(
                "relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-all",
                activeIndex === i
                  ? "border-brand-500 ring-2 ring-brand-500/20"
                  : "border-gray-200 opacity-70 hover:border-gray-300 hover:opacity-100 dark:border-gray-700 dark:hover:border-gray-500"
              )}
              aria-label={`View image ${i + 1}`}
            >
              <Image
                src={img.src}
                alt={`${product.title} - view ${i + 1}`}
                fill
                className="object-cover"
                sizes="64px"
              />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox modal */}
      <ImageLightbox
        images={images.map((img) => img.src)}
        activeIndex={activeIndex}
        onIndexChange={(i) => {
          setSwipeDirection(i > activeIndex ? 1 : -1);
          setActiveIndex(i);
        }}
        open={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        alt={product.title}
      />
    </div>
  );
}

/* ---------- Zoomable Image (hover-to-zoom) ---------- */

interface ZoomableImageProps {
  src: string | undefined;
  alt: string;
  onZoomClick: () => void;
  children?: React.ReactNode;
  /** Swipe direction for AnimatePresence crossfade: 1 = next, -1 = prev */
  swipeDirection?: 1 | -1;
  /** Key for AnimatePresence to trigger crossfade */
  activeIndex?: number;
  /** Called when user drags (swipe gesture). Undefined = no swipe support. */
  onSwipeEnd?: (_: unknown, info: { offset: { x: number }; velocity: { x: number } }) => void;
}

const imageSlideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 80 : -80,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -80 : 80,
    opacity: 0,
  }),
};

function ZoomableImage({ src, alt, onZoomClick, children, swipeDirection = 1, activeIndex = 0, onSwipeEnd }: ZoomableImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  }, []);

  const handleMouseEnter = useCallback(() => setIsHovering(true), []);
  const handleMouseLeave = useCallback(() => setIsHovering(false), []);

  return (
    <div
      ref={containerRef}
      className="group relative aspect-square cursor-zoom-in overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onZoomClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onZoomClick();
        }
      }}
      aria-label={`Zoom into ${alt}`}
    >
      <AnimatePresence initial={false} custom={swipeDirection} mode="popLayout">
        <motion.div
          key={activeIndex}
          custom={swipeDirection}
          variants={imageSlideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="absolute inset-0"
          drag={onSwipeEnd ? "x" : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.15}
          onDragEnd={onSwipeEnd}
        >
          {src ? (
            <>
              {/* Normal image */}
              <Image
                src={src}
                alt={alt}
                fill
                className={clsx(
                  "object-contain p-4 transition-opacity duration-200",
                  isHovering ? "opacity-0" : "opacity-100"
                )}
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
                draggable={false}
              />

              {/* Zoomed image (visible on hover, desktop only) */}
              <div
                className={clsx(
                  "pointer-events-none absolute inset-0 hidden origin-center transition-opacity duration-200 lg:block",
                  isHovering ? "opacity-100" : "opacity-0"
                )}
                style={{
                  backgroundImage: `url(${src})`,
                  backgroundSize: `${ZOOM_LEVEL * 100}%`,
                  backgroundPosition: `${mousePos.x}% ${mousePos.y}%`,
                  backgroundRepeat: "no-repeat",
                }}
                aria-hidden="true"
              />
            </>
          ) : (
            <div className="flex h-full items-center justify-center text-gray-300">
              <ImageIcon className="h-20 w-20" />
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Zoom hint */}
      {src && (
        <div
          className={clsx(
            "pointer-events-none absolute bottom-3 left-3 z-10 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium backdrop-blur-sm transition-all duration-200",
            isHovering
              ? "bg-brand-600/90 text-white shadow-lg"
              : "bg-white/90 text-gray-500 shadow-md dark:bg-gray-800/90 dark:text-gray-400"
          )}
        >
          <Search className="h-3 w-3" />
          <span className="hidden sm:inline">{isHovering ? "Click to expand" : "Hover to zoom"}</span>
          <span className="sm:hidden">Tap to zoom</span>
        </div>
      )}

      {children}
    </div>
  );
}

/* ---------- Image Lightbox (full-screen zoom) ---------- */

interface ImageLightboxProps {
  images: string[];
  activeIndex: number;
  onIndexChange: (index: number) => void;
  open: boolean;
  onClose: () => void;
  alt: string;
}

function ImageLightbox({ images, activeIndex, onIndexChange, open, onClose, alt }: ImageLightboxProps) {
  const [zoomIndex, setZoomIndex] = useState(0);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0, offsetX: 0, offsetY: 0 });
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const focusTrapRef = useFocusTrap<HTMLDivElement>(open);

  // Reset zoom and pan when image or lightbox changes (adjusting state on prop change)
  const resetKey = `${activeIndex}-${open}`;
  const [prevResetKey, setPrevResetKey] = useState(resetKey);
  if (prevResetKey !== resetKey) {
    setPrevResetKey(resetKey);
    if (zoomIndex !== 0) setZoomIndex(0);
    if (panOffset.x !== 0 || panOffset.y !== 0) setPanOffset({ x: 0, y: 0 });
  }

  const currentZoom = LIGHTBOX_ZOOM_LEVELS[zoomIndex] ?? 1;
  const currentImage = images[activeIndex];
  const canZoomIn = zoomIndex < LIGHTBOX_ZOOM_LEVELS.length - 1;
  const canZoomOut = zoomIndex > 0;

  // Lock body scroll when open
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Keyboard navigation
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!open) return;
      switch (e.key) {
        case "Escape":
          onClose();
          break;
        case "ArrowLeft":
          onIndexChange(activeIndex === 0 ? images.length - 1 : activeIndex - 1);
          break;
        case "ArrowRight":
          onIndexChange(activeIndex === images.length - 1 ? 0 : activeIndex + 1);
          break;
        case "+":
        case "=":
          if (canZoomIn) setZoomIndex((z) => z + 1);
          break;
        case "-":
          if (canZoomOut) {
            setZoomIndex((z) => z - 1);
            setPanOffset({ x: 0, y: 0 });
          }
          break;
        case "0":
          setZoomIndex(0);
          setPanOffset({ x: 0, y: 0 });
          break;
      }
    },
    [open, onClose, onIndexChange, activeIndex, images.length, canZoomIn, canZoomOut]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  // Dragging: panned zoom (when zoomed in) OR swipe navigation (when at 1x)
  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      setIsDragging(true);
      dragStartRef.current = {
        x: e.clientX,
        y: e.clientY,
        offsetX: panOffset.x,
        offsetY: panOffset.y,
      };
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
    },
    [panOffset]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!isDragging) return;
      if (currentZoom > 1) {
        // Pan while zoomed in
        const dx = e.clientX - dragStartRef.current.x;
        const dy = e.clientY - dragStartRef.current.y;
        setPanOffset({
          x: dragStartRef.current.offsetX + dx,
          y: dragStartRef.current.offsetY + dy,
        });
      }
    },
    [isDragging, currentZoom]
  );

  const handlePointerUp = useCallback(
    (e: React.PointerEvent) => {
      if (!isDragging) return;
      setIsDragging(false);

      // At 1x zoom, detect horizontal swipe to navigate
      if (currentZoom <= 1 && images.length > 1) {
        const dx = e.clientX - dragStartRef.current.x;
        if (Math.abs(dx) > SWIPE_THRESHOLD) {
          if (dx < 0) {
            // Swiped left → next
            onIndexChange(activeIndex === images.length - 1 ? 0 : activeIndex + 1);
          } else {
            // Swiped right → prev
            onIndexChange(activeIndex === 0 ? images.length - 1 : activeIndex - 1);
          }
        }
      }
    },
    [isDragging, currentZoom, images.length, activeIndex, onIndexChange]
  );

  const handleZoomIn = () => {
    if (canZoomIn) setZoomIndex((z) => z + 1);
  };

  const handleZoomOut = () => {
    if (canZoomOut) {
      setZoomIndex((z) => z - 1);
      if (zoomIndex - 1 === 0) setPanOffset({ x: 0, y: 0 });
    }
  };

  const handleResetZoom = () => {
    setZoomIndex(0);
    setPanOffset({ x: 0, y: 0 });
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={focusTrapRef}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${alt} — image viewer`}
        >
          {/* Top bar */}
          <div className="absolute left-0 right-0 top-0 z-10 flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-2">
              {images.length > 1 && (
                <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-white backdrop-blur-sm">
                  {activeIndex + 1} / {images.length}
                </span>
              )}
              <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-white backdrop-blur-sm">
                {Math.round(currentZoom * 100)}%
              </span>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
              className="rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
              aria-label="Close image viewer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation arrows */}
          {images.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onIndexChange(activeIndex === 0 ? images.length - 1 : activeIndex - 1);
                }}
                className="absolute left-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition-all hover:bg-white/20 hover:shadow-lg"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onIndexChange(activeIndex === images.length - 1 ? 0 : activeIndex + 1);
                }}
                className="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition-all hover:bg-white/20 hover:shadow-lg"
                aria-label="Next image"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          {/* Image container */}
          {currentImage && (
            <div
              ref={imageContainerRef}
              className={clsx(
                "relative select-none",
                currentZoom > 1 ? "cursor-grab" : "cursor-zoom-in",
                isDragging && "cursor-grabbing"
              )}
              style={{
                width: "min(90vw, 90vh)",
                height: "min(90vw, 90vh)",
                maxWidth: "900px",
                maxHeight: "900px",
              }}
              onClick={(e) => {
                e.stopPropagation();
                if (currentZoom <= 1 && canZoomIn) {
                  setZoomIndex(1);
                } else if (currentZoom > 1) {
                  handleResetZoom();
                }
              }}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
            >
              <motion.div
                className="h-full w-full"
                animate={{
                  scale: currentZoom,
                  x: panOffset.x,
                  y: panOffset.y,
                }}
                transition={isDragging ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 30 }}
              >
                <Image
                  src={currentImage}
                  alt={`${alt} — full size`}
                  fill
                  className="pointer-events-none object-contain"
                  sizes="90vw"
                  quality={95}
                  draggable={false}
                />
              </motion.div>
            </div>
          )}

          {/* Bottom zoom controls */}
          <div className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2">
            <div className="flex items-center gap-1 rounded-full bg-white/10 p-1 backdrop-blur-sm">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleZoomOut();
                }}
                disabled={!canZoomOut}
                className="rounded-full p-2 text-white transition-colors hover:bg-white/15 disabled:opacity-30 disabled:hover:bg-transparent"
                aria-label="Zoom out"
              >
                <Minus className="h-4 w-4" />
              </button>

              {LIGHTBOX_ZOOM_LEVELS.map((level, i) => (
                <button
                  key={level}
                  onClick={(e) => {
                    e.stopPropagation();
                    setZoomIndex(i);
                    if (i === 0) setPanOffset({ x: 0, y: 0 });
                  }}
                  className={clsx(
                    "h-1.5 w-1.5 rounded-full transition-all",
                    i === zoomIndex
                      ? "scale-125 bg-white"
                      : "bg-white/40 hover:bg-white/60"
                  )}
                  aria-label={`Zoom ${Math.round(level * 100)}%`}
                />
              ))}

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleZoomIn();
                }}
                disabled={!canZoomIn}
                className="rounded-full p-2 text-white transition-colors hover:bg-white/15 disabled:opacity-30 disabled:hover:bg-transparent"
                aria-label="Zoom in"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            {/* Keyboard hint (desktop) */}
            <p className="mt-2 hidden text-center text-[11px] text-white/40 lg:block">
              Arrow keys to navigate &middot; +/&minus; to zoom &middot; 0 to reset &middot; Esc to close
            </p>
            {/* Swipe hint (mobile, only when multiple images and not zoomed) */}
            {images.length > 1 && currentZoom <= 1 && (
              <p className="mt-2 text-center text-[11px] text-white/40 lg:hidden">
                Swipe to navigate
              </p>
            )}
          </div>

          {/* Thumbnail strip for lightbox */}
          {images.length > 1 && (
            <div className="absolute bottom-20 left-1/2 z-10 flex -translate-x-1/2 gap-2 rounded-xl bg-black/40 p-2 backdrop-blur-sm">
              {images.map((src, i) => (
                <button
                  key={i}
                  onClick={(e) => {
                    e.stopPropagation();
                    onIndexChange(i);
                  }}
                  className={clsx(
                    "relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border-2 transition-all",
                    i === activeIndex
                      ? "border-white ring-1 ring-white/30"
                      : "border-transparent opacity-60 hover:opacity-100"
                  )}
                  aria-label={`View image ${i + 1}`}
                >
                  <Image
                    src={src}
                    alt={`${alt} — thumbnail ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </button>
              ))}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- Product Info ---------- */

interface ProductInfoProps {
  product: PrintifyProduct;
  ctaRef?: React.RefObject<HTMLDivElement | null>;
}

function ProductInfo({ product, ctaRef }: ProductInfoProps) {
  const enabledVariants = useMemo(
    () => product.variants.filter((v) => v.is_enabled),
    [product.variants]
  );

  const prices = useMemo(
    () => enabledVariants.map((v) => v.price),
    [enabledVariants]
  );

  const minPrice = prices.length > 0 ? Math.min(...prices) : 0;
  const maxPrice = prices.length > 0 ? Math.max(...prices) : 0;

  const sizes = useMemo(
    () => getUniqueOptions(enabledVariants, "size"),
    [enabledVariants]
  );

  const colors = useMemo(
    () => getUniqueOptions(enabledVariants, "color"),
    [enabledVariants]
  );

  return (
    <div className="flex flex-col">
      {/* Title + share */}
      <div className="flex items-start justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 sm:text-3xl">
          {product.title}
        </h1>
        <ProductShareButton productTitle={product.title} />
      </div>

      {/* Price */}
      <div className="mt-3 flex items-baseline gap-2">
        {minPrice === maxPrice ? (
          <span className="text-3xl font-bold text-brand-600">{formatPrice(minPrice)}</span>
        ) : (
          <>
            <span className="text-3xl font-bold text-brand-600">{formatPrice(minPrice)}</span>
            <span className="text-lg text-gray-400">– {formatPrice(maxPrice)}</span>
          </>
        )}
      </div>

      {/* Rating snippet — scrolls to reviews */}
      <ReviewSnippet productId={product.id} />

      {/* Short description */}
      {product.description && (
        <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
          {stripHtml(product.description)}
        </p>
      )}

      {/* Available sizes */}
      {sizes.length > 0 && (
        <div className="mt-6">
          <div className="mb-2.5 flex items-center gap-3">
            <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
              <Ruler className="h-3.5 w-3.5" />
              Available Sizes
            </h3>
            <SizeGuide productTitle={product.title} />
          </div>
          <div className="flex flex-wrap gap-2">
            {sizes.map((size) => (
              <span
                key={size}
                className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-sm font-medium text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300"
              >
                {size}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Available colors */}
      {colors.length > 0 && (
        <div className="mt-5">
          <h3 className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
            <Palette className="h-3.5 w-3.5" />
            Available Colors ({colors.length})
          </h3>
          <ColorSwatchList colors={colors} size="md" />
        </div>
      )}

      {/* Variant count */}
      <p className="mt-4 text-xs text-gray-400 dark:text-gray-500">
        {enabledVariants.length} variant{enabledVariants.length !== 1 ? "s" : ""} available
      </p>

      {/* CTA */}
      <div ref={ctaRef} className="mt-8 flex flex-col gap-3">
        <Link href={ROUTES.create(product.id)}>
          <Button size="lg" className="w-full">
            <Sparkles className="h-5 w-5" />
            Customize This Product
          </Button>
        </Link>
        <p className="text-center text-xs text-gray-400 dark:text-gray-500">
          Upload your photo, generate with AI, or pick from templates
        </p>
      </div>

      {/* Estimated delivery */}
      <EstimatedDelivery />

      {/* Trust badges */}
      <div className="mt-8 grid grid-cols-2 gap-3 border-t border-gray-200 pt-6 dark:border-gray-700">
        {[
          { icon: Truck, label: `Free shipping on ${formatPrice(FREE_SHIPPING_THRESHOLD)}+`, color: "text-green-500" },
          { icon: Shield, label: "Quality guaranteed", color: "text-blue-500" },
          { icon: Printer, label: "Print on demand", color: "text-brand-500" },
          { icon: Package, label: "No minimum orders", color: "text-accent-500" },
        ].map((badge) => (
          <div
            key={badge.label}
            className="flex items-center gap-2 rounded-lg border border-gray-100 bg-gray-50/50 px-3 py-2.5 dark:border-gray-800 dark:bg-gray-800/50"
          >
            <badge.icon className={clsx("h-4 w-4 shrink-0", badge.color)} />
            <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
              {badge.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Review Snippet (inline rating near price) ---------- */

function reviewSnippetHash(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return Math.abs(hash);
}

function reviewSnippetRand(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0x7fffffff;
    return s / 0x7fffffff;
  };
}

function ReviewSnippet({ productId }: { productId: string }) {
  const stats = useMemo(() => {
    const seed = reviewSnippetHash(productId);
    const rand = reviewSnippetRand(seed);
    const count = 6 + Math.floor(rand() * 7);
    let sum = 0;
    for (let i = 0; i < count; i++) {
      const roll = rand();
      sum += roll < 0.45 ? 5 : roll < 0.80 ? 4 : roll < 0.95 ? 3 : 2;
    }
    return { count, average: sum / count };
  }, [productId]);

  const rounded = Math.round(stats.average);

  const handleClick = () => {
    const el = document.getElementById("customer-reviews");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <button
      onClick={handleClick}
      className="mt-2 inline-flex items-center gap-1.5 text-sm text-gray-500 transition-colors hover:text-brand-600 dark:text-gray-400 dark:hover:text-brand-400"
      aria-label={`${stats.average.toFixed(1)} out of 5 stars, ${stats.count} reviews — click to read reviews`}
    >
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={clsx(
              "h-3.5 w-3.5",
              star <= rounded
                ? "fill-amber-400 text-amber-400"
                : "fill-gray-200 text-gray-200 dark:fill-gray-700 dark:text-gray-700"
            )}
          />
        ))}
      </div>
      <span className="font-medium">{stats.average.toFixed(1)}</span>
      <span className="text-gray-400 dark:text-gray-500">
        ({stats.count} review{stats.count !== 1 ? "s" : ""})
      </span>
    </button>
  );
}

/* ---------- Product Share Button ---------- */

function ProductShareButton({ productTitle }: { productTitle: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const shareText = `Check out ${productTitle} on ${APP_NAME}!`;
  const shareUrl = typeof window !== "undefined" ? window.location.href : "";

  const hasNativeShare = typeof navigator !== "undefined" && !!navigator.share;

  useEffect(() => {
    if (!isOpen) return;
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = shareUrl;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    toast.success("Link copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: productTitle, text: shareText, url: shareUrl });
        setIsOpen(false);
      } catch {
        // User cancelled
      }
    }
  };

  const openShareWindow = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer,width=600,height=500");
    setIsOpen(false);
  };

  const handleToggle = () => {
    if (hasNativeShare) {
      handleNativeShare();
    } else {
      setIsOpen(!isOpen);
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={handleToggle}
        className="shrink-0 rounded-lg p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300"
        aria-label="Share product"
        title="Share this product"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <Share2 className="h-5 w-5" />
      </button>

      <AnimatePresence>
        {isOpen && !hasNativeShare && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -4 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute right-0 top-full z-50 mt-1.5 w-56 rounded-xl border border-gray-200 bg-white p-1.5 shadow-lg dark:border-gray-700 dark:bg-gray-800"
            role="menu"
          >
            <div className="mb-1 flex items-center justify-between px-2.5 py-1.5">
              <span className="text-xs font-semibold text-gray-900 dark:text-gray-100">
                Share this product
              </span>
              <button
                onClick={() => setIsOpen(false)}
                className="rounded p-0.5 text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300"
                aria-label="Close share menu"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              onClick={handleCopyLink}
              className="flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-700"
              role="menuitem"
            >
              {copied ? (
                <Check className="h-4 w-4 text-green-600" />
              ) : (
                <Link2 className="h-4 w-4 text-gray-500" />
              )}
              {copied ? "Copied!" : "Copy link"}
            </button>

            <button
              onClick={() => {
                openShareWindow(
                  `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`
                );
              }}
              className="flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-700"
              role="menuitem"
            >
              <TwitterXIcon className="h-4 w-4 text-gray-700 dark:text-gray-300" />
              Share on X
            </button>

            <button
              onClick={() => {
                openShareWindow(
                  `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareText)}`
                );
              }}
              className="flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-700"
              role="menuitem"
            >
              <FacebookIcon className="h-4 w-4 text-[#1877F2]" />
              Share on Facebook
            </button>

            <button
              onClick={() => {
                openShareWindow(
                  `https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`
                );
              }}
              className="flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-700"
              role="menuitem"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              WhatsApp
            </button>

            <div className="mt-1 border-t border-gray-100 px-2.5 pt-2 pb-1 dark:border-gray-700">
              <p className="text-[11px] text-gray-400 dark:text-gray-500">
                Share with friends & family
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------- Feature Grid ---------- */

function FeatureGrid() {
  const features = [
    {
      icon: Sparkles,
      title: "AI Design Tools",
      description: "Generate designs from text prompts, apply style transfers, or remix your photos with AI.",
      color: "bg-brand-100 text-brand-600 dark:bg-brand-900/50 dark:text-brand-400",
    },
    {
      icon: Palette,
      title: "6 AI Styles",
      description: "Transform any photo into cartoon, pop art, watercolor, pixel art, line art, or sticker style.",
      color: "bg-accent-100 text-accent-600 dark:bg-accent-900/50 dark:text-accent-400",
    },
    {
      icon: Printer,
      title: "Premium Printing",
      description: "High-quality print on demand. Each product is made to order and shipped directly to you.",
      color: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/50 dark:text-emerald-400",
    },
    {
      icon: Truck,
      title: "Worldwide Shipping",
      description: "We ship to 50+ countries. Free shipping on orders over $50.",
      color: "bg-amber-100 text-amber-600 dark:bg-amber-900/50 dark:text-amber-400",
    },
  ];

  return (
    <div>
      <h2 className="mb-6 text-lg font-bold text-gray-900 dark:text-gray-100">
        Why Choose {APP_NAME}
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="rounded-xl border border-gray-200 bg-white p-5 transition-shadow hover:shadow-md dark:border-gray-700 dark:bg-gray-800"
          >
            <div className={clsx("mb-3 inline-flex rounded-lg p-2.5", feature.color)}>
              <feature.icon className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
              {feature.title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-gray-500 dark:text-gray-400">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Related Products ---------- */

function RelatedProducts({ currentProductId }: { currentProductId: string }) {
  const { data: products, isLoading } = useProducts();

  const related = useMemo(() => {
    if (!products) return [];
    return products.filter((p) => p.id !== currentProductId).slice(0, 4);
  }, [products, currentProductId]);

  if (isLoading) {
    return (
      <div>
        <h2 className="mb-6 text-lg font-bold text-gray-900 dark:text-gray-100">
          More Products
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800">
              <Skeleton className="aspect-square w-full rounded-none" />
              <div className="p-4">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="mt-2 h-3.5 w-1/3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (related.length === 0) return null;

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">
          More Products
        </h2>
        <Link
          href={ROUTES.products}
          className="text-sm font-medium text-brand-600 transition-colors hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300"
        >
          View all
        </Link>
      </div>
      <motion.div
        className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
      >
        {related.map((product) => (
          <motion.div
            key={product.id}
            variants={fadeUp}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

/* ---------- Skeleton ---------- */

function ProductDetailSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Skeleton className="mb-6 h-5 w-48" />
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <Skeleton className="aspect-square w-full rounded-2xl" />
        <div className="flex flex-col gap-4">
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-10 w-32" />
          <Skeleton className="h-16 w-full" />
          <Skeleton className="mt-4 h-6 w-40" />
          <div className="flex gap-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-8 w-12 rounded-lg" />
            ))}
          </div>
          <Skeleton className="mt-4 h-6 w-40" />
          <div className="flex gap-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-8 w-16 rounded-lg" />
            ))}
          </div>
          <Skeleton className="mt-8 h-12 w-full rounded-lg" />
        </div>
      </div>
    </div>
  );
}

/* ---------- Sticky Product Bar ---------- */

interface StickyProductBarProps {
  product: PrintifyProduct;
  visible: boolean;
}

function StickyProductBar({ product, visible }: StickyProductBarProps) {
  const enabledPrices = useMemo(
    () => product.variants.filter((v) => v.is_enabled).map((v) => v.price),
    [product.variants]
  );

  const minPrice = enabledPrices.length > 0 ? Math.min(...enabledPrices) : 0;
  const maxPrice = enabledPrices.length > 0 ? Math.max(...enabledPrices) : 0;
  const imageUrl = product.images[0]?.src;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          className="fixed inset-x-0 bottom-0 z-50 border-t border-gray-200 bg-white/95 px-4 py-3 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] backdrop-blur-md dark:border-gray-700 dark:bg-gray-900/95"
        >
          <div className="mx-auto flex max-w-7xl items-center gap-3">
            {/* Product thumbnail */}
            {imageUrl && (
              <div className="relative hidden h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-gray-200 bg-gray-50 sm:block dark:border-gray-700 dark:bg-gray-800">
                <Image
                  src={imageUrl}
                  alt={product.title}
                  fill
                  className="object-contain p-0.5"
                  sizes="40px"
                />
              </div>
            )}

            {/* Product info */}
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-gray-900 dark:text-gray-100">
                {product.title}
              </p>
              <p className="text-sm font-bold text-brand-600">
                {minPrice === maxPrice
                  ? formatPrice(minPrice)
                  : `${formatPrice(minPrice)} – ${formatPrice(maxPrice)}`}
              </p>
            </div>

            {/* CTA button */}
            <Link
              href={ROUTES.create(product.id)}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-all hover:bg-brand-700 hover:shadow-xl"
            >
              <Sparkles className="h-4 w-4" />
              <span className="hidden sm:inline">Customize This Product</span>
              <span className="sm:hidden">Customize</span>
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

