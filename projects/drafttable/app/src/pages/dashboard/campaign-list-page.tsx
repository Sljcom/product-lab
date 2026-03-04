import { useNavigate } from "react-router-dom";
import { Plus, Swords } from "lucide-react";
import { useCampaigns } from "@/hooks/use-campaigns";
import { ROUTES } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { CampaignCard } from "@/components/campaign/campaign-card";

interface EmptyStateProps {
  onCreateCampaign: () => void;
}

function EmptyState({ onCreateCampaign }: EmptyStateProps) {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="flex max-w-sm flex-col items-center gap-5 text-center">
        <div className="flex size-14 items-center justify-center rounded-2xl bg-brand-100">
          <Swords className="size-7 text-brand-600" />
        </div>
        <div className="flex flex-col gap-1.5">
          <h2 className="text-xl font-bold text-surface-900">
            No campaigns yet
          </h2>
          <p className="text-sm text-surface-500">
            Create your first campaign to start generating content for your
            tabletop RPG sessions.
          </p>
        </div>
        <Button size="lg" onClick={onCreateCampaign}>
          <Plus className="size-5" />
          Create Your First Campaign
        </Button>
      </div>
    </div>
  );
}

export function CampaignListPage() {
  const navigate = useNavigate();
  const { data: campaigns, isLoading } = useCampaigns();

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  const hasCampaigns = campaigns && campaigns.length > 0;

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-surface-900">
            Your Campaigns
          </h1>
          <p className="mt-1 text-sm text-surface-500">
            {hasCampaigns
              ? `${campaigns.length} campaign${campaigns.length === 1 ? "" : "s"}`
              : "Get started by creating a campaign"}
          </p>
        </div>
        {hasCampaigns && (
          <Button onClick={() => navigate(ROUTES.onboarding)}>
            <Plus className="size-4" />
            New Campaign
          </Button>
        )}
      </div>

      {hasCampaigns ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {campaigns.map((campaign) => (
            <CampaignCard key={campaign.id} campaign={campaign} />
          ))}
        </div>
      ) : (
        <EmptyState onCreateCampaign={() => navigate(ROUTES.onboarding)} />
      )}
    </div>
  );
}
