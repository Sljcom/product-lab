import { useCallback } from "react";
import { supabase } from "@/lib/supabase";
import { useRoomStore } from "@/stores/useRoomStore";
import { useGameStore } from "@/stores/useGameStore";
import { usePlayerStore } from "@/stores/usePlayerStore";
import type { Score } from "@/types/game";
import type { PlayerScore } from "@/types/player";

export function useScoring() {
  const { addScore, pushUndo, setPlayerScores } = useGameStore();

  const calculatePlayerScores = useCallback(
    (scores: Score[]): PlayerScore[] => {
      const players = usePlayerStore.getState().players;
      const room = useRoomStore.getState().room;

      return players.map((player) => {
        const playerScores = scores.filter(
          (s) => s.player_id === player.id
        );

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
    },
    []
  );

  const addPoints = useCallback(
    async (
      playerId: string,
      value: number,
      round: number | null = null,
      category: string | null = null
    ) => {
      const room = useRoomStore.getState().room;
      if (!room) return;

      const { data, error } = await supabase
        .from("scores")
        .insert({
          room_id: room.id,
          player_id: playerId,
          value,
          round,
          category,
        })
        .select()
        .single();

      if (error || !data) return;

      const score = data as unknown as Score;
      addScore(score);
      pushUndo(score);

      const allScores = useGameStore.getState().scores;
      setPlayerScores(calculatePlayerScores(allScores));
    },
    [addScore, pushUndo, setPlayerScores, calculatePlayerScores]
  );

  const undoLastScore = useCallback(async () => {
    const lastScore = useGameStore.getState().popUndo();
    if (!lastScore) return;

    await supabase.from("scores").delete().eq("id", lastScore.id);

    const remaining = useGameStore
      .getState()
      .scores.filter((s) => s.id !== lastScore.id);
    useGameStore.getState().setScores(remaining);
    setPlayerScores(calculatePlayerScores(remaining));
  }, [setPlayerScores, calculatePlayerScores]);

  const fetchScores = useCallback(async () => {
    const room = useRoomStore.getState().room;
    if (!room) return;

    const { data } = await supabase
      .from("scores")
      .select()
      .eq("room_id", room.id)
      .order("created_at");

    const scores = (data ?? []) as unknown as Score[];
    useGameStore.getState().setScores(scores);
    setPlayerScores(calculatePlayerScores(scores));
  }, [setPlayerScores, calculatePlayerScores]);

  const advanceTurn = useCallback(async () => {
    const room = useRoomStore.getState().room;
    const players = usePlayerStore.getState().players;
    if (!room || players.length === 0) return;

    const nextTurn = (room.current_turn + 1) % players.length;

    const { error } = await supabase
      .from("rooms")
      .update({ current_turn: nextTurn })
      .eq("id", room.id);

    if (!error) {
      useRoomStore.getState().updateRoom({ current_turn: nextTurn });
    }
  }, []);

  return { addPoints, undoLastScore, fetchScores, advanceTurn, calculatePlayerScores };
}
