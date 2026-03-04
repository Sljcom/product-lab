import { useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { useRoomStore } from "@/stores/useRoomStore";
import { useGameStore } from "@/stores/useGameStore";
import { usePlayerStore } from "@/stores/usePlayerStore";
import type { Score } from "@/types/game";
import type { PlayerScore } from "@/types/player";

function calculateScores(scores: Score[]): PlayerScore[] {
  const players = usePlayerStore.getState().players;

  return players.map((player) => {
    const playerScores = scores.filter((s) => s.player_id === player.id);
    const total = playerScores.reduce((sum, s) => sum + s.value, 0);

    const rounds: Record<number, number> = {};
    const categories: Record<string, number> = {};

    for (const s of playerScores) {
      if (s.round !== null) {
        rounds[s.round] = (rounds[s.round] ?? 0) + s.value;
      }
      if (s.category !== null) {
        categories[s.category] = (categories[s.category] ?? 0) + s.value;
      }
    }

    return {
      player_id: player.id,
      display_name: player.display_name,
      color: player.color,
      total,
      rounds,
      categories,
    };
  });
}

export function useRealtimeScores() {
  const room = useRoomStore((s) => s.room);

  useEffect(() => {
    if (!room) return;

    const channel = supabase
      .channel(`scores:${room.id}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "scores",
          filter: `room_id=eq.${room.id}`,
        },
        () => {
          supabase
            .from("scores")
            .select()
            .eq("room_id", room.id)
            .order("created_at")
            .then(({ data }) => {
              const scores = (data ?? []) as unknown as Score[];
              useGameStore.getState().setScores(scores);
              useGameStore.getState().setPlayerScores(calculateScores(scores));
            });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [room]);
}
