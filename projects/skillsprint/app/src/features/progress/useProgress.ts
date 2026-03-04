import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuthStore } from "@/stores/authStore";
import type { Session } from "@/types/progress";

export function useCompletedSprints() {
  const user = useAuthStore((s) => s.user);

  return useQuery({
    queryKey: ["completedSprints", user?.id],
    queryFn: async () => {
      if (!user) return [];
      const { data, error } = await supabase
        .from("user_sprints")
        .select("*, sprints(*)")
        .eq("user_id", user.id)
        .eq("status", "completed")
        .order("completed_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
    enabled: !!user,
  });
}

export function useSessionHistory() {
  const user = useAuthStore((s) => s.user);

  return useQuery({
    queryKey: ["sessionHistory", user?.id],
    queryFn: async () => {
      if (!user) return [];
      const { data, error } = await supabase
        .from("sessions")
        .select("*")
        .eq("user_id", user.id)
        .order("completed_at", { ascending: false })
        .limit(50);
      if (error) throw error;
      return (data ?? []) as Session[];
    },
    enabled: !!user,
  });
}
