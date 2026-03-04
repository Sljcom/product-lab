import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { generateQRCodePNG, generateQRCodeSVG } from "@/lib/qr";
import type { Product, Profile } from "@/types/database";
import JSZip from "jszip";

export async function POST(request: NextRequest) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { ids: string[]; format?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const { ids, format = "png" } = body;

  if (!Array.isArray(ids) || ids.length === 0) {
    return NextResponse.json({ error: "No product IDs provided" }, { status: 400 });
  }

  if (ids.length > 100) {
    return NextResponse.json({ error: "Maximum 100 products per batch" }, { status: 400 });
  }

  if (format !== "png" && format !== "svg") {
    return NextResponse.json({ error: "Format must be png or svg" }, { status: 400 });
  }

  const { data: products } = await supabase
    .from("products")
    .select("id, slug, name")
    .eq("profile_id", user.id)
    .in("id", ids);

  if (!products || products.length === 0) {
    return NextResponse.json({ error: "No products found" }, { status: 404 });
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("brand_name")
    .eq("id", user.id)
    .single();

  const brandSlug =
    (profile as Profile | null)?.brand_name?.toLowerCase().replace(/\s+/g, "-") ?? "brand";
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

  const zip = new JSZip();

  const qrPromises = (products as Pick<Product, "id" | "slug" | "name">[]).map(async (product) => {
    const passportUrl = `${baseUrl}/p/${brandSlug}/${product.slug}`;

    if (format === "svg") {
      const svg = await generateQRCodeSVG(passportUrl);
      zip.file(`qr-${product.slug}.svg`, svg);
    } else {
      const png = await generateQRCodePNG(passportUrl);
      zip.file(`qr-${product.slug}.png`, png);
    }
  });

  await Promise.all(qrPromises);

  const zipBuffer = await zip.generateAsync({ type: "nodebuffer" });

  return new NextResponse(new Uint8Array(zipBuffer) as unknown as BodyInit, {
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="passportforge-qr-codes.zip"`,
    },
  });
}
