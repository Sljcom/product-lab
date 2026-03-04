import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [profileRes, productsRes, subscriptionsRes] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", user.id).single(),
    supabase.from("products").select("*").eq("profile_id", user.id),
    supabase.from("subscriptions").select("*").eq("profile_id", user.id),
  ]);

  const exportData = {
    exportDate: new Date().toISOString(),
    account: {
      email: user.email,
      created_at: user.created_at,
    },
    profile: profileRes.data,
    products: productsRes.data,
    subscriptions: subscriptionsRes.data,
  };

  return NextResponse.json(exportData, {
    headers: {
      "Content-Disposition": `attachment; filename="passport-forge-data-${Date.now()}.json"`,
    },
  });
}
