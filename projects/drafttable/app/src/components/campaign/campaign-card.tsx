import { useNavigate } from "react-router-dom";
import { Calendar, Users } from "lucide-react";
import clsx from "clsx";
import type { Campaign } from "@/types/campaign";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GAME_SYSTEMS } from "@/lib/constants";

interface CampaignCardProps {
  campaign: Campaign;
}

function getRelativeTime(dateString: string): string {
  const now = new Date();
  const date = new Date(dateString);
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
  return `${Math.floor(diffDays / 365)} years ago`;
}

function getGameSystemLabel(value: string): string {
  return GAME_SYSTEMS.find((gs) => gs.value === value)?.label ?? value;
}

function getSystemBadgeVariant(
  system: string
): "info" | "purple" | "success" {
  switch (system) {
    case "dnd5e":
      return "info";
    case "pf2e":
      return "purple";
    default:
      return "success";
  }
}

export function CampaignCard({ campaign }: CampaignCardProps) {
  const navigate = useNavigate();

  return (
    <Card
      onClick={() => navigate(`/campaigns/${campaign.id}`)}
      className="group"
    >
      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-base font-semibold text-surface-900 group-hover:text-brand-600 transition-colors">
            {campaign.name}
          </h3>
          <Badge variant={getSystemBadgeVariant(campaign.game_system)}>
            {getGameSystemLabel(campaign.game_system)}
          </Badge>
        </div>

        <div className="flex items-center gap-4 text-sm text-surface-500">
          {campaign.party_size != null && (
            <span className="flex items-center gap-1">
              <Users className="size-3.5" />
              {campaign.party_size} players
            </span>
          )}
          {campaign.party_level != null && (
            <span
              className={clsx(
                "rounded-md bg-surface-100 px-1.5 py-0.5 text-xs font-medium text-surface-600"
              )}
            >
              Lvl {campaign.party_level}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 text-xs text-surface-400">
          <Calendar className="size-3" />
          <span>Created {getRelativeTime(campaign.created_at)}</span>
        </div>
      </div>
    </Card>
  );
}
