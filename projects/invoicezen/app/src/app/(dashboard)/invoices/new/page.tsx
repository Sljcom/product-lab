import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { InvoiceForm } from "./InvoiceForm";

export const metadata = { title: "New Invoice" };

export default async function NewInvoicePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (!profile) redirect("/onboarding");

  const { data: clients } = await supabase
    .from("clients")
    .select("id, name, email")
    .eq("user_id", user.id)
    .eq("archived", false)
    .order("name");

  return (
    <InvoiceForm
      clients={clients ?? []}
      defaultTaxRate={profile.default_tax_rate ?? 0}
      defaultPaymentTerms={profile.default_payment_terms ?? "Net 30"}
      defaultNotes={profile.default_notes ?? ""}
      defaultCurrency={profile.default_currency ?? "USD"}
    />
  );
}
