"use client";

import { createClient } from "@/lib/supabase/client";
import type { Challenge } from "@/types/challenge";
import { useQuery } from "@tanstack/react-query";

export function useMyChallenges() {
  const supabase = createClient();

  return useQuery({
    queryKey: ["my-challenges"],
    queryFn: async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return [];

      const { data } = await supabase
        .from("challenge_participants")
        .select("challenge_id, challenges(*)")
        .eq("user_id", user.id)
        .order("joined_at", { ascending: false });

      if (!data) return [];
      return data
        .map((row) => row.challenges as unknown as Challenge)
        .filter(Boolean);
    },
  });
}

export function usePublicChallenges(search?: string) {
  const supabase = createClient();

  return useQuery({
    queryKey: ["public-challenges", search],
    queryFn: async () => {
      let query = supabase
        .from("challenges")
        .select("*")
        .eq("is_public", true)
        .in("status", ["active", "upcoming"])
        .order("participant_count", { ascending: false })
        .limit(20);

      if (search) {
        query = query.ilike("title", `%${search}%`);
      }

      const { data } = await query;
      return (data ?? []) as Challenge[];
    },
  });
}
