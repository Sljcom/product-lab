import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { DebtDetailClient } from "./debt-detail-client";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Debt Detail",
};

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function DebtDetailPage({ params }: PageProps) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return null;

  const [debtResult, paymentsResult] = await Promise.all([
    supabase.from("debts").select("*").eq("id", id).eq("user_id", user.id).single(),
    supabase
      .from("payments")
      .select("*")
      .eq("debt_id", id)
      .eq("user_id", user.id)
      .order("date", { ascending: false }),
  ]);

  if (!debtResult.data) return notFound();

  return (
    <DebtDetailClient
      debt={debtResult.data}
      payments={paymentsResult.data ?? []}
    />
  );
}
