"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { invoiceSchema } from "@/lib/validations";
import { generateInvoiceNumber, getCurrentMonth } from "@/lib/utils";
import { FREE_INVOICE_LIMIT } from "@/lib/constants";
import type { InvoiceStatus } from "@/types/database";

export async function createInvoice(data: {
  client_id: string;
  issue_date: string;
  due_date: string;
  tax_rate: number;
  notes?: string;
  payment_terms?: string;
  template?: string;
  line_items: Array<{ description: string; quantity: number; rate: number }>;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  // Get profile for invoice count and plan
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (!profile) return { error: "Profile not found. Complete onboarding first." };

  // Check free tier limit
  const currentMonth = getCurrentMonth();
  const invoiceCount = profile.invoice_month === currentMonth
    ? profile.invoice_count_this_month
    : 0;

  if (profile.plan === "free" && invoiceCount >= FREE_INVOICE_LIMIT) {
    return { error: "Free tier limit reached. Upgrade to Pro for unlimited invoices." };
  }

  // Get total invoice count for numbering
  const { count: totalCount } = await supabase
    .from("invoices")
    .select("id", { count: "exact", head: true })
    .eq("user_id", user.id);

  const invoiceNumber = generateInvoiceNumber((totalCount ?? 0) + 1);

  // Validate
  const parsed = invoiceSchema.safeParse({
    ...data,
    invoice_number: invoiceNumber,
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  // Calculate totals
  const lineItems = parsed.data.line_items.map((item, i) => ({
    ...item,
    amount: item.quantity * item.rate,
    sort_order: i,
  }));

  const subtotal = lineItems.reduce((sum, item) => sum + item.amount, 0);
  const taxRate = parsed.data.tax_rate ?? 0;
  const taxAmount = subtotal * (taxRate / 100);
  const total = subtotal + taxAmount;

  // Create invoice
  const { data: invoice, error: invoiceError } = await supabase
    .from("invoices")
    .insert({
      user_id: user.id,
      client_id: parsed.data.client_id,
      invoice_number: invoiceNumber,
      status: "draft" as InvoiceStatus,
      issue_date: parsed.data.issue_date,
      due_date: parsed.data.due_date,
      subtotal,
      tax_rate: taxRate,
      tax_amount: taxAmount,
      total,
      currency: profile.default_currency ?? "USD",
      notes: parsed.data.notes ?? null,
      payment_terms: parsed.data.payment_terms ?? null,
      template: parsed.data.template ?? "classic",
    })
    .select()
    .single();

  if (invoiceError) return { error: invoiceError.message };

  // Create line items
  const { error: lineItemsError } = await supabase
    .from("line_items")
    .insert(
      lineItems.map((item) => ({
        invoice_id: invoice.id,
        description: item.description,
        quantity: item.quantity,
        rate: item.rate,
        amount: item.amount,
        sort_order: item.sort_order,
      }))
    );

  if (lineItemsError) return { error: lineItemsError.message };

  // Update invoice count
  await supabase
    .from("profiles")
    .update({
      invoice_count_this_month: profile.invoice_month === currentMonth
        ? profile.invoice_count_this_month + 1
        : 1,
      invoice_month: currentMonth,
    })
    .eq("id", user.id);

  revalidatePath("/invoices");
  revalidatePath("/dashboard");
  redirect(`/invoices/${invoice.id}`);
}

export async function updateInvoice(
  invoiceId: string,
  data: {
    client_id: string;
    issue_date: string;
    due_date: string;
    tax_rate: number;
    notes?: string;
    payment_terms?: string;
    template?: string;
    line_items: Array<{ description: string; quantity: number; rate: number }>;
  }
) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  // Verify ownership
  const { data: existing } = await supabase
    .from("invoices")
    .select("id, status, invoice_number")
    .eq("id", invoiceId)
    .eq("user_id", user.id)
    .single();

  if (!existing) return { error: "Invoice not found" };
  if (existing.status === "paid" || existing.status === "void") {
    return { error: "Cannot edit a paid or voided invoice" };
  }

  const parsed = invoiceSchema.safeParse({
    ...data,
    invoice_number: existing.invoice_number,
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  const lineItems = parsed.data.line_items.map((item, i) => ({
    ...item,
    amount: item.quantity * item.rate,
    sort_order: i,
  }));

  const subtotal = lineItems.reduce((sum, item) => sum + item.amount, 0);
  const taxRate = parsed.data.tax_rate ?? 0;
  const taxAmount = subtotal * (taxRate / 100);
  const total = subtotal + taxAmount;

  // Update invoice
  const { error: updateError } = await supabase
    .from("invoices")
    .update({
      client_id: parsed.data.client_id,
      issue_date: parsed.data.issue_date,
      due_date: parsed.data.due_date,
      subtotal,
      tax_rate: taxRate,
      tax_amount: taxAmount,
      total,
      notes: parsed.data.notes ?? null,
      payment_terms: parsed.data.payment_terms ?? null,
      template: parsed.data.template ?? "classic",
      updated_at: new Date().toISOString(),
    })
    .eq("id", invoiceId)
    .eq("user_id", user.id);

  if (updateError) return { error: updateError.message };

  // Replace line items
  await supabase.from("line_items").delete().eq("invoice_id", invoiceId);
  const { error: lineItemsError } = await supabase
    .from("line_items")
    .insert(
      lineItems.map((item) => ({
        invoice_id: invoiceId,
        description: item.description,
        quantity: item.quantity,
        rate: item.rate,
        amount: item.amount,
        sort_order: item.sort_order,
      }))
    );

  if (lineItemsError) return { error: lineItemsError.message };

  revalidatePath("/invoices");
  revalidatePath(`/invoices/${invoiceId}`);
  revalidatePath("/dashboard");
  return { success: true };
}

export async function updateInvoiceStatus(invoiceId: string, status: InvoiceStatus) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const updateData: Record<string, string> = {
    status,
    updated_at: new Date().toISOString(),
  };

  if (status === "paid") updateData.paid_at = new Date().toISOString();
  if (status === "sent") updateData.sent_at = new Date().toISOString();

  const { error } = await supabase
    .from("invoices")
    .update(updateData)
    .eq("id", invoiceId)
    .eq("user_id", user.id);

  if (error) return { error: error.message };

  revalidatePath("/invoices");
  revalidatePath(`/invoices/${invoiceId}`);
  revalidatePath("/dashboard");
  return { success: true };
}

export async function duplicateInvoice(invoiceId: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  // Fetch original
  const { data: original } = await supabase
    .from("invoices")
    .select("*, line_items(*)")
    .eq("id", invoiceId)
    .eq("user_id", user.id)
    .single();

  if (!original) return { error: "Invoice not found" };

  // Get count for new number
  const { count } = await supabase
    .from("invoices")
    .select("id", { count: "exact", head: true })
    .eq("user_id", user.id);

  const invoiceNumber = generateInvoiceNumber((count ?? 0) + 1);

  // Create duplicate
  const { data: newInvoice, error: createError } = await supabase
    .from("invoices")
    .insert({
      user_id: user.id,
      client_id: original.client_id,
      invoice_number: invoiceNumber,
      status: "draft" as InvoiceStatus,
      issue_date: new Date().toISOString().split("T")[0],
      due_date: new Date(Date.now() + 30 * 86400000).toISOString().split("T")[0],
      subtotal: original.subtotal,
      tax_rate: original.tax_rate,
      tax_amount: original.tax_amount,
      total: original.total,
      currency: original.currency,
      notes: original.notes,
      payment_terms: original.payment_terms,
      template: original.template,
    })
    .select()
    .single();

  if (createError) return { error: createError.message };

  // Duplicate line items
  if (original.line_items?.length) {
    await supabase.from("line_items").insert(
      original.line_items.map((item: { description: string; quantity: number; rate: number; amount: number; sort_order: number }) => ({
        invoice_id: newInvoice.id,
        description: item.description,
        quantity: item.quantity,
        rate: item.rate,
        amount: item.amount,
        sort_order: item.sort_order,
      }))
    );
  }

  revalidatePath("/invoices");
  redirect(`/invoices/${newInvoice.id}`);
}

export async function voidInvoice(invoiceId: string) {
  return updateInvoiceStatus(invoiceId, "void");
}
