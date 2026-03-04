import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { styleTransfer } from "@/lib/replicate";
import { createServerClient } from "@/lib/supabase/server";

const StyleSchema = z.object({
  image_url: z.string().url(),
  style: z.enum(["cartoon", "pop-art", "watercolor", "line-art", "pixel-art", "sticker"]),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = StyleSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: "Invalid input", details: result.error.flatten() },
        { status: 400 }
      );
    }

    // Check AI usage limits
    const supabase = createServerClient();
    const today = new Date().toISOString().split("T")[0];

    const { count } = await supabase
      .from("ai_usage")
      .select("*", { count: "exact", head: true })
      .eq("type", "style_transfer")
      .gte("created_at", `${today}T00:00:00Z`);

    if (count !== null && count >= 3) {
      return NextResponse.json(
        { error: "Daily style transfer limit reached (3/day). Try again tomorrow." },
        { status: 429 }
      );
    }

    const imageUrl = await styleTransfer(result.data.image_url, result.data.style);

    // Log usage
    await supabase.from("ai_usage").insert({
      type: "style_transfer",
      cost_usd: 0.03,
    });

    return NextResponse.json({ image_url: imageUrl });
  } catch (error) {
    console.error("Style transfer error:", error);
    return NextResponse.json(
      { error: "Style transfer failed. Please try again." },
      { status: 500 }
    );
  }
}
