import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase/server";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/svg+xml"];
const MAX_UPLOADS_PER_DAY = 50;

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json({ error: "File too large (max 10MB)" }, { status: 400 });
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json(
        { error: "Invalid file type. Use JPG, PNG, or SVG." },
        { status: 400 }
      );
    }

    const supabase = createServerClient();

    // Simple daily upload rate limit via ai_usage table
    const today = new Date().toISOString().split("T")[0];
    const { count } = await supabase
      .from("ai_usage")
      .select("*", { count: "exact", head: true })
      .eq("type", "upload")
      .gte("created_at", `${today}T00:00:00Z`);

    if (count !== null && count >= MAX_UPLOADS_PER_DAY) {
      return NextResponse.json(
        { error: "Daily upload limit reached. Try again tomorrow." },
        { status: 429 }
      );
    }

    const ext = file.name.split(".").pop() ?? "png";
    const fileName = `${crypto.randomUUID()}.${ext}`;

    const arrayBuffer = await file.arrayBuffer();
    const buffer = new Uint8Array(arrayBuffer);

    const { data, error } = await supabase.storage
      .from("designs")
      .upload(`uploads/${fileName}`, buffer, {
        contentType: file.type,
        upsert: false,
      });

    if (error) {
      console.error("Upload error:", error);
      return NextResponse.json({ error: "Upload failed" }, { status: 500 });
    }

    // Log upload for rate limiting
    await supabase.from("ai_usage").insert({
      type: "upload",
      cost_usd: 0,
    });

    const { data: publicUrl } = supabase.storage
      .from("designs")
      .getPublicUrl(data.path);

    return NextResponse.json({ url: publicUrl.publicUrl });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
