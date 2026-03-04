"use client";

import { createClient } from "@/lib/supabase/client";
import type { ActivityLogWithUser } from "@/types/activity";
import { useQuery } from "@tanstack/react-query";

export function useActivities(challengeId: string) {
  const supabase = createClient();

  return useQuery({
    queryKey: ["activities", challengeId],
    queryFn: async () => {
      const { data } = await supabase
        .from("activity_logs")
        .select(
          "*, profile:profiles(display_name, avatar_url), reactions(*)",
        )
        .eq("challenge_id", challengeId)
        .order("created_at", { ascending: false })
        .limit(50);

      return (data ?? []) as unknown as ActivityLogWithUser[];
    },
    enabled: !!challengeId,
  });
}
