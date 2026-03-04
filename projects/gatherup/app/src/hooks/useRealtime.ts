"use client";

import { useEffect } from "react";
import { createClient } from "@/lib/supabase/client";

interface UseRealtimeOptions {
  table: string;
  filter?: string;
  onInsert?: (payload: Record<string, unknown>) => void;
  onUpdate?: (payload: Record<string, unknown>) => void;
  onDelete?: (payload: Record<string, unknown>) => void;
}

export function useRealtime({
  table,
  filter,
  onInsert,
  onUpdate,
  onDelete,
}: UseRealtimeOptions) {
  useEffect(() => {
    const supabase = createClient();

    const channelName = filter ? `${table}:${filter}` : table;
    let channel = supabase.channel(channelName);

    const channelFilter = filter
      ? { event: "*" as const, schema: "public", table, filter }
      : { event: "*" as const, schema: "public", table };

    channel = channel.on(
      "postgres_changes",
      channelFilter,
      (payload) => {
        if (payload.eventType === "INSERT" && onInsert) {
          onInsert(payload.new as Record<string, unknown>);
        }
        if (payload.eventType === "UPDATE" && onUpdate) {
          onUpdate(payload.new as Record<string, unknown>);
        }
        if (payload.eventType === "DELETE" && onDelete) {
          onDelete(payload.old as Record<string, unknown>);
        }
      }
    );

    channel.subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [table, filter, onInsert, onUpdate, onDelete]);
}
