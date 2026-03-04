import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { removeBackground } from "@/lib/replicate";
import { createServerClient } from "@/lib/supabase/server";

const RemoveBgSchema = z.object({
  image_url: z.string().url(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = RemoveBgSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: "Invalid input", details: result.error.flatten() },
        { status: 400 }
      );
    }

    // Rate limit: 20 background removals per day (generous but capped)
    const supabase = createServerClient();
    const today = new Date().toISOString().split("T")[0];

    const { count } = await supabase
      .from("ai_usage")
      .select("*", { count: "exact", head: true })
      .eq("type", "remove_bg")
      .gte("created_at", `${today}T00:00:00Z`);

    if (count !== null && count >= 20) {
      return NextResponse.json(
        { error: "Daily background removal limit reached. Try again tomorrow." },
        { status: 429 }
      );
    }

    const imageUrl = await removeBackground(result.data.image_url);

    // Log usage
    await supabase.from("ai_usage").insert({
      type: "remove_bg",
      cost_usd: 0.001,
    });

    return NextResponse.json({ image_url: imageUrl });
  } catch (error) {
    console.error("Background removal error:", error);
    return NextResponse.json(
      { error: "Background removal failed. Please try again." },
      { status: 500 }
    );
  }
}
