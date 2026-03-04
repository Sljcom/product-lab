import { useEffect, useRef } from "react";
import type { RealtimeChannel } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";
import { useGameStore, type PlayerState } from "./gameStore";
import type { Question } from "@/types/database";

type BroadcastEvent =
  | { type: "game:start"; questions: Question[] }
  | { type: "question:show"; index: number }
  | { type: "question:end"; scores: Record<string, number> }
  | { type: "leaderboard:update"; players: PlayerState[] }
  | { type: "game:end" }
  | { type: "player:answer"; playerId: string; answerIndex: number };

export function useGameRealtime(gameId: string | null) {
  const channelRef = useRef<RealtimeChannel | null>(null);
  const store = useGameStore();

  useEffect(() => {
    if (!gameId) return;

    const channel = supabase.channel(`game:${gameId}`, {
      config: { presence: { key: store.playerId ?? "unknown" } },
    });

    channel
      .on("presence", { event: "sync" }, () => {
        const state = channel.presenceState<{ player: PlayerState }>();
        const players: PlayerState[] = [];
        for (const key of Object.keys(state)) {
          const presences = state[key];
          if (presences?.[0]) {
            players.push(presences[0].player);
          }
        }
        store.updatePlayers(players);
      })
      .on("broadcast", { event: "game_event" }, ({ payload }) => {
        const event = payload as BroadcastEvent;
        switch (event.type) {
          case "game:start":
            store.setQuestions(event.questions);
            store.setPhase("question");
            break;
          case "question:show":
            store.showQuestion(event.index);
            break;
          case "question:end":
            store.setPhase("answer_reveal");
            for (const [playerId, score] of Object.entries(event.scores)) {
              store.updatePlayerScore(playerId, score);
            }
            break;
          case "leaderboard:update":
            store.updatePlayers(event.players);
            store.setPhase("leaderboard");
            break;
          case "game:end":
            store.setPhase("finished");
            break;
        }
      })
      .subscribe();

    channelRef.current = channel;

    return () => {
      void supabase.removeChannel(channel);
      channelRef.current = null;
    };
  }, [gameId, store.playerId]);

  function broadcast(event: BroadcastEvent) {
    channelRef.current?.send({
      type: "broadcast",
      event: "game_event",
      payload: event,
    });
  }

  function trackPresence(player: PlayerState) {
    void channelRef.current?.track({ player });
  }

  return { broadcast, trackPresence, channel: channelRef.current };
}
