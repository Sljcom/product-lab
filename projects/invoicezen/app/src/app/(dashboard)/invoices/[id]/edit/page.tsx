import { redirect, notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { EditInvoiceForm } from "./EditInvoiceForm";

interface PageProps {
  params: Promise<{ id: string }>;
}

export const metadata = { title: "Edit Invoice" };

export default async function EditInvoicePage({ params }: PageProps) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: invoice } = await supabase
    .from("invoices")
    .select("*, line_items(*), client:clients(id, name, email)")
    .eq("id", id)
    .eq("user_id", user.id)
    .single();

  if (!invoice) notFound();

  if (invoice.status === "paid" || invoice.status === "void") {
    redirect(`/invoices/${id}`);
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("default_currency")
    .eq("id", user.id)
    .single();

  const { data: clients } = await supabase
    .from("clients")
    .select("id, name, email")
    .eq("user_id", user.id)
    .eq("archived", false)
    .order("name");

  return (
    <EditInvoiceForm
      invoice={invoice}
      clients={clients ?? []}
      defaultCurrency={profile?.default_currency ?? "USD"}
    />
  );
}
