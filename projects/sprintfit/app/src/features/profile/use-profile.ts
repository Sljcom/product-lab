"use client";

import { createClient } from "@/lib/supabase/client";
import type { UserProfile } from "@/types/user";
import { useQuery } from "@tanstack/react-query";

export function useProfile(userId: string) {
  const supabase = createClient();

  return useQuery({
    queryKey: ["profile", userId],
    queryFn: async () => {
      const { data } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .single();
      return data as UserProfile | null;
    },
    enabled: !!userId,
  });
}

export function useChallengeHistory(userId: string) {
  const supabase = createClient();

  return useQuery({
    queryKey: ["challenge-history", userId],
    queryFn: async () => {
      const { data } = await supabase
        .from("challenge_participants")
        .select("challenge_id, joined_at, total_value, challenges(*)")
        .eq("user_id", userId)
        .order("joined_at", { ascending: false });

      return data ?? [];
    },
    enabled: !!userId,
  });
}
