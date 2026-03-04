"use client";

import { useQuery } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";
import type { Scan } from "@/types/database";

const SCANS_KEY = ["scans"] as const;

async function fetchScans(productIds: string[]): Promise<Scan[]> {
  if (productIds.length === 0) return [];

  const supabase = createClient();
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const { data, error } = await supabase
    .from("scans")
    .select("*")
    .in("product_id", productIds)
    .gte("scanned_at", thirtyDaysAgo.toISOString())
    .order("scanned_at", { ascending: false });

  if (error) throw error;
  return (data ?? []) as Scan[];
}

export function useScans(productIds: string[]) {
  return useQuery({
    queryKey: [...SCANS_KEY, productIds],
    queryFn: () => fetchScans(productIds),
    enabled: productIds.length > 0,
  });
}
