import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuthStore } from "@/stores/auth-store";
import type { UserProfile } from "@/types/user";
import type { Campaign } from "@/types/campaign";
import type {
  Npc,
  Encounter,
  LootTable,
  SessionRecap,
} from "@/types/generation";

export function useUserProfile() {
  const { user } = useAuthStore();

  return useQuery({
    queryKey: ["profile", user?.id],
    queryFn: async () => {
      if (!user) throw new Error("Not authenticated");

      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      if (error) throw error;
      return data as UserProfile;
    },
    enabled: !!user,
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();
  const { user, setProfile } = useAuthStore();

  return useMutation({
    mutationFn: async ({ displayName }: { displayName: string }) => {
      if (!user) throw new Error("Not authenticated");

      const { data, error } = await supabase
        .from("profiles")
        .update({
          display_name: displayName,
          updated_at: new Date().toISOString(),
        })
        .eq("id", user.id)
        .select()
        .single();

      if (error) throw error;
      return data as UserProfile;
    },
    onSuccess: (data) => {
      setProfile(data);
      void queryClient.invalidateQueries({
        queryKey: ["profile", user?.id],
      });
    },
  });
}

interface ExportedUserData {
  profile: UserProfile;
  campaigns: Campaign[];
  npcs: Npc[];
  encounters: Encounter[];
  lootTables: LootTable[];
  sessionRecaps: SessionRecap[];
  exportedAt: string;
}

export function useExportData() {
  const { user } = useAuthStore();

  return useQuery({
    queryKey: ["export-data", user?.id],
    queryFn: async (): Promise<ExportedUserData> => {
      if (!user) throw new Error("Not authenticated");

      // Fetch profile and campaigns first
      const [profileResult, campaignsResult] = await Promise.all([
        supabase.from("profiles").select("*").eq("id", user.id).single(),
        supabase
          .from("campaigns")
          .select("*")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false }),
      ]);

      if (profileResult.error) throw profileResult.error;
      if (campaignsResult.error) throw campaignsResult.error;

      const campaigns = (campaignsResult.data ?? []) as Campaign[];
      const campaignIds = campaigns.map((c) => c.id);

      // If no campaigns, skip child queries
      if (campaignIds.length === 0) {
        return {
          profile: profileResult.data as UserProfile,
          campaigns: [],
          npcs: [],
          encounters: [],
          lootTables: [],
          sessionRecaps: [],
          exportedAt: new Date().toISOString(),
        };
      }

      // Fetch all child entities in parallel
      const [npcsResult, encountersResult, lootResult, recapsResult] =
        await Promise.all([
          supabase
            .from("npcs")
            .select("*")
            .in("campaign_id", campaignIds),
          supabase
            .from("encounters")
            .select("*")
            .in("campaign_id", campaignIds),
          supabase
            .from("loot_tables")
            .select("*")
            .in("campaign_id", campaignIds),
          supabase
            .from("session_recaps")
            .select("*")
            .in("campaign_id", campaignIds),
        ]);

      return {
        profile: profileResult.data as UserProfile,
        campaigns,
        npcs: (npcsResult.data ?? []) as Npc[],
        encounters: (encountersResult.data ?? []) as Encounter[],
        lootTables: (lootResult.data ?? []) as LootTable[],
        sessionRecaps: (recapsResult.data ?? []) as SessionRecap[],
        exportedAt: new Date().toISOString(),
      };
    },
    enabled: false,
  });
}

export function useDeleteAccount() {
  const { user, clear } = useAuthStore();

  return useMutation({
    mutationFn: async () => {
      if (!user) throw new Error("Not authenticated");

      const { data: campaigns } = await supabase
        .from("campaigns")
        .select("id")
        .eq("user_id", user.id);

      const campaignIds =
        campaigns?.map((c: { id: string }) => c.id) ?? [];

      if (campaignIds.length > 0) {
        const deleteOps = [
          supabase
            .from("session_recaps")
            .delete()
            .in("campaign_id", campaignIds),
          supabase
            .from("loot_tables")
            .delete()
            .in("campaign_id", campaignIds),
          supabase
            .from("encounters")
            .delete()
            .in("campaign_id", campaignIds),
          supabase.from("npcs").delete().in("campaign_id", campaignIds),
        ];

        const results = await Promise.all(deleteOps);
        for (const result of results) {
          if (result.error) throw result.error;
        }

        const { error: campaignsError } = await supabase
          .from("campaigns")
          .delete()
          .eq("user_id", user.id);

        if (campaignsError) throw campaignsError;
      }

      const { error: profileError } = await supabase
        .from("profiles")
        .delete()
        .eq("id", user.id);

      if (profileError) throw profileError;

      const { error: authError } = await supabase.rpc(
        "delete_user_account"
      );

      if (authError) throw authError;
    },
    onSuccess: () => {
      clear();
    },
  });
}
