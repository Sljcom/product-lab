import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuthStore } from "@/stores/auth-store";
import { generateNPC } from "@/lib/api";
import type { Npc, NPCGenerationParams } from "@/types/generation";

export function useNpcs(campaignId: string) {
  return useQuery({
    queryKey: ["npcs", campaignId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("npcs")
        .select("*")
        .eq("campaign_id", campaignId)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data as Npc[];
    },
    enabled: !!campaignId,
  });
}

export function useNpc(npcId: string) {
  return useQuery({
    queryKey: ["npc", npcId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("npcs")
        .select("*")
        .eq("id", npcId)
        .single();

      if (error) throw error;
      return data as Npc;
    },
    enabled: !!npcId,
  });
}

interface GenerateNpcVariables {
  campaignId: string;
  params: NPCGenerationParams;
}

export function useGenerateNpc() {
  const queryClient = useQueryClient();
  const { user } = useAuthStore();

  return useMutation({
    mutationFn: async ({ campaignId, params }: GenerateNpcVariables) => {
      if (!user) throw new Error("Not authenticated");

      const result = await generateNPC(campaignId, params);

      const { data, error } = await supabase
        .from("npcs")
        .insert({
          campaign_id: campaignId,
          name: result.data.name,
          race: result.data.race,
          gender: result.data.gender,
          age: result.data.age,
          occupation: result.data.occupation,
          importance: result.data.importance,
          personality_traits: result.data.personality_traits,
          backstory: result.data.backstory,
          secret: result.data.secret,
          appearance: result.data.appearance,
          voice_notes: result.data.voice_notes,
          stat_block: result.data.stat_block,
          is_saved: false,
        })
        .select()
        .single();

      if (error) throw error;
      return data as Npc;
    },
    onSuccess: (_data, variables) => {
      void queryClient.invalidateQueries({
        queryKey: ["npcs", variables.campaignId],
      });
    },
  });
}

export function useSaveNpc() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      npcId,
      isSaved,
    }: {
      npcId: string;
      isSaved: boolean;
    }) => {
      const { data, error } = await supabase
        .from("npcs")
        .update({ is_saved: isSaved })
        .eq("id", npcId)
        .select()
        .single();

      if (error) throw error;
      return data as Npc;
    },
    onSuccess: (data) => {
      void queryClient.invalidateQueries({
        queryKey: ["npcs", data.campaign_id],
      });
      void queryClient.invalidateQueries({
        queryKey: ["npc", data.id],
      });
    },
  });
}

export function useUpdateNpc() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      ...fields
    }: Partial<Omit<Npc, "id" | "campaign_id" | "created_at">> & {
      id: string;
    }) => {
      const { data, error } = await supabase
        .from("npcs")
        .update(fields)
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      return data as Npc;
    },
    onSuccess: (data) => {
      void queryClient.invalidateQueries({
        queryKey: ["npcs", data.campaign_id],
      });
      void queryClient.invalidateQueries({
        queryKey: ["npc", data.id],
      });
    },
  });
}

export function useDeleteNpc() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      npcId,
      campaignId,
    }: {
      npcId: string;
      campaignId: string;
    }) => {
      const { error } = await supabase.from("npcs").delete().eq("id", npcId);

      if (error) throw error;
      return { npcId, campaignId };
    },
    onSuccess: (_data, variables) => {
      void queryClient.invalidateQueries({
        queryKey: ["npcs", variables.campaignId],
      });
    },
  });
}
