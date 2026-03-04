import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { generateSlug } from "@/lib/slug";
import type { Product } from "@/types/database";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function POST(_request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Fetch the source product
  const { data: source, error: fetchError } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .eq("profile_id", user.id)
    .single();

  if (fetchError || !source) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  const product = source as Product;

  // Check product limit for free plan
  const { data: profile } = await supabase
    .from("profiles")
    .select("plan")
    .eq("id", user.id)
    .single();

  if (profile?.plan === "free") {
    const { count } = await supabase
      .from("products")
      .select("*", { count: "exact", head: true })
      .eq("profile_id", user.id);

    if (count !== null && count >= 10) {
      return NextResponse.json(
        { error: "Free plan limit reached. Upgrade to Pro for unlimited products." },
        { status: 403 },
      );
    }
  }

  // Generate a unique slug for the duplicate
  const baseSlug = generateSlug(`${product.name} copy`);
  let slug = baseSlug;
  let attempt = 0;

  // Ensure slug uniqueness by checking existing slugs
  while (attempt < 50) {
    const candidateSlug = attempt === 0 ? slug : `${baseSlug}-${attempt}`;
    const { data: existing } = await supabase
      .from("products")
      .select("id")
      .eq("profile_id", user.id)
      .eq("slug", candidateSlug)
      .maybeSingle();

    if (!existing) {
      slug = candidateSlug;
      break;
    }
    attempt++;
  }

  // Insert the duplicate as a draft
  const { data: duplicate, error: insertError } = await supabase
    .from("products")
    .insert({
      profile_id: user.id,
      name: `${product.name} (Copy)`,
      slug,
      description: product.description,
      category: product.category,
      sku: null, // SKU should be unique per product, don't copy
      photos: product.photos,
      materials: product.materials,
      manufacturing_country: product.manufacturing_country,
      manufacturing_city: product.manufacturing_city,
      origin_story: product.origin_story,
      care_instructions: product.care_instructions,
      repair_guidance: product.repair_guidance,
      end_of_life: product.end_of_life,
      weight_grams: product.weight_grams,
      dimensions: product.dimensions,
      certifications: product.certifications,
      compliance_status: product.compliance_status,
      compliance_details: product.compliance_details,
      status: "draft", // Always start as draft
      published_at: null,
    })
    .select()
    .single();

  if (insertError) {
    console.error("[products/duplicate]", insertError.message);
    return NextResponse.json({ error: "An unexpected error occurred" }, { status: 500 });
  }

  return NextResponse.json(duplicate, { status: 201 });
}
