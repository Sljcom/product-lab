"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertCircle,
  Trash2,
  Gift,
  ChevronDown,
  Palette,
  Tag,
  CheckCircle,
  X,
  Loader2,
  Truck,
  PartyPopper,
  Package,
  Sparkles,
} from "lucide-react";
import { useCart } from "@/features/cart/useCart";
import { CartItem } from "@/features/cart/CartItem";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Textarea";
import { EmptyCartIllustration } from "@/components/illustrations/EmptyCartIllustration";
import { CartCrossSell } from "@/features/cart/CartCrossSell";
import { SavedForLater } from "@/features/cart/SavedForLater";
import { CheckoutTrustSignals } from "@/features/cart/CheckoutTrustSignals";
import { EstimatedDelivery } from "@/components/EstimatedDelivery";
import { getBundleDiscount, BUNDLE_TIERS } from "@/features/design/BundleBuilder";
import { formatPrice } from "@/lib/utils";
import { toast } from "@/lib/useToast";
import { ROUTES, FREE_SHIPPING_THRESHOLD } from "@/lib/constants";
import { useState, useMemo, useCallback } from "react";
import clsx from "clsx";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: {
    transition: { staggerChildren: 0.06 },
  },
};

function DesignThumbnailStrip({ items }: { items: Array<{ design_url: string; product_title: string }> }) {
  const designItems = useMemo(
    () => items.filter((item) => item.design_url),
    [items]
  );

  if (designItems.length === 0) return null;

  return (
    <div className="mt-4 border-b border-gray-200 pb-4 dark:border-gray-700">
      <div className="mb-2 flex items-center gap-1.5">
        <Palette className="h-3.5 w-3.5 text-brand-500" />
        <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
          Your {designItems.length === 1 ? "design" : "designs"}
        </span>
      </div>
      <div className="flex gap-2">
        {designItems.map((item, index) => (
          <div
            key={index}
            className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-700"
            title={item.product_title}
          >
            <Image
              src={item.design_url}
              alt={`Design for ${item.product_title}`}
              fill
              className="object-contain p-0.5"
              sizes="48px"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function FreeShippingProgress({ subtotal }: { subtotal: number }) {
  const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
  const qualified = remaining <= 0;
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div className="mt-4 border-b border-gray-200 pb-4 dark:border-gray-700">
      <div className="flex items-center justify-between text-xs">
        {qualified ? (
          <span className="flex items-center gap-1.5 font-semibold text-green-600 dark:text-green-400">
            <PartyPopper className="h-3.5 w-3.5" />
            You qualify for free shipping!
          </span>
        ) : (
          <span className="flex items-center gap-1.5 font-medium text-gray-600 dark:text-gray-400">
            <Truck className="h-3.5 w-3.5" />
            Add {formatPrice(remaining)} more for free shipping
          </span>
        )}
        <span className="text-[11px] tabular-nums text-gray-400 dark:text-gray-500">
          {formatPrice(subtotal)} / {formatPrice(FREE_SHIPPING_THRESHOLD)}
        </span>
      </div>

      {/* Progress bar */}
      <div className="relative mt-2 h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
        <motion.div
          className={clsx(
            "absolute inset-y-0 left-0 rounded-full",
            qualified
              ? "bg-gradient-to-r from-green-400 to-green-500"
              : "bg-gradient-to-r from-brand-400 to-brand-600"
          )}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
        />
        {/* Shine effect when qualified */}
        {qualified && (
          <motion.div
            className="absolute inset-y-0 left-0 w-full rounded-full bg-gradient-to-r from-transparent via-white/30 to-transparent"
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 1.2, delay: 0.5, ease: "easeInOut" }}
          />
        )}
      </div>
    </div>
  );
}

interface AppliedPromo {
  code: string;
  label: string;
  type: "percentage" | "fixed";
  value: number;
  discountAmount: number;
}

export default function CartPage() {
  const items = useCart((s) => s.items);
  const totalPrice = useCart((s) => s.totalPrice);
  const clearCart = useCart((s) => s.clearCart);
  const [loading, setLoading] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [isGift, setIsGift] = useState(false);
  const [giftMessage, setGiftMessage] = useState("");

  // Promo code state
  const [promoInput, setPromoInput] = useState("");
  const [promoLoading, setPromoLoading] = useState(false);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [appliedPromo, setAppliedPromo] = useState<AppliedPromo | null>(null);
  const [promoOpen, setPromoOpen] = useState(false);

  const subtotal = totalPrice();

  const handleApplyPromo = useCallback(async () => {
    const code = promoInput.trim();
    if (!code) return;

    setPromoLoading(true);
    setPromoError(null);

    try {
      const res = await fetch("/api/promo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, subtotal }),
      });

      if (!res.ok) {
        throw new Error("Failed to validate promo code");
      }

      const result = (await res.json()) as {
        valid: boolean;
        code: string;
        label: string;
        type: "percentage" | "fixed";
        value: number;
        discountAmount: number;
        error?: string;
      };

      if (!result.valid) {
        setPromoError(result.error ?? "Invalid promo code");
        return;
      }

      setAppliedPromo({
        code: result.code,
        label: result.label,
        type: result.type,
        value: result.value,
        discountAmount: result.discountAmount,
      });
      setPromoInput("");
      toast.success(`Promo code ${result.code} applied`);
    } catch {
      setPromoError("Could not validate promo code. Please try again.");
    } finally {
      setPromoLoading(false);
    }
  }, [promoInput, subtotal]);

  const handleRemovePromo = () => {
    setAppliedPromo(null);
    setPromoError(null);
    toast.info("Promo code removed");
  };

  const promoDiscount = appliedPromo?.discountAmount ?? 0;

  // Bundle discount: detect if cart has 3+ distinct products sharing the same design
  const bundleInfo = useMemo(() => {
    // Group items by design_url
    const designGroups = new Map<string, Set<string>>();
    for (const item of items) {
      if (!item.design_url) continue;
      const existing = designGroups.get(item.design_url);
      if (existing) {
        existing.add(item.product_id);
      } else {
        designGroups.set(item.design_url, new Set([item.product_id]));
      }
    }

    // Find the largest bundle (most distinct products with one design)
    let bestDesignUrl = "";
    let bestCount = 0;
    for (const [designUrl, productIds] of designGroups) {
      if (productIds.size > bestCount) {
        bestCount = productIds.size;
        bestDesignUrl = designUrl;
      }
    }

    const discountPercent = getBundleDiscount(bestCount);
    if (discountPercent === 0) return { active: false, discountPercent: 0, discountAmount: 0, productCount: bestCount, designUrl: "" };

    // Calculate discount on just the bundle items
    let bundleSubtotal = 0;
    for (const item of items) {
      if (item.design_url === bestDesignUrl) {
        bundleSubtotal += item.unit_price * item.quantity;
      }
    }
    const bundleDiscountAmount = Math.round((bundleSubtotal * discountPercent) / 100);
    return { active: true, discountPercent, discountAmount: bundleDiscountAmount, productCount: bestCount, designUrl: bestDesignUrl };
  }, [items]);

  const totalDiscount = promoDiscount + (bundleInfo.active ? bundleInfo.discountAmount : 0);

  const handleCheckout = async () => {
    setLoading(true);
    setCheckoutError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items,
          is_gift: isGift,
          gift_message: isGift ? giftMessage.trim() || null : null,
          promo_code: appliedPromo?.code ?? null,
        }),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => null);
        const message =
          (errorData as { error?: string } | null)?.error ||
          "Failed to start checkout. Please try again.";
        throw new Error(message);
      }

      const data = (await res.json()) as { url: string };
      window.location.href = data.url;
    } catch (err) {
      setLoading(false);
      setCheckoutError(
        err instanceof Error
          ? err.message
          : "Failed to start checkout. Please try again."
      );
    }
  };

  if (items.length === 0) {
    return (
      <motion.div
        className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="text-center">
          <EmptyCartIllustration className="mx-auto h-40 w-48" />
          <h1 className="mt-4 text-2xl font-bold text-gray-900 dark:text-gray-100">Your cart is empty</h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Start by browsing our products and creating a custom design.
          </p>
          <Link href={ROUTES.products}>
            <Button className="mt-6">Browse Products</Button>
          </Link>
        </div>

        {/* Show saved/wishlisted items even when cart is empty */}
        <SavedForLater />
      </motion.div>
    );
  }

  const qualifiesForFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const estimatedShipping = qualifiesForFreeShipping ? 0 : 599; // $5.99 in cents

  return (
    <motion.div
      className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8"
      initial="hidden"
      animate="visible"
      variants={stagger}
    >
      <motion.h1
        variants={fadeUp}
        transition={{ duration: 0.4 }}
        className="text-2xl font-bold text-gray-900 dark:text-gray-100"
      >
        Your Cart ({items.length} {items.length === 1 ? "item" : "items"})
      </motion.h1>

      {/* Bundle discount banner */}
      <AnimatePresence>
        {bundleInfo.active && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="mt-4 flex items-center gap-3 rounded-xl border border-green-200 bg-gradient-to-r from-green-50 to-emerald-50 px-4 py-3 dark:border-green-800 dark:from-green-950/30 dark:to-emerald-950/30">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-500">
                <Package className="h-4 w-4 text-white" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-green-800 dark:text-green-300">
                  Bundle discount applied — {bundleInfo.discountPercent}% off!
                </p>
                <p className="text-xs text-green-600 dark:text-green-400">
                  {bundleInfo.productCount} products with the same design. You save {formatPrice(bundleInfo.discountAmount)}.
                  {BUNDLE_TIERS.find((t) => bundleInfo.productCount < t.minProducts) && (
                    <span className="ml-1">
                      Add {(BUNDLE_TIERS.find((t) => bundleInfo.productCount < t.minProducts)?.minProducts ?? 0) - bundleInfo.productCount} more for {BUNDLE_TIERS.find((t) => bundleInfo.productCount < t.minProducts)?.discountPercent}% off!
                    </span>
                  )}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Items */}
        <motion.div
          variants={fadeUp}
          transition={{ duration: 0.4 }}
          className="flex flex-col gap-4 lg:col-span-2"
        >
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}

          {showClearConfirm ? (
            <div className="flex items-center gap-3 self-start rounded-lg border border-red-200 bg-red-50 px-3 py-2 dark:border-red-800 dark:bg-red-950/50">
              <span className="text-xs text-red-700">Remove all items?</span>
              <button
                onClick={() => {
                  clearCart();
                  setShowClearConfirm(false);
                  setAppliedPromo(null);
                  toast.info("Cart cleared");
                }}
                className="text-xs font-medium text-red-600 hover:text-red-800"
              >
                Yes, clear
              </button>
              <button
                onClick={() => setShowClearConfirm(false)}
                className="text-xs font-medium text-gray-500 hover:text-gray-700"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowClearConfirm(true)}
              className="flex items-center gap-1 self-start text-xs text-gray-400 transition-colors hover:text-red-500"
            >
              <Trash2 className="h-3 w-3" />
              Clear cart
            </button>
          )}
        </motion.div>

        {/* Summary */}
        <motion.div
          variants={fadeUp}
          transition={{ duration: 0.4 }}
          className="rounded-xl border border-gray-200 bg-gray-50 p-6 dark:border-gray-700 dark:bg-gray-800/80"
        >
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Order Summary</h2>

          {/* Free shipping progress */}
          <FreeShippingProgress subtotal={subtotal} />

          {/* Design thumbnails strip */}
          <DesignThumbnailStrip items={items} />

          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400">Subtotal</span>
              <span className="font-medium text-gray-900 dark:text-gray-100">{formatPrice(subtotal)}</span>
            </div>

            {/* Bundle discount line */}
            <AnimatePresence>
              {bundleInfo.active && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="flex justify-between text-sm">
                    <span className="flex items-center gap-1.5 text-green-600 dark:text-green-400">
                      <Package className="h-3.5 w-3.5" />
                      Bundle ({bundleInfo.productCount} products, {bundleInfo.discountPercent}% off)
                    </span>
                    <span className="font-medium text-green-600 dark:text-green-400">
                      &minus;{formatPrice(bundleInfo.discountAmount)}
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Promo discount line */}
            <AnimatePresence>
              {appliedPromo && promoDiscount > 0 && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="flex justify-between text-sm">
                    <span className="flex items-center gap-1.5 text-green-600 dark:text-green-400">
                      <Tag className="h-3.5 w-3.5" />
                      Promo ({appliedPromo.code})
                    </span>
                    <span className="font-medium text-green-600 dark:text-green-400">
                      &minus;{formatPrice(promoDiscount)}
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400">Estimated Shipping</span>
              {qualifiesForFreeShipping ? (
                <span className="flex items-center gap-1.5 font-semibold text-green-600 dark:text-green-400">
                  <Truck className="h-3.5 w-3.5" />
                  FREE
                </span>
              ) : (
                <span className="font-medium text-gray-900 dark:text-gray-100">{formatPrice(estimatedShipping)}</span>
              )}
            </div>
            <div className="border-t border-gray-200 pt-2 dark:border-gray-700">
              <div className="flex justify-between text-base">
                <span className="font-semibold text-gray-900 dark:text-gray-100">Total</span>
                <span className="font-bold text-gray-900 dark:text-gray-100">
                  {formatPrice(Math.max(0, subtotal - totalDiscount) + estimatedShipping)}
                </span>
              </div>
              {totalDiscount > 0 && (
                <p className="mt-0.5 text-right text-xs text-green-600 dark:text-green-400">
                  <Sparkles className="mr-1 inline h-3 w-3" />
                  You save {formatPrice(totalDiscount)}
                </p>
              )}
            </div>
          </div>

          {/* Promo code section */}
          <div className="mt-4 border-t border-gray-200 pt-4 dark:border-gray-700">
            {appliedPromo ? (
              <div className="flex items-center justify-between rounded-lg border border-green-200 bg-green-50 px-3 py-2.5">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <div>
                    <p className="text-sm font-medium text-green-800">
                      {appliedPromo.code}
                    </p>
                    <p className="text-[11px] text-green-600">
                      {appliedPromo.label}
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleRemovePromo}
                  className="rounded-md p-1 text-green-500 transition-colors hover:bg-green-100 hover:text-green-700"
                  aria-label="Remove promo code"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <>
                <button
                  onClick={() => setPromoOpen(!promoOpen)}
                  className="flex w-full items-center justify-between text-sm"
                >
                  <span className="flex items-center gap-2 font-medium text-gray-700 dark:text-gray-300">
                    <Tag className="h-4 w-4 text-brand-500" />
                    Have a promo code?
                  </span>
                  <ChevronDown
                    className={clsx(
                      "h-4 w-4 text-gray-400 transition-transform",
                      promoOpen && "rotate-180"
                    )}
                  />
                </button>

                <AnimatePresence>
                  {promoOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3">
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={promoInput}
                            onChange={(e) => {
                              setPromoInput(e.target.value.toUpperCase());
                              if (promoError) setPromoError(null);
                            }}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                e.preventDefault();
                                handleApplyPromo();
                              }
                            }}
                            placeholder="Enter code"
                            maxLength={50}
                            className={clsx(
                              "flex-1 rounded-lg border bg-white px-3 py-2 text-sm font-mono uppercase tracking-wider text-gray-900 placeholder:font-sans placeholder:normal-case placeholder:tracking-normal placeholder:text-gray-400 focus:outline-none focus:ring-2 dark:bg-gray-700 dark:text-gray-100 dark:placeholder:text-gray-500",
                              promoError
                                ? "border-red-300 focus:border-red-400 focus:ring-red-200"
                                : "border-gray-300 focus:border-brand-400 focus:ring-brand-200"
                            )}
                            disabled={promoLoading}
                            aria-label="Promo code"
                          />
                          <button
                            onClick={handleApplyPromo}
                            disabled={!promoInput.trim() || promoLoading}
                            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-brand-600"
                          >
                            {promoLoading ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              "Apply"
                            )}
                          </button>
                        </div>

                        <AnimatePresence>
                          {promoError && (
                            <motion.p
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              transition={{ duration: 0.15 }}
                              className="mt-1.5 text-xs text-red-500"
                            >
                              {promoError}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            )}
          </div>

          {/* Gift option */}
          <div className="mt-4 border-t border-gray-200 pt-4 dark:border-gray-700">
            <button
              onClick={() => setIsGift(!isGift)}
              className="flex w-full items-center justify-between text-sm"
            >
              <span className="flex items-center gap-2 font-medium text-gray-700 dark:text-gray-300">
                <Gift className="h-4 w-4 text-accent-500" />
                Send as a gift
              </span>
              <ChevronDown
                className={clsx(
                  "h-4 w-4 text-gray-400 transition-transform",
                  isGift && "rotate-180"
                )}
              />
            </button>

            <AnimatePresence>
              {isGift && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="mt-3 rounded-lg border border-accent-200 bg-accent-50/50 p-3 dark:border-accent-800 dark:bg-accent-950/30">
                    <p className="mb-2 text-xs text-accent-700 dark:text-accent-300">
                      The packing slip will include your message and hide pricing.
                    </p>
                    <Textarea
                      label="Gift message (optional)"
                      placeholder="Happy birthday! Hope you love your custom merch."
                      value={giftMessage}
                      onChange={(e) => setGiftMessage(e.target.value)}
                      maxLength={200}
                      rows={3}
                    />
                    <p className="mt-1 text-right text-xs text-gray-400">
                      {giftMessage.length}/200
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {checkoutError && (
            <div className="mt-4 flex items-start gap-2 rounded-lg bg-red-50 p-3 dark:bg-red-950/50">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
              <p className="text-sm text-red-600">{checkoutError}</p>
            </div>
          )}

          <div className="mt-6">
            <EstimatedDelivery variant="compact" />
          </div>

          <Button
            size="lg"
            className="mt-4 w-full"
            onClick={handleCheckout}
            loading={loading}
          >
            Checkout with Stripe
          </Button>

          <p className="mt-3 text-center text-xs text-gray-400">
            Secure payment via Stripe. Tax calculated at checkout.
          </p>

          <CheckoutTrustSignals />
        </motion.div>
      </div>

      {/* Cross-sell: recommend more products */}
      <CartCrossSell />

      {/* Saved for later: wishlisted products */}
      <SavedForLater />
    </motion.div>
  );
}
