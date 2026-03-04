import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuthStore } from "@/stores/auth-store";
import { generateLoot } from "@/lib/api";
import type { LootTable, LootGenerationParams } from "@/types/generation";

export function useLootTables(campaignId: string) {
  return useQuery({
    queryKey: ["loot-tables", campaignId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("loot_tables")
        .select("*")
        .eq("campaign_id", campaignId)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data as LootTable[];
    },
    enabled: !!campaignId,
  });
}

export function useLootTable(lootId: string) {
  return useQuery({
    queryKey: ["loot-table", lootId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("loot_tables")
        .select("*")
        .eq("id", lootId)
        .single();

      if (error) throw error;
      return data as LootTable;
    },
    enabled: !!lootId,
  });
}

interface GenerateLootVariables {
  campaignId: string;
  params: LootGenerationParams;
}

export function useGenerateLoot() {
  const queryClient = useQueryClient();
  const { user } = useAuthStore();

  return useMutation({
    mutationFn: async ({ campaignId, params }: GenerateLootVariables) => {
      if (!user) throw new Error("Not authenticated");

      const result = await generateLoot(campaignId, params);

      const { data, error } = await supabase
        .from("loot_tables")
        .insert({
          campaign_id: campaignId,
          loot_type: result.data.loot_type,
          party_level: result.data.party_level,
          items: result.data.items,
          total_value: result.data.total_value,
          is_saved: false,
        })
        .select()
        .single();

      if (error) throw error;
      return data as LootTable;
    },
    onSuccess: (_data, variables) => {
      void queryClient.invalidateQueries({
        queryKey: ["loot-tables", variables.campaignId],
      });
    },
  });
}

export function useSaveLoot() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      lootId,
      isSaved,
    }: {
      lootId: string;
      isSaved: boolean;
    }) => {
      const { data, error } = await supabase
        .from("loot_tables")
        .update({ is_saved: isSaved })
        .eq("id", lootId)
        .select()
        .single();

      if (error) throw error;
      return data as LootTable;
    },
    onSuccess: (data) => {
      void queryClient.invalidateQueries({
        queryKey: ["loot-tables", data.campaign_id],
      });
      void queryClient.invalidateQueries({
        queryKey: ["loot-table", data.id],
      });
    },
  });
}

export function useDeleteLoot() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      lootId,
      campaignId,
    }: {
      lootId: string;
      campaignId: string;
    }) => {
      const { error } = await supabase
        .from("loot_tables")
        .delete()
        .eq("id", lootId);

      if (error) throw error;
      return { lootId, campaignId };
    },
    onSuccess: (_data, variables) => {
      void queryClient.invalidateQueries({
        queryKey: ["loot-tables", variables.campaignId],
      });
    },
  });
}
