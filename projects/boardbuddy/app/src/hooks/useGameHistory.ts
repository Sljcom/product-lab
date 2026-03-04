import { useState, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import { useAuthStore } from "@/features/auth/AuthContext";
import type { GameResult } from "@/types/game";

export function useGameHistory() {
  const { user } = useAuthStore();
  const [games, setGames] = useState<GameResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchGames = useCallback(async () => {
    if (!user) return;
    setIsLoading(true);

    const { data } = await supabase
      .from("games")
      .select()
      .eq("created_by", user.id)
      .order("played_at", { ascending: false });

    const results = (data ?? []) as unknown as GameResult[];
    setGames(results);
    setIsLoading(false);
  }, [user]);

  const saveGame = useCallback(
    async (game: Omit<GameResult, "id" | "played_at" | "created_by">) => {
      const { error } = await supabase.from("games").insert({
        room_code: game.room_code,
        name: game.name,
        scoring_format: game.scoring_format,
        final_scores: JSON.stringify(game.final_scores),
        winner_name: game.winner_name,
        player_count: game.player_count,
        created_by: user?.id ?? null,
      });

      return !error;
    },
    [user]
  );

  return { games, isLoading, fetchGames, saveGame };
}
