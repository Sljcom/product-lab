import { useState } from "react";
import { Save, RefreshCw, Copy, Check, Shield, Skull } from "lucide-react";
import clsx from "clsx";
import type { Encounter, MonsterEntry } from "@/types/generation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface EncounterResultCardProps {
  encounter: Encounter;
  onSave: () => void;
  onRegenerate: () => void;
}

function getDifficultyVariant(
  difficulty: string
): "success" | "warning" | "danger" | "info" | "default" {
  switch (difficulty) {
    case "easy":
    case "trivial":
    case "low":
      return "success";
    case "medium":
    case "moderate":
      return "warning";
    case "hard":
    case "severe":
      return "danger";
    case "deadly":
    case "extreme":
      return "danger";
    default:
      return "default";
  }
}

export function EncounterResultCard({
  encounter,
  onSave,
  onRegenerate,
}: EncounterResultCardProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const text = formatEncounterAsText(encounter);
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div
      className={clsx(
        "rounded-xl border border-red-200/60 bg-gradient-to-b from-red-50/50 to-orange-50/30 shadow-sm",
        "overflow-hidden"
      )}
    >
      {/* Header */}
      <div className="border-b border-red-200/40 bg-red-100/20 px-6 py-4">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-surface-900">
              {encounter.environment ?? "Encounter"}
            </h2>
            <div className="mt-1.5 flex flex-wrap items-center gap-2">
              <Badge variant={getDifficultyVariant(encounter.difficulty)}>
                {encounter.difficulty.charAt(0).toUpperCase() +
                  encounter.difficulty.slice(1)}
              </Badge>
              {encounter.xp_reward != null && (
                <span className="text-sm text-surface-500">
                  {encounter.xp_reward.toLocaleString()} XP
                </span>
              )}
              <span className="text-sm text-surface-500">
                {encounter.monsters.reduce((sum, m) => sum + m.count, 0)}{" "}
                creatures
              </span>
            </div>
          </div>
          <Skull className="size-6 text-red-400" />
        </div>
      </div>

      {/* Body */}
      <div className="space-y-5 px-6 py-5">
        {/* Narrative Hook */}
        {encounter.narrative_hook && (
          <section>
            <h3 className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-surface-400">
              Narrative Hook
            </h3>
            <p className="text-sm leading-relaxed text-surface-700">
              {encounter.narrative_hook}
            </p>
          </section>
        )}

        {/* Monsters */}
        {encounter.monsters.length > 0 && (
          <section>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-surface-400">
              Monsters
            </h3>
            <div className="space-y-3">
              {encounter.monsters.map((monster) => (
                <MonsterCard key={monster.name} monster={monster} />
              ))}
            </div>
          </section>
        )}

        {/* Terrain Details */}
        {encounter.terrain_details && (
          <section>
            <h3 className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-surface-400">
              Terrain Details
            </h3>
            <p className="text-sm leading-relaxed text-surface-700">
              {encounter.terrain_details}
            </p>
          </section>
        )}

        {/* Tactical Notes */}
        {encounter.tactical_notes && (
          <section>
            <h3 className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-surface-400">
              Tactical Notes
            </h3>
            <p className="text-sm leading-relaxed text-surface-700">
              {encounter.tactical_notes}
            </p>
          </section>
        )}

        {/* XP Reward */}
        {encounter.xp_reward != null && (
          <section className="flex items-center gap-2 rounded-lg border border-amber-200/60 bg-amber-50/50 px-4 py-3">
            <span className="text-sm font-medium text-amber-700">
              Total XP Reward:
            </span>
            <span className="text-sm font-bold text-amber-800">
              {encounter.xp_reward.toLocaleString()} XP
            </span>
          </section>
        )}
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-2 border-t border-red-200/40 bg-red-100/10 px-6 py-4">
        <Button
          variant="primary"
          size="sm"
          onClick={onSave}
          disabled={encounter.is_saved}
        >
          {encounter.is_saved ? (
            <>
              <Check className="size-4" />
              Saved
            </>
          ) : (
            <>
              <Save className="size-4" />
              Save to Campaign
            </>
          )}
        </Button>
        <Button variant="secondary" size="sm" onClick={onRegenerate}>
          <RefreshCw className="size-4" />
          Regenerate
        </Button>
        <Button variant="secondary" size="sm" onClick={handleCopy}>
          {copied ? (
            <>
              <Check className="size-4" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="size-4" />
              Copy to Clipboard
            </>
          )}
        </Button>
      </div>
    </div>
  );
}

interface MonsterCardProps {
  monster: MonsterEntry;
}

function MonsterCard({ monster }: MonsterCardProps) {
  return (
    <div className="rounded-lg border border-surface-200 bg-white/70 px-4 py-3">
      <div className="mb-1.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Shield className="size-4 text-surface-400" />
          <span className="text-sm font-semibold text-surface-800">
            {monster.name}
          </span>
        </div>
        <Badge variant="default">x{monster.count}</Badge>
      </div>
      {monster.tactics && (
        <p className="text-xs leading-relaxed text-surface-600">
          <span className="font-medium text-surface-500">Tactics:</span>{" "}
          {monster.tactics}
        </p>
      )}
    </div>
  );
}

function formatEncounterAsText(encounter: Encounter): string {
  const lines: string[] = [];
  lines.push(
    `# ${encounter.environment ?? "Encounter"} (${encounter.difficulty})`
  );
  if (encounter.xp_reward != null) {
    lines.push(`XP Reward: ${encounter.xp_reward.toLocaleString()}`);
  }
  lines.push("");
  if (encounter.narrative_hook) {
    lines.push(`## Narrative Hook\n${encounter.narrative_hook}`);
    lines.push("");
  }
  if (encounter.monsters.length > 0) {
    lines.push("## Monsters");
    for (const m of encounter.monsters) {
      lines.push(`- ${m.name} (x${m.count})`);
      if (m.tactics) {
        lines.push(`  Tactics: ${m.tactics}`);
      }
    }
    lines.push("");
  }
  if (encounter.terrain_details) {
    lines.push(`## Terrain\n${encounter.terrain_details}`);
    lines.push("");
  }
  if (encounter.tactical_notes) {
    lines.push(`## Tactical Notes\n${encounter.tactical_notes}`);
  }
  return lines.join("\n");
}
