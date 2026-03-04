"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DesignCanvas } from "./DesignCanvas";
import { DesignToolbar } from "./DesignToolbar";
import { useDesign } from "./useDesign";
import { useDesignUndo } from "./useDesignUndo";
import { useProduct } from "@/features/products/useProducts";
import { useRecentlyViewed } from "@/features/products/useRecentlyViewed";
import { useCart } from "@/features/cart/useCart";
import { Button } from "@/components/ui/Button";
import { DesignStudioSkeleton } from "@/components/skeletons/DesignStudioSkeleton";
import { ShareDesign } from "./ShareDesign";
import { DesignExport } from "./DesignExport";
import { VariantSelector } from "./VariantSelector";
import { OnboardingTour } from "./OnboardingTour";
import { KeyboardShortcuts, ShortcutsButton } from "./KeyboardShortcuts";
import { BundleBuilder } from "./BundleBuilder";
import { AddToCartSuccess } from "./AddToCartSuccess";
import { BulkSizeSelector } from "./BulkSizeSelector";
import { AIUsageTracker } from "./AIUsageTracker";
import { Minus, Plus, RotateCcw, ArrowRight, Undo2, Redo2, ShoppingCart } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { toast } from "@/lib/useToast";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

interface DesignStudioProps {
  productId: string;
}

