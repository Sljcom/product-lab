import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function DELETE() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  // Delete all user data (RLS on delete cascade handles most, but we explicitly delete rows)
  await Promise.all([
    supabase.from("income_entries").delete().eq("user_id", user.id),
    supabase.from("expense_entries").delete().eq("user_id", user.id),
    supabase.from("mileage_entries").delete().eq("user_id", user.id),
    supabase.from("income_sources").delete().eq("user_id", user.id),
    supabase.from("tax_profiles").delete().eq("user_id", user.id),
  ]);

  // Sign out
  await supabase.auth.signOut();

  // Note: Full auth user deletion requires service role key + admin API
  // In production: call supabase.auth.admin.deleteUser(user.id) with service role client

  return new NextResponse(null, { status: 204 });
}
