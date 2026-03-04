import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuthStore } from "@/stores/authStore";
import type { Entry } from "@/types/entry";

export function useEntries() {
  const userId = useAuthStore((s) => s.user?.id);

  return useQuery({
    queryKey: ["entries", userId],
    queryFn: async (): Promise<Entry[]> => {
      if (!userId) return [];
      const { data, error } = await supabase
        .from("entries")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as Entry[];
    },
    enabled: !!userId,
  });
}

export function useEntry(id: string | undefined) {
  const userId = useAuthStore((s) => s.user?.id);

  return useQuery({
    queryKey: ["entries", userId, id],
    queryFn: async (): Promise<Entry | null> => {
      if (!userId || !id) return null;
      const { data, error } = await supabase
        .from("entries")
        .select("*")
        .eq("id", id)
        .eq("user_id", userId)
        .single();
      if (error) throw error;
      return data as Entry;
    },
    enabled: !!userId && !!id,
  });
}

export function useDeleteEntry() {
  const queryClient = useQueryClient();
  const userId = useAuthStore((s) => s.user?.id);

  return useMutation({
    mutationFn: async (entryId: string) => {
      const { error } = await supabase
        .from("entries")
        .delete()
        .eq("id", entryId)
        .eq("user_id", userId!);
      if (error) throw error;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["entries"] });
    },
  });
}

export function useUpdateEntry() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      updates,
    }: {
      id: string;
      updates: Partial<Pick<Entry, "formatted_entry" | "tags">>;
    }) => {
      const { error } = await supabase
        .from("entries")
        .update(updates)
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["entries"] });
    },
  });
}
