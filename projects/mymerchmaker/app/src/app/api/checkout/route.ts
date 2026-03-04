import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { stripe } from "@/lib/stripe";
import { validatePromoCode } from "@/lib/promoCodes";

const CheckoutItemSchema = z.object({
  product_title: z.string(),
  variant_title: z.string(),
  quantity: z.number().int().min(1).max(99),
  unit_price: z.number().int().min(1),
  mockup_url: z.string(),
});

const CheckoutSchema = z.object({
  items: z.array(CheckoutItemSchema).min(1).max(50),
  is_gift: z.boolean().optional().default(false),
  gift_message: z.string().max(200).nullable().optional().default(null),
  promo_code: z.string().max(50).nullable().optional().default(null),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = CheckoutSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: "Invalid checkout data", details: result.error.flatten() },
        { status: 400 }
      );
    }

    const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

    // Calculate subtotal for promo validation
    const subtotal = result.data.items.reduce(
      (sum, item) => sum + item.unit_price * item.quantity,
      0
    );

    // Validate promo code if provided (re-validate server-side for security)
    let discountAmount = 0;
    let promoCode = "";
    let promoLabel = "";
    if (result.data.promo_code) {
      const promoResult = validatePromoCode(result.data.promo_code, subtotal);
      if (promoResult.valid) {
        discountAmount = promoResult.discountAmount;
        promoCode = promoResult.code;
        promoLabel = promoResult.label;
      }
    }

    // Apply discount proportionally across line items if applicable
    const discountRatio = discountAmount > 0 ? discountAmount / subtotal : 0;

    const lineItems = result.data.items.map((item) => {
      let adjustedPrice = item.unit_price;
      if (discountRatio > 0) {
        adjustedPrice = Math.max(1, Math.round(item.unit_price * (1 - discountRatio)));
      }

      return {
        price_data: {
          currency: "usd" as const,
          product_data: {
            name: promoCode
              ? `${item.product_title} — ${item.variant_title} (${promoCode} applied)`
              : `${item.product_title} — ${item.variant_title}`,
            images: item.mockup_url ? [item.mockup_url] : undefined,
          },
          unit_amount: adjustedPrice,
        },
        quantity: item.quantity,
      };
    });

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      shipping_address_collection: {
        allowed_countries: [
          "US", "CA", "GB", "DE", "FR", "AU", "NL", "SE", "NO", "DK",
          "FI", "IE", "AT", "BE", "CH", "ES", "IT", "PT", "NZ",
        ],
      },
      line_items: lineItems,
      metadata: {
        is_gift: result.data.is_gift ? "true" : "false",
        ...(result.data.gift_message ? { gift_message: result.data.gift_message } : {}),
        ...(promoCode ? { promo_code: promoCode, promo_label: promoLabel, discount_cents: String(discountAmount) } : {}),
      },
      success_url: `${appUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl}/cart`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Checkout error:", error);
    return NextResponse.json(
      { error: "Failed to create checkout session" },
      { status: 500 }
    );
  }
}
