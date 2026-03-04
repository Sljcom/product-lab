import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { generateImage } from "@/lib/replicate";
import { createServerClient } from "@/lib/supabase/server";

const GenerateSchema = z.object({
  prompt: z.string().min(1).max(500).trim(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = GenerateSchema.safeParse(body);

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
      .eq("type", "generate")
      .gte("created_at", `${today}T00:00:00Z`);

    if (count !== null && count >= 5) {
      return NextResponse.json(
        { error: "Daily AI generation limit reached (5/day). Try again tomorrow." },
        { status: 429 }
      );
    }

    const images = await generateImage(result.data.prompt);

    // Log usage
    await supabase.from("ai_usage").insert({
      type: "generate",
      cost_usd: 0.08,
    });

    return NextResponse.json({ images });
  } catch (error) {
    console.error("AI generate error:", error);
    return NextResponse.json(
      { error: "Image generation failed. Please try again." },
      { status: 500 }
    );
  }
}
