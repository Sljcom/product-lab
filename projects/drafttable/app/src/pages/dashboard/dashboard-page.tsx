import { useNavigate } from "react-router-dom";
import {
  Users,
  Swords,
  Gem,
  BookOpen,
  Plus,
  Settings,
  ChevronRight,
} from "lucide-react";
import clsx from "clsx";
import type { GenerationType } from "@/types/generation";
import { useAppStore } from "@/stores/app-store";
import { GAME_SYSTEMS, ROUTES } from "@/lib/constants";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { PartySummary } from "@/components/campaign/party-summary";
import { GenerationCounter } from "@/components/generation/generation-counter";
import { UpgradePrompt } from "@/components/generation/upgrade-prompt";

interface GenerateButton {
  type: GenerationType;
  label: string;
  icon: typeof Users;
  color: string;
  hoverColor: string;
  bgColor: string;
  route: string;
}

const GENERATE_BUTTONS: GenerateButton[] = [
  {
    type: "npc",
    label: "Generate NPC",
    icon: Users,
    color: "text-brand-600",
    hoverColor: "hover:border-brand-300 hover:bg-brand-50",
    bgColor: "bg-brand-100",
    route: ROUTES.generateNpc,
  },
  {
    type: "encounter",
    label: "Generate Encounter",
    icon: Swords,
    color: "text-red-600",
    hoverColor: "hover:border-red-300 hover:bg-red-50",
    bgColor: "bg-red-100",
    route: ROUTES.generateEncounter,
  },
  {
    type: "loot",
    label: "Generate Loot",
    icon: Gem,
    color: "text-amber-600",
    hoverColor: "hover:border-amber-300 hover:bg-amber-50",
    bgColor: "bg-amber-100",
    route: ROUTES.generateLoot,
  },
  {
    type: "recap",
    label: "Session Recap",
    icon: BookOpen,
    color: "text-emerald-600",
    hoverColor: "hover:border-emerald-300 hover:bg-emerald-50",
    bgColor: "bg-emerald-100",
    route: ROUTES.generateRecap,
  },
];

function getTypeIcon(type: GenerationType): typeof Users {
  switch (type) {
    case "npc":
      return Users;
    case "encounter":
      return Swords;
    case "loot":
      return Gem;
    case "recap":
      return BookOpen;
  }
}

function getTypeColor(type: GenerationType): string {
  switch (type) {
    case "npc":
      return "text-brand-600";
    case "encounter":
      return "text-red-600";
    case "loot":
      return "text-amber-600";
    case "recap":
      return "text-emerald-600";
  }
}

function getRelativeTime(dateString: string): string {
  const now = new Date();
  const date = new Date(dateString);
  const diffMs = now.getTime() - date.getTime();
  const diffMinutes = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffMinutes < 1) return "Just now";
  if (diffMinutes < 60) return `${diffMinutes}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays}d ago`;
  return `${Math.floor(diffDays / 7)}w ago`;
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

function EmptyState() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="flex max-w-md flex-col items-center gap-6 text-center">
        <div className="flex size-16 items-center justify-center rounded-2xl bg-brand-100">
          <Swords className="size-8 text-brand-600" />
        </div>
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold text-surface-900">
            Welcome to DraftTable
          </h1>
          <p className="text-surface-500">
            Create your first campaign to start generating NPCs, encounters,
            loot tables, and session recaps powered by AI.
          </p>
        </div>
        <Button size="lg" onClick={() => navigate(ROUTES.onboarding)}>
          <Plus className="size-5" />
          Create Your First Campaign
        </Button>
      </div>
    </div>
  );
}

interface RecentItem {
  id: string;
  type: GenerationType;
  title: string;
  subtitle: string;
  createdAt: string;
}

export function DashboardPage() {
  const navigate = useNavigate();
  const { currentCampaign, generationCount } = useAppStore();

  if (!currentCampaign) {
    return <EmptyState />;
  }

  const campaign = currentCampaign;
  const isAtLimit = generationCount.used >= generationCount.max;

  // Recent items will be populated from the database once campaign is loaded
  const recentItems: RecentItem[] = [];

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      {/* Campaign Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-surface-900">
              {campaign.name}
            </h1>
            <Badge variant={getSystemBadgeVariant(campaign.game_system)}>
              {getGameSystemLabel(campaign.game_system)}
            </Badge>
          </div>
          <PartySummary
            partySize={campaign.party_size}
            averageLevel={campaign.party_level}
            classes={campaign.party_classes}
            compact
          />
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate(ROUTES.settings)}
        >
          <Settings className="size-4" />
          Campaign Settings
        </Button>
      </div>

      {/* Generation Counter */}
      <div className="mb-6">
        <GenerationCounter />
      </div>

      {/* Upgrade Prompt (shown when at limit) */}
      {isAtLimit && (
        <div className="mb-6">
          <UpgradePrompt />
        </div>
      )}

      {/* Quick Generate Buttons */}
      <div className="mb-8">
        <h2 className="mb-3 text-lg font-semibold text-surface-900">
          Quick Generate
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {GENERATE_BUTTONS.map((btn) => {
            const Icon = btn.icon;
            return (
              <button
                key={btn.type}
                onClick={() => navigate(btn.route)}
                disabled={isAtLimit}
                className={clsx(
                  "flex flex-col items-center gap-3 rounded-xl border border-surface-200 bg-white p-4 shadow-sm transition-all sm:p-6",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2",
                  isAtLimit
                    ? "cursor-not-allowed opacity-50"
                    : clsx("cursor-pointer", btn.hoverColor)
                )}
              >
                <div
                  className={clsx(
                    "flex size-10 items-center justify-center rounded-lg sm:size-12",
                    btn.bgColor
                  )}
                >
                  <Icon className={clsx("size-5 sm:size-6", btn.color)} />
                </div>
                <span className="text-sm font-medium text-surface-700">
                  {btn.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Recent Content */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-surface-900">
            Recent Generations
          </h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate(ROUTES.library)}
          >
            View Library
            <ChevronRight className="size-4" />
          </Button>
        </div>

        {recentItems.length === 0 ? (
          <Card>
            <p className="py-8 text-center text-sm text-surface-400">
              No generations yet. Use the buttons above to create your first NPC,
              encounter, or loot table!
            </p>
          </Card>
        ) : (
          <div className="flex flex-col gap-2">
            {recentItems.map((item) => {
              const Icon = getTypeIcon(item.type);
              const color = getTypeColor(item.type);
              return (
                <Card
                  key={item.id}
                  padding="sm"
                  onClick={() =>
                    navigate(`/library/${item.type}s/${item.id}`)
                  }
                  className="group"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={clsx(
                        "flex size-9 shrink-0 items-center justify-center rounded-lg bg-surface-50",
                        "transition-colors group-hover:bg-surface-100"
                      )}
                    >
                      <Icon className={clsx("size-4", color)} />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <span className="truncate text-sm font-medium text-surface-900">
                        {item.title}
                      </span>
                      <span className="truncate text-xs text-surface-500">
                        {item.subtitle}
                      </span>
                    </div>
                    <span className="hidden shrink-0 text-xs text-surface-400 sm:block">
                      {getRelativeTime(item.createdAt)}
                    </span>
                    <ChevronRight className="size-4 shrink-0 text-surface-300" />
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
