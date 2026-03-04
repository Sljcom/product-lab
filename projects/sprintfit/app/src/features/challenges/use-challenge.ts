"use client";

import { createClient } from "@/lib/supabase/client";
import type { Challenge, ChallengeParticipant } from "@/types/challenge";
import { useQuery } from "@tanstack/react-query";

interface ChallengeDetail {
  challenge: Challenge;
  participants: (ChallengeParticipant & {
    profile: { display_name: string; avatar_url: string | null };
  })[];
  isParticipant: boolean;
  isCreator: boolean;
}

export function useChallenge(challengeId: string) {
  const supabase = createClient();

  return useQuery({
    queryKey: ["challenge", challengeId],
    queryFn: async (): Promise<ChallengeDetail | null> => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      const { data: challenge } = await supabase
        .from("challenges")
        .select("*")
        .eq("id", challengeId)
        .single();

      if (!challenge) return null;

      const { data: participants } = await supabase
        .from("challenge_participants")
        .select("*, profile:profiles(display_name, avatar_url)")
        .eq("challenge_id", challengeId)
        .order("total_value", { ascending: false });

      const typedParticipants = (participants ?? []) as unknown as ChallengeDetail["participants"];

      return {
        challenge: challenge as Challenge,
        participants: typedParticipants,
        isParticipant: typedParticipants.some((p) => p.user_id === user?.id),
        isCreator: challenge.creator_id === user?.id,
      };
    },
    enabled: !!challengeId,
  });
}
