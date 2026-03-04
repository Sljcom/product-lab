import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createGroupSchema } from "@/lib/validation";
import { slugify } from "@/lib/utils";

export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const { searchParams } = new URL(request.url);

  const category = searchParams.get("category");
  const location = searchParams.get("location");
  const q = searchParams.get("q");
  const page = parseInt(searchParams.get("page") ?? "1", 10);
  const limit = 20;
  const offset = (page - 1) * limit;

  let query = supabase
    .from("groups")
    .select("*", { count: "exact" })
    .eq("is_public", true)
    .order("member_count", { ascending: false })
    .range(offset, offset + limit - 1);

  if (category) {
    query = query.eq("category", category);
  }
  if (location) {
    query = query.ilike("location", `%${location}%`);
  }
  if (q) {
    query = query.or(`name.ilike.%${q}%,description.ilike.%${q}%`);
  }

  const { data, error, count } = await query;

  if (error) {
    return NextResponse.json({ error: "Failed to fetch groups" }, { status: 500 });
  }

  return NextResponse.json({
    groups: data,
    total: count ?? 0,
    page,
    totalPages: Math.ceil((count ?? 0) / limit),
  });
}

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const result = createGroupSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json(
      { error: "Invalid input", details: result.error.flatten() },
      { status: 400 }
    );
  }

  // Generate unique slug
  let slug = slugify(result.data.name);
  let slugSuffix = 0;
  let slugExists = true;

  while (slugExists) {
    const checkSlug = slugSuffix > 0 ? `${slug}-${slugSuffix}` : slug;
    const { data: existing } = await supabase
      .from("groups")
      .select("id")
      .eq("slug", checkSlug)
      .single();

    if (!existing) {
      slug = checkSlug;
      slugExists = false;
    } else {
      slugSuffix++;
    }
  }

  // Create group
  const { data: group, error: groupError } = await supabase
    .from("groups")
    .insert({
      slug,
      name: result.data.name,
      description: result.data.description ?? null,
      category: result.data.category,
      location: result.data.location,
      is_public: result.data.is_public,
      organizer_id: user.id,
      member_count: 1,
    })
    .select()
    .single();

  if (groupError) {
    return NextResponse.json(
      { error: "Failed to create group" },
      { status: 500 }
    );
  }

  // Add organizer as member
  await supabase.from("group_members").insert({
    group_id: group.id,
    user_id: user.id,
    role: "organizer" as const,
  });

  return NextResponse.json(group, { status: 201 });
}
