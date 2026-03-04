"use client";

import { createClient } from "@/lib/supabase/client";
import { useQuery } from "@tanstack/react-query";

interface LeaderboardEntry {
  user_id: string;
  display_name: string;
  avatar_url: string | null;
  total_value: number;
  rank: number;
}

export function useLeaderboard(challengeId: string) {
  const supabase = createClient();

  return useQuery({
    queryKey: ["leaderboard", challengeId],
    queryFn: async (): Promise<LeaderboardEntry[]> => {
      const { data } = await supabase
        .from("challenge_participants")
        .select("user_id, total_value, profile:profiles(display_name, avatar_url)")
        .eq("challenge_id", challengeId)
        .order("total_value", { ascending: false });

      if (!data) return [];

      return data.map((row, index) => {
        const profile = row.profile as unknown as {
          display_name: string;
          avatar_url: string | null;
        };
        return {
          user_id: row.user_id,
          display_name: profile?.display_name ?? "Unknown",
          avatar_url: profile?.avatar_url ?? null,
          total_value: Number(row.total_value),
          rank: index + 1,
        };
      });
    },
    enabled: !!challengeId,
  });
}
