import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function POST(request: NextRequest, { params }: RouteContext) {
  const { id: collectionId } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  // Verify collection ownership
  const { data: collection } = await supabase
    .from("collections")
    .select("id")
    .eq("id", collectionId)
    .eq("user_id", user.id)
    .single();

  if (!collection) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const body: unknown = await request.json();
  const { articleId, bookmarkId } = body as { articleId?: string; bookmarkId?: string };

  if ((!articleId && !bookmarkId) || (articleId && bookmarkId)) {
    return NextResponse.json({ error: "Provide exactly one of articleId or bookmarkId" }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("collection_items")
    .insert({
      collection_id: collectionId,
      article_id: articleId ?? null,
      bookmark_id: bookmarkId ?? null,
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data }, { status: 201 });
}

export async function DELETE(request: NextRequest, { params }: RouteContext) {
  const { id: collectionId } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const itemId = searchParams.get("itemId");
  if (!itemId) return NextResponse.json({ error: "itemId is required" }, { status: 400 });

  // Verify ownership via collection
  const { data: item } = await supabase
    .from("collection_items")
    .select("id, collection:collections(user_id)")
    .eq("id", itemId)
    .eq("collection_id", collectionId)
    .single();

  const col = Array.isArray(item?.collection) ? item.collection[0] : item?.collection;
  if (!item || col?.user_id !== user.id) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const { error } = await supabase.from("collection_items").delete().eq("id", itemId);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data: { success: true } });
}
