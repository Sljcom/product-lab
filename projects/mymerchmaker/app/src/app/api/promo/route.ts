import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { validatePromoCode } from "@/lib/promoCodes";

const PromoSchema = z.object({
  code: z.string().min(1).max(50),
  subtotal: z.number().int().min(0),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = PromoSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: "Invalid request" },
        { status: 400 }
      );
    }

    const promoResult = validatePromoCode(result.data.code, result.data.subtotal);

    return NextResponse.json(promoResult);
  } catch {
    return NextResponse.json(
      { error: "Failed to validate promo code" },
      { status: 500 }
    );
  }
}
