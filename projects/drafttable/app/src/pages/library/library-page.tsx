import { useState, useMemo, type ReactElement } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Users, Swords, Gem, BookOpen } from "lucide-react";
import clsx from "clsx";
import type {
  GenerationType,
  NpcImportance,
  EncounterDifficulty,
  LootType,
} from "@/types/generation";
import { useAppStore } from "@/stores/app-store";
import { useNpcs } from "@/hooks/use-npcs";
import { useEncounters } from "@/hooks/use-encounters";
import { useLootTables } from "@/hooks/use-loot";
import { useRecaps } from "@/hooks/use-recaps";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";

interface TabConfig {
  id: GenerationType;
  label: string;
  icon: typeof Users;
}

const TABS: TabConfig[] = [
  { id: "npc", label: "NPCs", icon: Users },
  { id: "encounter", label: "Encounters", icon: Swords },
  { id: "loot", label: "Loot", icon: Gem },
  { id: "recap", label: "Recaps", icon: BookOpen },
];

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function importanceBadgeVariant(importance: NpcImportance) {
  const map = {
    minor: "default",
    supporting: "info",
    major: "purple",
  } as const;
  return map[importance];
}

function difficultyBadgeVariant(difficulty: EncounterDifficulty) {
  const map: Record<
    EncounterDifficulty,
    "success" | "warning" | "danger" | "info" | "default" | "purple"
  > = {
    trivial: "default",
    easy: "success",
    low: "success",
    medium: "warning",
    moderate: "warning",
    hard: "danger",
    severe: "danger",
    deadly: "purple",
    extreme: "purple",
  };
  return map[difficulty];
}

function lootTypeBadgeVariant(lootType: LootType) {
  const map = {
    hoard: "warning",
    individual: "info",
    shop: "success",
  } as const;
  return map[lootType];
}

