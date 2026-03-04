import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { InvoicesList } from "./InvoicesList";

export const metadata = { title: "Invoices" };

export default async function InvoicesPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: invoices } = await supabase
    .from("invoices")
    .select("*, client:clients(id, name, email)")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  const { data: profile } = await supabase
    .from("profiles")
    .select("plan, invoice_count_this_month, invoice_month")
    .eq("id", user.id)
    .single();

  return (
    <InvoicesList
      invoices={invoices ?? []}
      plan={profile?.plan ?? "free"}
      invoiceCount={profile?.invoice_count_this_month ?? 0}
      invoiceMonth={profile?.invoice_month ?? ""}
    />
  );
}
