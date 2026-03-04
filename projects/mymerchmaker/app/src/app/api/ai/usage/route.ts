import { NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase/server";

interface UsageCounts {
  generate: number;
  style_transfer: number;
  remove_bg: number;
}

const LIMITS: UsageCounts = {
  generate: 5,
  style_transfer: 3,
  remove_bg: 20,
};

export async function GET() {
  try {
    const supabase = createServerClient();
    const today = new Date().toISOString().split("T")[0];

    const [generateResult, styleResult, bgResult] = await Promise.all([
      supabase
        .from("ai_usage")
        .select("*", { count: "exact", head: true })
        .eq("type", "generate")
        .gte("created_at", `${today}T00:00:00Z`),
      supabase
        .from("ai_usage")
        .select("*", { count: "exact", head: true })
        .eq("type", "style_transfer")
        .gte("created_at", `${today}T00:00:00Z`),
      supabase
        .from("ai_usage")
        .select("*", { count: "exact", head: true })
        .eq("type", "remove_bg")
        .gte("created_at", `${today}T00:00:00Z`),
    ]);

    const used: UsageCounts = {
      generate: generateResult.count ?? 0,
      style_transfer: styleResult.count ?? 0,
      remove_bg: bgResult.count ?? 0,
    };

    return NextResponse.json({ used, limits: LIMITS });
  } catch (error) {
    console.error("AI usage check error:", error);
    return NextResponse.json(
      { error: "Could not fetch usage data" },
      { status: 500 }
    );
  }
}