function LibraryPage() {
  const navigate = useNavigate();
  const activeCampaignId = useAppStore((s) => s.activeCampaignId);
  const [activeTab, setActiveTab] = useState<GenerationType>("npc");
  const [searchQuery, setSearchQuery] = useState("");

  const { data: allNpcs, isLoading: npcsLoading } = useNpcs(
    activeCampaignId ?? ""
  );
  const { data: allEncounters, isLoading: encountersLoading } = useEncounters(
    activeCampaignId ?? ""
  );
  const { data: allLoot, isLoading: lootLoading } = useLootTables(
    activeCampaignId ?? ""
  );
  const { data: allRecaps, isLoading: recapsLoading } = useRecaps(
    activeCampaignId ?? ""
  );

  const npcs = useMemo(() => {
    const items = allNpcs ?? [];
    if (!searchQuery) return items;
    const q = searchQuery.toLowerCase();
    return items.filter(
      (n) =>
        n.name.toLowerCase().includes(q) ||
        (n.occupation && n.occupation.toLowerCase().includes(q))
    );
  }, [allNpcs, searchQuery]);

  const encounters = useMemo(() => {
    const items = allEncounters ?? [];
    if (!searchQuery) return items;
    const q = searchQuery.toLowerCase();
    return items.filter(
      (e) =>
        (e.environment && e.environment.toLowerCase().includes(q)) ||
        (e.narrative_hook && e.narrative_hook.toLowerCase().includes(q))
    );
  }, [allEncounters, searchQuery]);

  const loot = useMemo(() => {
    const items = allLoot ?? [];
    if (!searchQuery) return items;
    const q = searchQuery.toLowerCase();
    return items.filter((l) =>
      l.items.some((item) => item.name.toLowerCase().includes(q))
    );
  }, [allLoot, searchQuery]);

  const recaps = useMemo(() => {
    const items = allRecaps ?? [];
    if (!searchQuery) return items;
    const q = searchQuery.toLowerCase();
    return items.filter(
      (r) =>
        (r.summary && r.summary.toLowerCase().includes(q)) ||
        r.key_events.some((ev) => ev.toLowerCase().includes(q))
    );
  }, [allRecaps, searchQuery]);

  if (!activeCampaignId) {
    return (
      <div className="mx-auto max-w-4xl">
        <div className="flex min-h-[40vh] flex-col items-center justify-center gap-3 text-center">
          <BookOpen className="size-10 text-surface-300" />
          <p className="text-sm text-surface-500">
            Select a campaign to view your content library.
          </p>
        </div>
      </div>
    );
  }

  function renderNpcList() {
    if (npcsLoading) {
      return (
        <div className="flex justify-center py-12">
          <Spinner size="lg" />
        </div>
      );
    }
    if (npcs.length === 0) {
      return (
        <EmptyState
          icon={Users}
          message="No saved NPCs yet. Generate your first NPC!"
        />
      );
    }
    return (
      <div className="grid gap-3 sm:grid-cols-2">
        {npcs.map((npc) => (
          <Card
            key={npc.id}
            onClick={() => navigate(`/library/npcs/${npc.id}`)}
            padding="sm"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-surface-900">
                  {npc.name}
                </p>
                <p className="mt-0.5 truncate text-sm text-surface-500">
                  {[npc.race, npc.occupation].filter(Boolean).join(" · ") ||
                    "NPC"}
                </p>
              </div>
              <Badge variant={importanceBadgeVariant(npc.importance)}>
                {npc.importance}
              </Badge>
            </div>
            <p className="mt-1.5 text-xs text-surface-400">
              {formatDate(npc.created_at)}
            </p>
          </Card>
        ))}
      </div>
    );
  }

  function renderEncounterList() {
    if (encountersLoading) {
      return (
        <div className="flex justify-center py-12">
          <Spinner size="lg" />
        </div>
      );
    }
    if (encounters.length === 0) {
      return (
        <EmptyState
          icon={Swords}
          message="No saved encounters yet. Generate your first encounter!"
        />
      );
    }
    return (
      <div className="grid gap-3 sm:grid-cols-2">
        {encounters.map((enc) => (
          <Card
            key={enc.id}
            onClick={() => navigate(`/library/encounters/${enc.id}`)}
            padding="sm"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-surface-900">
                  {enc.environment ?? "Unnamed Encounter"}
                </p>
                <p className="mt-0.5 text-sm text-surface-500">
                  {enc.monsters.length} creature
                  {enc.monsters.length !== 1 ? "s" : ""}
                  {enc.xp_reward != null && ` · ${enc.xp_reward} XP`}
                </p>
              </div>
              <Badge variant={difficultyBadgeVariant(enc.difficulty)}>
                {enc.difficulty}
              </Badge>
            </div>
            <p className="mt-1.5 text-xs text-surface-400">
              {formatDate(enc.created_at)}
            </p>
          </Card>
        ))}
      </div>
    );
  }

  function renderLootList() {
    if (lootLoading) {
      return (
        <div className="flex justify-center py-12">
          <Spinner size="lg" />
        </div>
      );
    }
    if (loot.length === 0) {
      return (
        <EmptyState
          icon={Gem}
          message="No saved loot tables yet. Generate your first loot!"
        />
      );
    }
    return (
      <div className="grid gap-3 sm:grid-cols-2">
        {loot.map((table) => (
          <Card
            key={table.id}
            onClick={() => navigate(`/library/loot/${table.id}`)}
            padding="sm"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-surface-900">
                  {table.loot_type === "hoard"
                    ? "Treasure Hoard"
                    : table.loot_type === "individual"
                      ? "Individual Drop"
                      : "Shop Inventory"}
                </p>
                <p className="mt-0.5 text-sm text-surface-500">
                  {table.items.length} item
                  {table.items.length !== 1 ? "s" : ""}
                  {table.total_value && ` · ${table.total_value}`}
                </p>
              </div>
              <Badge variant={lootTypeBadgeVariant(table.loot_type)}>
                {table.loot_type}
              </Badge>
            </div>
            <p className="mt-1.5 text-xs text-surface-400">
              {formatDate(table.created_at)}
            </p>
          </Card>
        ))}
      </div>
    );
  }

  function renderRecapList() {
    if (recapsLoading) {
      return (
        <div className="flex justify-center py-12">
          <Spinner size="lg" />
        </div>
      );
    }
    if (recaps.length === 0) {
      return (
        <EmptyState
          icon={BookOpen}
          message="No session recaps yet. Generate your first recap!"
        />
      );
    }
    return (
      <div className="grid gap-3">
        {recaps.map((recap) => (
          <Card
            key={recap.id}
            onClick={() => navigate(`/library/recaps/${recap.id}`)}
            padding="sm"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <p className="font-medium text-surface-900">
                  Session {recap.session_number ?? "\u2014"}
                </p>
                <p className="mt-0.5 line-clamp-2 text-sm text-surface-500">
                  {recap.summary ?? "No summary available"}
                </p>
              </div>
              <Badge variant="info">
                Session {recap.session_number ?? "?"}
              </Badge>
            </div>
            <p className="mt-1.5 text-xs text-surface-400">
              {formatDate(recap.created_at)}
            </p>
          </Card>
        ))}
      </div>
    );
  }

  const tabContent: Record<GenerationType, () => ReactElement> = {
    npc: renderNpcList,
    encounter: renderEncounterList,
    loot: renderLootList,
    recap: renderRecapList,
  };

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-surface-900">Content Library</h1>
        <p className="mt-1 text-sm text-surface-500">
          Browse and manage all your saved campaign content.
        </p>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-surface-400" />
        <Input
          placeholder="Search by name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="[&_input]:pl-9"
        />
      </div>

      {/* Tabs */}
      <div className="mb-6 flex gap-1 rounded-lg border border-surface-200 bg-surface-50 p-1">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={clsx(
                "flex flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-white text-brand-700 shadow-sm"
                  : "text-surface-500 hover:text-surface-700"
              )}
            >
              <Icon className="size-4" />
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Content */}
      {tabContent[activeTab]()}
    </div>
  );
}

interface EmptyStateProps {
  icon: typeof Users;
  message: string;
}

function EmptyState({ icon: Icon, message }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-surface-300 py-16 text-center">
      <Icon className="size-10 text-surface-300" />
      <p className="text-sm text-surface-400">{message}</p>
    </div>
  );
}

export default LibraryPage;
