import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { generateQRCodePNG, generateQRCodeSVG } from "@/lib/qr";
import type { Product, Profile } from "@/types/database";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data: product } = await supabase
    .from("products")
    .select("slug, profile_id")
    .eq("id", id)
    .eq("profile_id", user.id)
    .single();

  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("brand_name")
    .eq("id", user.id)
    .single();

  const brandSlug = (profile as Profile | null)?.brand_name?.toLowerCase().replace(/\s+/g, "-") ?? "brand";
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const passportUrl = `${baseUrl}/p/${brandSlug}/${(product as Product).slug}`;

  const format = request.nextUrl.searchParams.get("format") ?? "png";

  if (format === "svg") {
    const svg = await generateQRCodeSVG(passportUrl);
    return new NextResponse(svg, {
      headers: {
        "Content-Type": "image/svg+xml",
        "Content-Disposition": `attachment; filename="qr-${(product as Product).slug}.svg"`,
      },
    });
  }

  const png = await generateQRCodePNG(passportUrl);
  return new NextResponse(new Uint8Array(png), {
    headers: {
      "Content-Type": "image/png",
      "Content-Disposition": `attachment; filename="qr-${(product as Product).slug}.png"`,
    },
  });
}
