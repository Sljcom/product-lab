import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/core/supabase/client";
import { useAuth } from "@/core/auth/useAuth";
import type { Proposal } from "@/types/vote";

export function useProposals(tripId: string | undefined) {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["proposals", tripId],
    queryFn: async (): Promise<Proposal[]> => {
      const { data, error } = await supabase
        .from("proposals")
        .select("*")
        .eq("trip_id", tripId!)
        .order("created_at", { ascending: false });
      if (error) throw error;

      const proposals = (data ?? []) as Proposal[];

      // Fetch votes for all proposals
      const proposalIds = proposals.map((p) => p.id);
      if (proposalIds.length > 0) {
        const { data: votes } = await supabase
          .from("votes")
          .select("*")
          .in("proposal_id", proposalIds);

        return proposals.map((p) => {
          const pVotes = votes?.filter((v) => v.proposal_id === p.id) ?? [];
          return {
            ...p,
            votes_up: pVotes.filter((v) => v.value === "up").length,
            votes_down: pVotes.filter((v) => v.value === "down").length,
            user_vote: (pVotes.find((v) => v.user_id === user?.id)?.value as "up" | "down" | undefined) ?? null,
          };
        });
      }

      return proposals;
    },
    enabled: !!tripId,
  });

  const addProposal = useMutation({
    mutationFn: async (proposal: {
      trip_id: string;
      name: string;
      description?: string;
      location?: string;
      category?: string;
      created_by: string;
    }) => {
      const { error } = await supabase.from("proposals").insert(proposal);
      if (error) throw error;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["proposals", tripId] });
    },
  });

  const vote = useMutation({
    mutationFn: async ({
      proposalId,
      value,
    }: {
      proposalId: string;
      value: "up" | "down";
    }) => {
      if (!user) return;

      // Delete existing vote
      await supabase
        .from("votes")
        .delete()
        .eq("proposal_id", proposalId)
        .eq("user_id", user.id);

      // Insert new vote
      const { error } = await supabase.from("votes").insert({
        proposal_id: proposalId,
        user_id: user.id,
        value,
      });
      if (error) throw error;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["proposals", tripId] });
    },
  });

  return { ...query, addProposal, vote };
}
