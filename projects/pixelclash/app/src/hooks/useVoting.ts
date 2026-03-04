import { useState, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import { useAuthStore } from "@/stores/authStore";

export function useVoting(matchId: string | null) {
  const [hasVoted, setHasVoted] = useState(false);
  const [isVoting, setIsVoting] = useState(false);
  const { user } = useAuthStore();

  const castVote = useCallback(
    async (choice: "player1" | "player2") => {
      if (!matchId || hasVoted || !user) return;
      setIsVoting(true);
      try {
        await supabase.from("votes").insert({
          voter_id: user.id,
          target_type: "match",
          target_id: matchId,
          choice,
        });
        setHasVoted(true);
      } catch {
        // ignore vote errors
      } finally {
        setIsVoting(false);
      }
    },
    [matchId, hasVoted, user]
  );

  const castGalleryVote = useCallback(
    async (artId: string) => {
      if (!user) return;
      try {
        await supabase.from("votes").insert({
          voter_id: user.id,
          target_type: "gallery",
          target_id: artId,
          choice: "player1",
        });
      } catch {
        // ignore vote errors
      }
    },
    [user]
  );

  return { hasVoted, isVoting, castVote, castGalleryVote };
}
