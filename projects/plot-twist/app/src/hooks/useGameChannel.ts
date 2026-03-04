import { useEffect, useRef, useCallback } from "react";
import type { RealtimeChannel } from "@supabase/supabase-js";
import { getRoomChannel } from "@/lib/supabase";
import { useGameStore } from "@/store/gameStore";
import type { RoomMessage } from "@/types/game";

export function useGameChannel(roomCode: string) {
  const channelRef = useRef<RealtimeChannel | null>(null);
  const store = useGameStore();

  useEffect(() => {
    if (!roomCode) return;

    const channel = getRoomChannel(roomCode);
    channelRef.current = channel;

    channel
      .on("broadcast", { event: "game" }, ({ payload }) => {
        const msg = payload as RoomMessage;
        handleMessage(msg);
      })
      .subscribe();

    return () => {
      channel.unsubscribe();
      channelRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roomCode]);

  const handleMessage = useCallback((msg: RoomMessage) => {
    const state = useGameStore.getState();

    switch (msg.type) {
      case "state_update":
        state.setFullState(msg.payload as Parameters<typeof state.setFullState>[0]);
        break;
      case "player_joined": {
        const player = msg.payload as Parameters<typeof state.addPlayer>[0];
        state.addPlayer(player);
        break;
      }
      case "player_left":
        state.removePlayer(msg.payload.playerId as string);
        break;
      case "submission":
        state.addSubmission(msg.payload.playerId as string, msg.payload.text as string);
        break;
      case "vote":
        state.addVote(msg.payload.voterId as string, msg.payload.submissionPlayerId as string);
        break;
      case "select_prompt":
        state.selectPrompt(msg.payload as Parameters<typeof state.selectPrompt>[0]);
        break;
      case "next_phase":
        state.setPhase(msg.payload.phase as Parameters<typeof state.setPhase>[0]);
        if (msg.payload.revealIndex !== undefined) {
          state.setRevealIndex(msg.payload.revealIndex as number);
        }
        break;
      case "start_game":
        state.startGame();
        break;
    }
  }, []);

  const broadcast = useCallback((msg: RoomMessage) => {
    channelRef.current?.send({
      type: "broadcast",
      event: "game",
      payload: msg,
    });
  }, []);

  const broadcastState = useCallback(() => {
    const state = useGameStore.getState();
    broadcast({
      type: "state_update",
      payload: {
        roomCode: state.roomCode,
        phase: state.phase,
        players: state.players,
        settings: state.settings,
        currentRound: state.currentRound,
        rounds: state.rounds,
        hostId: state.hostId,
        revealIndex: state.revealIndex,
      } as unknown as Record<string, unknown>,
      senderId: state.playerId,
    });
  }, [broadcast]);

  return { broadcast, broadcastState, channel: channelRef };
}
