"use client";

import { useQuery } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";
import type { Subscription } from "@/types/database";

const SUBSCRIPTION_KEY = ["subscription"] as const;

async function fetchSubscription(): Promise<Subscription | null> {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data } = await supabase
    .from("subscriptions")
    .select("*")
    .eq("profile_id", user.id)
    .in("status", ["active", "trialing", "past_due"])
    .single();

  return (data as Subscription) ?? null;
}

export function useSubscription() {
  return useQuery({
    queryKey: SUBSCRIPTION_KEY,
    queryFn: fetchSubscription,
  });
}
