import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import type { Invoice, InvoiceFormData, InvoiceItemFormData, PaymentFormData } from "@/types/invoice";

async function fetchInvoices(): Promise<Invoice[]> {
  const { data, error } = await supabase
    .from("invoices")
    .select("*, items:invoice_items(*), payments(*)")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data as Invoice[];
}

async function fetchInvoice(id: string): Promise<Invoice> {
  const { data, error } = await supabase
    .from("invoices")
    .select("*, items:invoice_items(*), payments(*)")
    .eq("id", id)
    .single();
  if (error) throw error;
  return data as Invoice;
}

async function createInvoice(formData: InvoiceFormData): Promise<Invoice> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const { data: profile } = await supabase
    .from("profiles")
    .select("invoice_prefix, invoice_next_number")
    .eq("id", user.id)
    .single();

  const prefix = (profile as { invoice_prefix: string } | null)?.invoice_prefix ?? "INV";
  const nextNum = (profile as { invoice_next_number: number } | null)?.invoice_next_number ?? 1;
  const invoiceNumber = `${prefix}-${String(nextNum).padStart(4, "0")}`;

  const { items, ...invoiceData } = formData;

  const { data, error } = await supabase
    .from("invoices")
    .insert({
      ...invoiceData,
      user_id: user.id,
      number: invoiceNumber,
      issue_date: new Date().toISOString().split("T")[0],
    })
    .select()
    .single();
  if (error) throw error;

  const invoice = data as Invoice;

  if (items.length > 0) {
    const lineItems = items.map((item: InvoiceItemFormData, i: number) => ({
      invoice_id: invoice.id,
      description: item.description,
      quantity: item.quantity,
      rate: item.rate,
      position: i,
    }));
    const { error: itemError } = await supabase.from("invoice_items").insert(lineItems);
    if (itemError) throw itemError;
  }

  await supabase
    .from("profiles")
    .update({ invoice_next_number: nextNum + 1 })
    .eq("id", user.id);

  return invoice;
}

async function updateInvoiceStatus({ id, status }: { id: string; status: string }): Promise<void> {
  const updates: Record<string, string> = { status, updated_at: new Date().toISOString() };
  if (status === "sent") {
    updates.sent_at = new Date().toISOString();
  }
  if (status === "paid") {
    updates.paid_at = new Date().toISOString();
  }
  const { error } = await supabase.from("invoices").update(updates).eq("id", id);
  if (error) throw error;
}

async function recordPayment({ invoiceId, ...data }: PaymentFormData & { invoiceId: string }): Promise<void> {
  const { error } = await supabase.from("payments").insert({
    invoice_id: invoiceId,
    amount: data.amount,
    date: data.date,
    method: data.method ?? null,
    notes: data.notes ?? null,
  });
  if (error) throw error;
}

export function useInvoices() {
  const queryClient = useQueryClient();

  const list = useQuery({
    queryKey: ["invoices"],
    queryFn: fetchInvoices,
  });

  const create = useMutation({
    mutationFn: createInvoice,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["invoices"] });
    },
  });

  const updateStatus = useMutation({
    mutationFn: updateInvoiceStatus,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["invoices"] });
    },
  });

  const addPayment = useMutation({
    mutationFn: recordPayment,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["invoices"] });
    },
  });

  return { list, create, updateStatus, addPayment };
}

export function useInvoice(id: string) {
  return useQuery({
    queryKey: ["invoices", id],
    queryFn: () => fetchInvoice(id),
    enabled: !!id,
  });
}
