import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const [
    { data: taxProfile },
    { data: incomeSources },
    { data: incomeEntries },
    { data: expenseEntries },
    { data: mileageEntries },
  ] = await Promise.all([
    supabase.from("tax_profiles").select("*").eq("user_id", user.id).maybeSingle(),
    supabase.from("income_sources").select("*").eq("user_id", user.id),
    supabase.from("income_entries").select("*").eq("user_id", user.id).order("date"),
    supabase.from("expense_entries").select("*").eq("user_id", user.id).order("date"),
    supabase.from("mileage_entries").select("*").eq("user_id", user.id).order("date"),
  ]);

  const exportData = {
    exported_at: new Date().toISOString(),
    user_email: user.email,
    tax_profile: taxProfile,
    income_sources: incomeSources ?? [],
    income_entries: incomeEntries ?? [],
    expense_entries: expenseEntries ?? [],
    mileage_entries: mileageEntries ?? [],
  };

  return new NextResponse(JSON.stringify(exportData, null, 2), {
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": `attachment; filename="gigledger-export-${new Date().toISOString().slice(0, 10)}.json"`,
    },
  });
}
