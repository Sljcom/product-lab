"use client";

import { createClient } from "@/lib/supabase/client";
import type { Notification } from "@/types/notification";
import { useQuery } from "@tanstack/react-query";

export function useNotifications() {
  const supabase = createClient();

  return useQuery({
    queryKey: ["notifications"],
    queryFn: async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return { notifications: [], unreadCount: 0 };

      const { data } = await supabase
        .from("notifications")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(20);

      const notifications = (data ?? []) as Notification[];
      const unreadCount = notifications.filter((n) => !n.is_read).length;

      return { notifications, unreadCount };
    },
    refetchInterval: 30000, // Poll every 30 seconds
  });
}
