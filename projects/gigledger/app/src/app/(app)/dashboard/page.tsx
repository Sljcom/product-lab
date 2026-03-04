import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { DashboardClient } from "./DashboardClient";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  // Fetch all data server-side
  const [
    { data: taxProfile },
    { data: incomeSources },
    { data: incomeEntries },
    { data: expenseEntries },
    { data: mileageEntries },
  ] = await Promise.all([
    supabase.from("tax_profiles").select("*").eq("user_id", user.id).maybeSingle(),
    supabase.from("income_sources").select("*").eq("user_id", user.id).is("archived_at", null),
    supabase.from("income_entries").select("*").eq("user_id", user.id).gte("date", `${new Date().getFullYear()}-01-01`),
    supabase.from("expense_entries").select("*").eq("user_id", user.id).gte("date", `${new Date().getFullYear()}-01-01`),
    supabase.from("mileage_entries").select("*").eq("user_id", user.id).gte("date", `${new Date().getFullYear()}-01-01`),
  ]);

  return (
    <DashboardClient
      taxProfile={taxProfile}
      incomeSources={incomeSources ?? []}
      incomeEntries={incomeEntries ?? []}
      expenseEntries={expenseEntries ?? []}
      mileageEntries={mileageEntries ?? []}
      taxYear={new Date().getFullYear()}
    />
  );
}
