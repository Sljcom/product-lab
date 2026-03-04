import { useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { useRoomStore } from "@/stores/useRoomStore";
import type { Room } from "@/types/room";

export function useRealtimeRoom() {
  const room = useRoomStore((s) => s.room);

  useEffect(() => {
    if (!room) return;

    const channel = supabase
      .channel(`room:${room.id}`)
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "rooms",
          filter: `id=eq.${room.id}`,
        },
        (payload) => {
          const updated = payload.new as unknown as Room;
          useRoomStore.getState().setRoom(updated);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [room]);
}
