import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/core/supabase/client";
import { db } from "@/core/db/dexie";
import { addToSyncQueue } from "@/core/db/sync";
import { useAuth } from "@/core/auth/useAuth";
import type { Proposal, CreateProposalInput } from "@/types/vote";

export function useProposals(tripId: string) {
  return useQuery<Proposal[]>({
    queryKey: ["proposals", tripId],
    queryFn: async () => {
      if (navigator.onLine) {
        const { data, error } = await supabase
          .from("proposals")
          .select("*, votes(*)")
          .eq("trip_id", tripId)
          .order("created_at", { ascending: false });

        if (!error && data) {
          const proposals = (data as Proposal[]).map((p) => ({
            ...p,
            vote_count: {
              up: (p.votes ?? []).filter((v) => v.value === "up").length,
              down: (p.votes ?? []).filter((v) => v.value === "down").length,
            },
          }));
          await db.proposals.bulkPut(proposals);
          return proposals;
        }
      }
      return db.proposals.where("trip_id").equals(tripId).reverse().sortBy("created_at");
    },
  });
}

export function useCreateProposal() {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  return useMutation({
    mutationFn: async (input: CreateProposalInput) => {
      if (!user) throw new Error("Not authenticated");

      const proposal: Proposal = {
        id: crypto.randomUUID(),
        trip_id: input.trip_id,
        name: input.name,
        description: input.description ?? "",
        location: input.location ?? "",
        category: input.category ?? "activity",
        created_by: user.id,
        created_at: new Date().toISOString(),
        status: "proposed",
        vote_count: { up: 0, down: 0 },
      };

      await db.proposals.put(proposal);

      const dbProposal = {
        id: proposal.id,
        trip_id: proposal.trip_id,
        name: proposal.name,
        description: proposal.description,
        location: proposal.location,
        category: proposal.category,
        created_by: proposal.created_by,
        created_at: proposal.created_at,
        status: proposal.status,
      };

      if (navigator.onLine) {
        await supabase.from("proposals").insert(dbProposal);
      } else {
        addToSyncQueue({ table: "proposals", operation: "insert", data: dbProposal as unknown as Record<string, unknown> });
      }

      return proposal;
    },
    onSuccess: (proposal) => {
      void queryClient.invalidateQueries({ queryKey: ["proposals", proposal.trip_id] });
    },
  });
}

export function useCastVote() {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  return useMutation({
    mutationFn: async ({ proposalId, tripId, value }: { proposalId: string; tripId: string; value: "up" | "down" }) => {
      if (!user) throw new Error("Not authenticated");

      const vote = {
        id: crypto.randomUUID(),
        proposal_id: proposalId,
        user_id: user.id,
        value,
        created_at: new Date().toISOString(),
      };

      await db.votes.put(vote);

      if (navigator.onLine) {
        // Remove existing vote first
        await supabase.from("votes").delete().eq("proposal_id", proposalId).eq("user_id", user.id);
        await supabase.from("votes").insert(vote);
      } else {
        addToSyncQueue({ table: "votes", operation: "insert", data: vote });
      }

      return tripId;
    },
    onSuccess: (tripId) => {
      void queryClient.invalidateQueries({ queryKey: ["proposals", tripId] });
    },
  });
}
