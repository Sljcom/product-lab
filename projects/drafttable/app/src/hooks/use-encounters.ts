import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuthStore } from "@/stores/auth-store";
import { generateEncounter } from "@/lib/api";
import type { Encounter, EncounterGenerationParams } from "@/types/generation";

export function useEncounters(campaignId: string) {
  return useQuery({
    queryKey: ["encounters", campaignId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("encounters")
        .select("*")
        .eq("campaign_id", campaignId)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data as Encounter[];
    },
    enabled: !!campaignId,
  });
}

export function useEncounter(encounterId: string) {
  return useQuery({
    queryKey: ["encounter", encounterId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("encounters")
        .select("*")
        .eq("id", encounterId)
        .single();

      if (error) throw error;
      return data as Encounter;
    },
    enabled: !!encounterId,
  });
}

interface GenerateEncounterVariables {
  campaignId: string;
  params: EncounterGenerationParams;
}

export function useGenerateEncounter() {
  const queryClient = useQueryClient();
  const { user } = useAuthStore();

  return useMutation({
    mutationFn: async ({
      campaignId,
      params,
    }: GenerateEncounterVariables) => {
      if (!user) throw new Error("Not authenticated");

      const result = await generateEncounter(campaignId, params);

      const { data, error } = await supabase
        .from("encounters")
        .insert({
          campaign_id: campaignId,
          difficulty: result.data.difficulty,
          environment: result.data.environment,
          narrative_hook: result.data.narrative_hook,
          monsters: result.data.monsters,
          terrain_details: result.data.terrain_details,
          tactical_notes: result.data.tactical_notes,
          xp_reward: result.data.xp_reward,
          is_saved: false,
        })
        .select()
        .single();

      if (error) throw error;
      return data as Encounter;
    },
    onSuccess: (_data, variables) => {
      void queryClient.invalidateQueries({
        queryKey: ["encounters", variables.campaignId],
      });
    },
  });
}

export function useSaveEncounter() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      encounterId,
      isSaved,
    }: {
      encounterId: string;
      isSaved: boolean;
    }) => {
      const { data, error } = await supabase
        .from("encounters")
        .update({ is_saved: isSaved })
        .eq("id", encounterId)
        .select()
        .single();

      if (error) throw error;
      return data as Encounter;
    },
    onSuccess: (data) => {
      void queryClient.invalidateQueries({
        queryKey: ["encounters", data.campaign_id],
      });
      void queryClient.invalidateQueries({
        queryKey: ["encounter", data.id],
      });
    },
  });
}

export function useUpdateEncounter() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      ...fields
    }: Partial<Omit<Encounter, "id" | "campaign_id" | "created_at">> & {
      id: string;
    }) => {
      const { data, error } = await supabase
        .from("encounters")
        .update(fields)
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      return data as Encounter;
    },
    onSuccess: (data) => {
      void queryClient.invalidateQueries({
        queryKey: ["encounters", data.campaign_id],
      });
      void queryClient.invalidateQueries({
        queryKey: ["encounter", data.id],
      });
    },
  });
}

export function useDeleteEncounter() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      encounterId,
      campaignId,
    }: {
      encounterId: string;
      campaignId: string;
    }) => {
      const { error } = await supabase
        .from("encounters")
        .delete()
        .eq("id", encounterId);

      if (error) throw error;
      return { encounterId, campaignId };
    },
    onSuccess: (_data, variables) => {
      void queryClient.invalidateQueries({
        queryKey: ["encounters", variables.campaignId],
      });
    },
  });
}
