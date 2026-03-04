import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createCollectionSchema } from "@/schemas/collection";
import { TIER_LIMITS } from "@/lib/constants";

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { data, error } = await supabase
    .from("collections")
    .select("*, item_count:collection_items(count)")
    .eq("user_id", user.id)
    .order("position");

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data });
}

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body: unknown = await request.json();
  const parsed = createCollectionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid input" }, { status: 400 });
  }

  // Check tier limit
  const { data: profile } = await supabase
    .from("profiles")
    .select("subscription_tier, collection_count")
    .eq("id", user.id)
    .single();

  const tier = (profile?.subscription_tier ?? "free") as keyof typeof TIER_LIMITS;
  const limit = TIER_LIMITS[tier].collections;
  if (limit !== Infinity && (profile?.collection_count ?? 0) >= limit) {
    return NextResponse.json(
      { error: `Collection limit reached for ${tier} plan.` },
      { status: 403 }
    );
  }

  const { data, error } = await supabase
    .from("collections")
    .insert({ user_id: user.id, ...parsed.data })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data }, { status: 201 });
}
