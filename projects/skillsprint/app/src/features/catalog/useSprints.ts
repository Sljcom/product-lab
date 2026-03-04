import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import type { Sprint, SprintCategory } from "@/types/sprint";

export function useSprints(category?: SprintCategory) {
  return useQuery({
    queryKey: ["sprints", category ?? "all"],
    queryFn: async () => {
      let query = supabase
        .from("sprints")
        .select("*")
        .eq("is_published", true)
        .order("rating_avg", { ascending: false });

      if (category) {
        query = query.eq("category", category);
      }

      const { data, error } = await query;
      if (error) throw error;
      return (data ?? []) as Sprint[];
    },
  });
}

export function useSprint(id: string) {
  return useQuery({
    queryKey: ["sprint", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("sprints")
        .select("*")
        .eq("id", id)
        .single();
      if (error) throw error;
      return data as Sprint;
    },
    enabled: !!id,
  });
}
