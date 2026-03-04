"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { profileSchema } from "@/lib/validations";

export async function setupProfile(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const raw = {
    business_name: formData.get("business_name"),
    business_email: formData.get("business_email") || user.email,
    business_phone: formData.get("business_phone") || undefined,
    default_currency: formData.get("default_currency") || "USD",
    default_tax_rate: formData.get("default_tax_rate") ? Number(formData.get("default_tax_rate")) : 0,
    default_payment_terms: formData.get("default_payment_terms") || "Net 30",
    address: {
      street: formData.get("street") || undefined,
      city: formData.get("city") || undefined,
      state: formData.get("state") || undefined,
      zip: formData.get("zip") || undefined,
      country: formData.get("country") || undefined,
    },
  };

  const parsed = profileSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  const { error } = await supabase.from("profiles").upsert({
    id: user.id,
    business_name: parsed.data.business_name,
    business_email: parsed.data.business_email ?? user.email ?? "",
    business_phone: parsed.data.business_phone ?? null,
    business_address: parsed.data.business_address ?? null,
    default_currency: parsed.data.default_currency ?? "USD",
    default_tax_rate: parsed.data.default_tax_rate ?? 0,
    default_payment_terms: parsed.data.default_payment_terms ?? "Net 30",
    default_notes: parsed.data.default_notes ?? null,
    plan: "free",
    invoice_count_this_month: 0,
    invoice_month: new Date().toISOString().slice(0, 7),
  });

  if (error) return { error: error.message };
  redirect("/dashboard");
}

export async function updateProfile(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const raw = {
    business_name: formData.get("business_name"),
    business_email: formData.get("business_email"),
    business_phone: formData.get("business_phone") || undefined,
    default_currency: formData.get("default_currency") || "USD",
    default_tax_rate: formData.get("default_tax_rate") ? Number(formData.get("default_tax_rate")) : 0,
    default_payment_terms: formData.get("default_payment_terms") || "Net 30",
    default_notes: formData.get("default_notes") || undefined,
    address: {
      street: formData.get("street") || undefined,
      city: formData.get("city") || undefined,
      state: formData.get("state") || undefined,
      zip: formData.get("zip") || undefined,
      country: formData.get("country") || undefined,
    },
  };

  const parsed = profileSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  const { error } = await supabase
    .from("profiles")
    .update({
      business_name: parsed.data.business_name,
      business_email: parsed.data.business_email,
      business_phone: parsed.data.business_phone ?? null,
      business_address: parsed.data.business_address ?? null,
      default_currency: parsed.data.default_currency ?? "USD",
      default_tax_rate: parsed.data.default_tax_rate ?? 0,
      default_payment_terms: parsed.data.default_payment_terms ?? "Net 30",
      default_notes: parsed.data.default_notes ?? null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", user.id);

  if (error) return { error: error.message };
  revalidatePath("/settings");
  return { success: true };
}

export async function deleteAccount() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const { createAdminClient } = await import("@/lib/supabase/admin");
  const admin = createAdminClient();

  // Delete in order respecting foreign keys
  await supabase.from("line_items").delete().in(
    "invoice_id",
    (await supabase.from("invoices").select("id").eq("user_id", user.id)).data?.map(i => i.id) ?? []
  );
  await supabase.from("invoices").delete().eq("user_id", user.id);
  await supabase.from("clients").delete().eq("user_id", user.id);
  await supabase.from("profiles").delete().eq("id", user.id);
  await admin.auth.admin.deleteUser(user.id);

  redirect("/");
}

export async function exportData() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  const { data: clients } = await supabase
    .from("clients")
    .select("*")
    .eq("user_id", user.id);

  const { data: invoices } = await supabase
    .from("invoices")
    .select("*, line_items(*)")
    .eq("user_id", user.id);

  return {
    exportDate: new Date().toISOString(),
    profile,
    clients,
    invoices,
  };
}
