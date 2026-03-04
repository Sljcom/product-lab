import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { TaxQuarterlyClient } from "./TaxQuarterlyClient";

export const metadata: Metadata = { title: "Quarterly Taxes" };

export default async function TaxQuarterlyPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const taxYear = new Date().getFullYear();

  const [
    { data: taxProfile },
    { data: incomeEntries },
    { data: expenseEntries },
    { data: mileageEntries },
  ] = await Promise.all([
    supabase.from("tax_profiles").select("*").eq("user_id", user.id).maybeSingle(),
    supabase.from("income_entries").select("*").eq("user_id", user.id).gte("date", `${taxYear}-01-01`),
    supabase.from("expense_entries").select("*").eq("user_id", user.id).gte("date", `${taxYear}-01-01`),
    supabase.from("mileage_entries").select("*").eq("user_id", user.id).gte("date", `${taxYear}-01-01`),
  ]);

  return (
    <TaxQuarterlyClient
      taxProfile={taxProfile}
      incomeEntries={incomeEntries ?? []}
      expenseEntries={expenseEntries ?? []}
      mileageEntries={mileageEntries ?? []}
      taxYear={taxYear}
    />
  );
}
