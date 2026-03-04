import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuthStore } from "@/stores/auth-store";
import { generateRecap } from "@/lib/api";
import type { SessionRecap, RecapGenerationParams } from "@/types/generation";

export function useRecaps(campaignId: string) {
  return useQuery({
    queryKey: ["recaps", campaignId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("session_recaps")
        .select("*")
        .eq("campaign_id", campaignId)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data as SessionRecap[];
    },
    enabled: !!campaignId,
  });
}

export function useRecap(recapId: string) {
  return useQuery({
    queryKey: ["recap", recapId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("session_recaps")
        .select("*")
        .eq("id", recapId)
        .single();

      if (error) throw error;
      return data as SessionRecap;
    },
    enabled: !!recapId,
  });
}

interface GenerateRecapVariables {
  campaignId: string;
  params: RecapGenerationParams;
}

export function useGenerateRecap() {
  const queryClient = useQueryClient();
  const { user } = useAuthStore();

  return useMutation({
    mutationFn: async ({ campaignId, params }: GenerateRecapVariables) => {
      if (!user) throw new Error("Not authenticated");

      const result = await generateRecap(campaignId, params);

      const { data, error } = await supabase
        .from("session_recaps")
        .insert({
          campaign_id: campaignId,
          session_number: result.data.session_number,
          raw_notes: params.rawNotes,
          summary: result.data.summary,
          key_events: result.data.key_events,
          new_npcs: result.data.new_npcs,
          new_locations: result.data.new_locations,
          unresolved_threads: result.data.unresolved_threads,
        })
        .select()
        .single();

      if (error) throw error;
      return data as SessionRecap;
    },
    onSuccess: (_data, variables) => {
      void queryClient.invalidateQueries({
        queryKey: ["recaps", variables.campaignId],
      });
    },
  });
}

export function useDeleteRecap() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      recapId,
      campaignId,
    }: {
      recapId: string;
      campaignId: string;
    }) => {
      const { error } = await supabase
        .from("session_recaps")
        .delete()
        .eq("id", recapId);

      if (error) throw error;
      return { recapId, campaignId };
    },
    onSuccess: (_data, variables) => {
      void queryClient.invalidateQueries({
        queryKey: ["recaps", variables.campaignId],
      });
    },
  });
}
