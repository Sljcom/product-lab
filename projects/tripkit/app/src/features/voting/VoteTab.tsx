import { useState } from "react";
import { Plus, Vote } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { ProposalCard } from "./ProposalCard";
import { useProposals, useCreateProposal, useCastVote } from "./useVotes";

interface VoteTabProps {
  tripId: string;
}

export function VoteTab({ tripId }: VoteTabProps) {
  const { data: proposals, isLoading } = useProposals(tripId);
  const createProposal = useCreateProposal();
  const castVote = useCastVote();
  const [showAdd, setShowAdd] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");

  function handleAdd() {
    if (!name.trim()) return;
    createProposal.mutate({
      trip_id: tripId,
      name: name.trim(),
      description: description.trim() || undefined,
      location: location.trim() || undefined,
    });
    setName("");
    setDescription("");
    setLocation("");
    setShowAdd(false);
  }

  if (isLoading) {
    return (
      <div className="flex justify-center py-8">
        <LoadingSpinner size="sm" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button size="sm" onClick={() => setShowAdd(true)}>
          <Plus className="mr-1 h-4 w-4" />
          Propose Activity
        </Button>
      </div>

      {!proposals || proposals.length === 0 ? (
        <EmptyState
          icon={<Vote className="h-12 w-12" />}
          title="No proposals yet"
          description="Propose activities for the group to vote on."
          actionLabel="Propose Activity"
          onAction={() => setShowAdd(true)}
        />
      ) : (
        <div className="space-y-3">
          {proposals.map((proposal) => (
            <ProposalCard
              key={proposal.id}
              proposal={proposal}
              onVote={(id, value) => castVote.mutate({ proposalId: id, tripId, value })}
            />
          ))}
        </div>
      )}

      <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Propose Activity">
        <div className="space-y-4">
          <Input
            label="Activity Name"
            placeholder="e.g., Day trip to Sintra"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Input
            label="Location (optional)"
            placeholder="e.g., Sintra, Portugal"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">Description (optional)</label>
            <textarea
              placeholder="Why should we do this?"
              className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setShowAdd(false)}>Cancel</Button>
            <Button onClick={handleAdd}>Propose</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