function formatTimeAgo(timestamp: number): string {
  const seconds = Math.floor((Date.now() - timestamp) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

interface AddedItemInfo {
  productTitle: string;
  variantTitle: string;
  quantity: number;
  unitPrice: number;
  productImageUrl: string | null;
  designImageUrl: string;
}

export function DesignStudio({ productId }: DesignStudioProps) {
  const { data: product, isLoading, error } = useProduct(productId);
  const [selectedVariantId, setSelectedVariantId] = useState<number | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [addedItem, setAddedItem] = useState<AddedItemInfo | null>(null);
  const addToCartRef = useRef<HTMLDivElement>(null);
  const bundleRef = useRef<HTMLDivElement>(null);

  const designImageUrl = useDesign((s) => s.designImageUrl);
  const savedProductId = useDesign((s) => s.productId);
  const savedAt = useDesign((s) => s.savedAt);
  const addItem = useCart((s) => s.addItem);

  // Undo/redo
  const undo = useDesignUndo((s) => s.undo);
  const redo = useDesignUndo((s) => s.redo);
  const canUndo = useDesignUndo((s) => s.canUndo());
  const canRedo = useDesignUndo((s) => s.canRedo());
  const clearUndoHistory = useDesignUndo((s) => s.clearHistory);

  // Keyboard shortcuts: Cmd/Ctrl+Z = undo, Cmd/Ctrl+Shift+Z = redo, ? = help
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      // Don't intercept if user is typing in an input/textarea
      const target = e.target as HTMLElement;
      if (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable) return;

      // ? key = toggle shortcuts help
      if (e.key === "?" && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        setShortcutsOpen((prev) => !prev);
        return;
      }

      if (e.key !== "z" && e.key !== "Z") return;
      if (!(e.metaKey || e.ctrlKey)) return;

      e.preventDefault();
      if (e.shiftKey) {
        redo();
      } else {
        undo();
      }
    },
    [undo, redo]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  // Derive whether there's a saved design for a different product
  const hasSavedDesignForOtherProduct =
    !bannerDismissed &&
    !!savedProductId &&
    savedProductId !== productId &&
    !!designImageUrl &&
    !!savedAt;

  // Sync productId to Zustand store (external system) when there's no conflict
  useEffect(() => {
    if (!hasSavedDesignForOtherProduct) {
      // Zustand is an external state manager — updating it in an effect is appropriate
      useDesign.getState().setProductId(productId);
    }
  }, [productId, hasSavedDesignForOtherProduct]);

  // Sticky bottom bar: show when the main Add to Cart button scrolls out of view
  useEffect(() => {
    const el = addToCartRef.current;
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

  const handleKeepDesign = () => {
    setBannerDismissed(true);
    useDesign.getState().setProductId(productId);
  };

  const handleStartFresh = () => {
    useDesign.getState().reset();
    useDesign.getState().setProductId(productId);
    clearUndoHistory();
    setBannerDismissed(true);
    toast.info("Design cleared");
  };

  const handleCartSuccessClose = useCallback(() => {
    setAddedItem(null);
    // Scroll to the bundle builder section
    if (bundleRef.current) {
      bundleRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, []);

  if (isLoading) {
    return <DesignStudioSkeleton />;
  }

  if (error || !product) {
    return (
      <div className="mx-auto max-w-lg rounded-lg border border-red-200 bg-red-50 p-6 text-center dark:border-red-800 dark:bg-red-950">
        <p className="text-sm text-red-600 dark:text-red-400">Failed to load product. Please try again.</p>
      </div>
    );
  }

  const enabledVariants = product.variants.filter((v) => v.is_enabled);
  const selectedVariant = enabledVariants.find((v) => v.id === selectedVariantId) ?? enabledVariants[0];
  const productImage = product.images[0]?.src;

  const selectedColor = selectedVariant?.options["color"] ?? null;

  const handleAddToCart = () => {
    if (!selectedVariant || !designImageUrl) return;

    addItem({
      id: crypto.randomUUID(),
      product_id: productId,
      variant_id: selectedVariant.id,
      design_id: "",
      product_title: product.title,
      variant_title: selectedVariant.title,
      quantity,
      unit_price: selectedVariant.price,
      mockup_url: productImage ?? "",
      design_url: designImageUrl,
    });

    setAddedItem({
      productTitle: product.title,
      variantTitle: selectedVariant.title,
      quantity,
      unitPrice: selectedVariant.price,
      productImageUrl: productImage ?? null,
      designImageUrl,
    });
  };

  const handleBulkAddToCart = (
    items: Array<{
      variantId: number;
      variantTitle: string;
      unitPrice: number;
      quantity: number;
    }>
  ) => {
    if (!designImageUrl) return;

    let totalQty = 0;
    let totalCost = 0;
    const sizeLabels: string[] = [];

    for (const item of items) {
      addItem({
        id: crypto.randomUUID(),
        product_id: productId,
        variant_id: item.variantId,
        design_id: "",
        product_title: product.title,
        variant_title: item.variantTitle,
        quantity: item.quantity,
        unit_price: item.unitPrice,
        mockup_url: productImage ?? "",
        design_url: designImageUrl,
      });
      totalQty += item.quantity;
      totalCost += item.unitPrice * item.quantity;
      sizeLabels.push(`${item.quantity} ${item.variantTitle.split(" / ").pop() ?? item.variantTitle}`);
    }

    // Show success modal with combined info
    setAddedItem({
      productTitle: product.title,
      variantTitle: `${items.length} sizes (${sizeLabels.join(", ")})`,
      quantity: totalQty,
      unitPrice: Math.round(totalCost / totalQty),
      productImageUrl: productImage ?? null,
      designImageUrl,
    });
  };

  return (
    <motion.div
      className="grid grid-cols-1 gap-8 lg:grid-cols-2"
      initial="hidden"
      animate="visible"
      variants={stagger}
    >
      {/* Resume banner — shown when user has a saved design for a different product */}
      {hasSavedDesignForOtherProduct && (
        <div className="col-span-full rounded-xl border border-brand-200 bg-brand-50 p-4 dark:border-brand-800 dark:bg-brand-950">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex-1">
              <p className="text-sm font-medium text-brand-900 dark:text-brand-200">
                You have an unsaved design{savedAt ? ` from ${formatTimeAgo(savedAt)}` : ""}
              </p>
              <p className="mt-0.5 text-xs text-brand-700 dark:text-brand-400">
                Apply it to this product or start fresh.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleStartFresh}
                className="inline-flex items-center gap-1.5 rounded-lg border border-brand-300 bg-white px-3 py-1.5 text-sm font-medium text-brand-700 transition-colors hover:bg-brand-100 dark:border-brand-700 dark:bg-gray-800 dark:text-brand-300 dark:hover:bg-brand-950"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Start Fresh
              </button>
              <button
                onClick={handleKeepDesign}
                className="inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-brand-700"
              >
                <ArrowRight className="h-3.5 w-3.5" />
                Use My Design
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Left: Canvas */}
      <motion.div variants={fadeUp} transition={{ duration: 0.4 }}>
        <DesignCanvas productImages={product.images} productTitle={product.title} />
      </motion.div>

      {/* Right: Tools + Config */}
      <motion.div variants={fadeUp} transition={{ duration: 0.4 }} className="flex flex-col gap-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Design Your {product.title}</h1>
            <p className="mt-1 text-lg font-semibold text-brand-600">
              {selectedVariant ? formatPrice(selectedVariant.price) : ""}
            </p>
          </div>
          <div className="flex items-center gap-1">
            {/* Undo/Redo */}
            <button
              onClick={undo}
              disabled={!canUndo}
              className="flex items-center justify-center rounded-lg p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-gray-500 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-gray-200"
              title="Undo (Ctrl+Z)"
              aria-label="Undo"
            >
              <Undo2 className="h-4 w-4" />
            </button>
            <button
              onClick={redo}
              disabled={!canRedo}
              className="flex items-center justify-center rounded-lg p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-gray-500 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-gray-200"
              title="Redo (Ctrl+Shift+Z)"
              aria-label="Redo"
            >
              <Redo2 className="h-4 w-4" />
            </button>
            <ShortcutsButton onClick={() => setShortcutsOpen(true)} />
            {designImageUrl && (
              <>
                <div className="mx-1 h-4 w-px bg-gray-200 dark:bg-gray-700" />
                <ShareDesign
                  productTitle={product.title}
                  designImageUrl={designImageUrl}
                  variant="icon"
                />
                <DesignExport
                  productTitle={product.title}
                  productImageUrl={productImage ?? null}
                />
                <button
                  onClick={handleStartFresh}
                  className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-gray-200"
                  title="Clear design and start over"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Clear
                </button>
              </>
            )}
          </div>
        </div>

        {/* Design Tools */}
        <DesignToolbar productTitle={product.title} />

        {/* AI Usage Credits */}
        <AIUsageTracker />

        {/* Variant Selection */}
        <div className="border-t border-gray-200 pt-6 dark:border-gray-700">
          <h3 className="mb-3 text-sm font-semibold text-gray-900 dark:text-gray-100">Configure Product</h3>

          <VariantSelector
            variants={product.variants}
            selectedVariantId={selectedVariantId ?? selectedVariant?.id ?? null}
            onVariantChange={setSelectedVariantId}
            productTitle={product.title}
          />

          <div className="mt-5">
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-400 dark:text-gray-500">Quantity</label>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-300 text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-8 text-center font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity(Math.min(99, quantity + 1))}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-300 text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Bulk size ordering (for group/team orders) */}
          <BulkSizeSelector
            variants={product.variants}
            selectedColor={selectedColor}
            designImageUrl={designImageUrl}
            onAddBulkToCart={handleBulkAddToCart}
          />
        </div>

        {/* Add to Cart */}
        <div ref={addToCartRef}>
          <Button
            size="lg"
            onClick={handleAddToCart}
            disabled={!designImageUrl}
            className="w-full"
          >
            {designImageUrl
              ? `Add to Cart — ${formatPrice((selectedVariant?.price ?? 0) * quantity)}`
              : "Create a design first"}
          </Button>
        </div>

        {/* Bundle builder — create matching set */}
        <div ref={bundleRef}>
          <BundleBuilder currentProductId={productId} />
        </div>
      </motion.div>

      {/* Sticky mobile bottom bar — visible when main Add to Cart scrolls out of view */}
      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="fixed inset-x-0 bottom-0 z-50 border-t border-gray-200 bg-white/95 px-4 py-3 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] backdrop-blur-md lg:hidden dark:border-gray-700 dark:bg-gray-900/95"
          >
            <div className="mx-auto flex max-w-7xl items-center gap-3">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-gray-900 dark:text-gray-100">
                  {product.title}
                </p>
                <p className="text-sm font-bold text-brand-600">
                  {formatPrice((selectedVariant?.price ?? 0) * quantity)}
                  {quantity > 1 && (
                    <span className="ml-1.5 text-xs font-normal text-gray-400">
                      ({quantity} &times; {formatPrice(selectedVariant?.price ?? 0)})
                    </span>
                  )}
                </p>
              </div>
              <button
                onClick={handleAddToCart}
                disabled={!designImageUrl}
                className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-all hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
              >
                <ShoppingCart className="h-4 w-4" />
                {designImageUrl ? "Add to Cart" : "Design first"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* First-time user onboarding tour */}
      <OnboardingTour />

      {/* Keyboard shortcuts help overlay */}
      <KeyboardShortcuts open={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />

      {/* Add to cart success modal */}
      {addedItem && (
        <AddToCartSuccess
          open={!!addedItem}
          onClose={handleCartSuccessClose}
          productTitle={addedItem.productTitle}
          variantTitle={addedItem.variantTitle}
          quantity={addedItem.quantity}
          unitPrice={addedItem.unitPrice}
          productImageUrl={addedItem.productImageUrl}
          designImageUrl={addedItem.designImageUrl}
        />
      )}
    </motion.div>
  );
}
