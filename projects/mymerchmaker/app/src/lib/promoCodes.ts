/**
 * Promo code definitions and validation logic.
 * Server-side only — never import this in client components.
 *
 * To add new promo codes, add entries to the PROMO_CODES array below.
 * In production, these could be moved to a database table.
 */

interface PromoCodeDefinition {
  /** The code users type (case-insensitive, stored uppercase) */
  code: string;
  /** Human-readable label */
  label: string;
  /** Discount type */
  type: "percentage" | "fixed";
  /** Discount value — percentage (0-100) or fixed amount in cents */
  value: number;
  /** Minimum cart subtotal in cents to apply this code (0 = no minimum) */
  minSubtotal: number;
  /** Maximum discount in cents (only relevant for percentage; 0 = no cap) */
  maxDiscount: number;
  /** Whether this code is currently active */
  active: boolean;
  /** Optional expiration date (ISO string). null = never expires */
  expiresAt: string | null;
}

export interface PromoCodeResult {
  valid: boolean;
  code: string;
  label: string;
  type: "percentage" | "fixed";
  value: number;
  discountAmount: number;
  error?: string;
}

const PROMO_CODES: PromoCodeDefinition[] = [
  {
    code: "WELCOME10",
    label: "Welcome discount — 10% off",
    type: "percentage",
    value: 10,
    minSubtotal: 0,
    maxDiscount: 5000, // max $50 discount
    active: true,
    expiresAt: null,
  },
  {
    code: "MERCH20",
    label: "20% off your order",
    type: "percentage",
    value: 20,
    minSubtotal: 2000, // min $20 subtotal
    maxDiscount: 10000, // max $100 discount
    active: true,
    expiresAt: null,
  },
  {
    code: "FIRST5",
    label: "$5 off your first order",
    type: "fixed",
    value: 500, // $5.00 in cents
    minSubtotal: 1500, // min $15 subtotal
    maxDiscount: 0,
    active: true,
    expiresAt: null,
  },
];

export function validatePromoCode(
  code: string,
  subtotalCents: number
): PromoCodeResult {
  const normalizedCode = code.trim().toUpperCase();

  if (!normalizedCode) {
    return {
      valid: false,
      code: normalizedCode,
      label: "",
      type: "percentage",
      value: 0,
      discountAmount: 0,
      error: "Please enter a promo code",
    };
  }

  const promo = PROMO_CODES.find((p) => p.code === normalizedCode);

  if (!promo) {
    return {
      valid: false,
      code: normalizedCode,
      label: "",
      type: "percentage",
      value: 0,
      discountAmount: 0,
      error: "Invalid promo code",
    };
  }

  if (!promo.active) {
    return {
      valid: false,
      code: normalizedCode,
      label: "",
      type: "percentage",
      value: 0,
      discountAmount: 0,
      error: "This promo code is no longer active",
    };
  }

  if (promo.expiresAt && new Date(promo.expiresAt) < new Date()) {
    return {
      valid: false,
      code: normalizedCode,
      label: "",
      type: "percentage",
      value: 0,
      discountAmount: 0,
      error: "This promo code has expired",
    };
  }

  if (subtotalCents < promo.minSubtotal) {
    return {
      valid: false,
      code: normalizedCode,
      label: promo.label,
      type: promo.type,
      value: promo.value,
      discountAmount: 0,
      error: `Minimum order of $${(promo.minSubtotal / 100).toFixed(2)} required`,
    };
  }

  let discountAmount: number;
  if (promo.type === "percentage") {
    discountAmount = Math.round((subtotalCents * promo.value) / 100);
    if (promo.maxDiscount > 0) {
      discountAmount = Math.min(discountAmount, promo.maxDiscount);
    }
  } else {
    discountAmount = promo.value;
  }

  // Discount cannot exceed subtotal
  discountAmount = Math.min(discountAmount, subtotalCents);

  return {
    valid: true,
    code: normalizedCode,
    label: promo.label,
    type: promo.type,
    value: promo.value,
    discountAmount,
  };
}
