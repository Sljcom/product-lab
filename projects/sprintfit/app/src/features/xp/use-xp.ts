"use client";

import { createClient } from "@/lib/supabase/client";
import type { UserBadge } from "@/types/user";
import { useQuery } from "@tanstack/react-query";

export function useUserBadges(userId: string) {
  const supabase = createClient();

  return useQuery({
    queryKey: ["badges", userId],
    queryFn: async () => {
      const { data } = await supabase
        .from("user_badges")
        .select("*")
        .eq("user_id", userId)
        .order("earned_at", { ascending: false });

      return (data ?? []) as UserBadge[];
    },
    enabled: !!userId,
  });
}
