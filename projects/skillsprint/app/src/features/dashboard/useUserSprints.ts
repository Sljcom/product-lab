import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuthStore } from "@/stores/authStore";
import type { UserSprint } from "@/types/progress";

export function useUserSprints() {
  const user = useAuthStore((s) => s.user);

  return useQuery({
    queryKey: ["userSprints", user?.id],
    queryFn: async () => {
      if (!user) return [];
      const { data, error } = await supabase
        .from("user_sprints")
        .select("*")
        .eq("user_id", user.id)
        .order("started_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as UserSprint[];
    },
    enabled: !!user,
  });
}
