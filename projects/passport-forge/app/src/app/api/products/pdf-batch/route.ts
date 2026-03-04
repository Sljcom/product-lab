import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { generateProductPDF } from "@/lib/pdf";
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

  let body: { ids: string[] };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const { ids } = body;

  if (!Array.isArray(ids) || ids.length === 0) {
    return NextResponse.json({ error: "No product IDs provided" }, { status: 400 });
  }

  if (ids.length > 50) {
    return NextResponse.json({ error: "Maximum 50 products per PDF batch" }, { status: 400 });
  }

  const { data: products } = await supabase
    .from("products")
    .select("*")
    .eq("profile_id", user.id)
    .in("id", ids);

  if (!products || products.length === 0) {
    return NextResponse.json({ error: "No products found" }, { status: 404 });
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (!profile) {
    return NextResponse.json({ error: "Profile not found" }, { status: 404 });
  }

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

  try {
    const zip = new JSZip();

    const pdfPromises = (products as Product[]).map(async (product) => {
      const pdfBuffer = await generateProductPDF(
        product,
        profile as Profile,
        baseUrl,
      );
      zip.file(`passport-${product.slug}.pdf`, pdfBuffer);
    });

    await Promise.all(pdfPromises);

    const zipBuffer = await zip.generateAsync({ type: "nodebuffer" });

    return new NextResponse(new Uint8Array(zipBuffer) as unknown as BodyInit, {
      headers: {
        "Content-Type": "application/zip",
        "Content-Disposition": `attachment; filename="passportforge-compliance-reports.zip"`,
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "An unexpected error occurred" },
      { status: 500 },
    );
  }
}
