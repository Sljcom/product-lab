import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { accountSchema } from "@/lib/validators";

export async function PATCH(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json() as unknown;
  const result = accountSchema.safeParse(body);
  if (!result.success) return NextResponse.json({ error: result.error.issues[0]?.message }, { status: 400 });

  const { error } = await supabase.from("sitters").update(result.data).eq("id", user.id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ success: true });
}

export async function DELETE() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  // Delete sitter row (cascades to all related data via ON DELETE CASCADE)
  const { error } = await supabase.from("sitters").delete().eq("id", user.id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  // Delete auth user (requires service role)
  // Note: In production, use the admin client with service_role key
  await supabase.auth.signOut();

  return NextResponse.json({ success: true });
}
