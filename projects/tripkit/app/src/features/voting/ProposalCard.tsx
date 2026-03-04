import { ThumbsUp, ThumbsDown } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { useAuth } from "@/core/auth/useAuth";
import type { Proposal } from "@/types/vote";

interface ProposalCardProps {
  proposal: Proposal;
  onVote: (proposalId: string, value: "up" | "down") => void;
}

export function ProposalCard({ proposal, onVote }: ProposalCardProps) {
  const { user } = useAuth();
  const userVote = proposal.votes?.find((v) => v.user_id === user?.id);

  return (
    <Card>
      <div className="space-y-3">
        <div className="flex items-start justify-between">
          <div>
            <h4 className="font-medium text-gray-900">{proposal.name}</h4>
            {proposal.location && (
              <p className="text-sm text-gray-500">{proposal.location}</p>
            )}
          </div>
          <Badge
            variant={
              proposal.status === "approved"
                ? "success"
                : proposal.status === "rejected"
                  ? "error"
                  : "default"
            }
          >
            {proposal.status}
          </Badge>
        </div>

        {proposal.description && (
          <p className="text-sm text-gray-600">{proposal.description}</p>
        )}

        <div className="flex items-center gap-4">
          <button
            onClick={() => onVote(proposal.id, "up")}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm transition-colors ${
              userVote?.value === "up"
                ? "bg-green-100 text-green-700"
                : "text-gray-500 hover:bg-gray-100"
            }`}
          >
            <ThumbsUp className="h-4 w-4" />
            <span>{proposal.vote_count?.up ?? 0}</span>
          </button>

          <button
            onClick={() => onVote(proposal.id, "down")}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm transition-colors ${
              userVote?.value === "down"
                ? "bg-red-100 text-red-700"
                : "text-gray-500 hover:bg-gray-100"
            }`}
          >
            <ThumbsDown className="h-4 w-4" />
            <span>{proposal.vote_count?.down ?? 0}</span>
          </button>
        </div>
      </div>
    </Card>
  );
}
