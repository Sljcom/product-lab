import { useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { useRoomStore } from "@/stores/useRoomStore";
import { usePlayerStore } from "@/stores/usePlayerStore";
import type { Player } from "@/types/player";

export function useRealtimePlayers() {
  const room = useRoomStore((s) => s.room);

  useEffect(() => {
    if (!room) return;

    const channel = supabase
      .channel(`players:${room.id}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "players",
          filter: `room_id=eq.${room.id}`,
        },
        () => {
          supabase
            .from("players")
            .select()
            .eq("room_id", room.id)
            .order("position")
            .then(({ data }) => {
              const players = (data ?? []) as unknown as Player[];
              usePlayerStore.getState().setPlayers(players);
            });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [room]);
}
