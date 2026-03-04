import { useState } from "react";
import { Save, RefreshCw, Copy, Check, Gem } from "lucide-react";
import clsx from "clsx";
import type { LootTable, LootItem } from "@/types/generation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface LootResultCardProps {
  loot: LootTable;
  onSave: () => void;
  onRegenerate: () => void;
}

function getRarityVariant(
  rarity: string
): "default" | "success" | "info" | "warning" | "danger" | "purple" {
  switch (rarity.toLowerCase()) {
    case "common":
      return "default";
    case "uncommon":
      return "success";
    case "rare":
      return "info";
    case "very rare":
      return "purple";
    case "legendary":
      return "warning";
    case "artifact":
      return "danger";
    default:
      return "default";
  }
}

function getLootTypeLabel(lootType: string): string {
  switch (lootType) {
    case "hoard":
      return "Treasure Hoard";
    case "individual":
      return "Individual Drop";
    case "shop":
      return "Shop Inventory";
    default:
      return lootType;
  }
}

export function LootResultCard({
  loot,
  onSave,
  onRegenerate,
}: LootResultCardProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const text = formatLootAsText(loot);
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div
      className={clsx(
        "rounded-xl border border-amber-200/60 bg-gradient-to-b from-amber-50/60 to-yellow-50/30 shadow-sm",
        "overflow-hidden"
      )}
    >
      {/* Header */}
      <div className="border-b border-amber-200/40 bg-amber-100/30 px-6 py-4">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-surface-900">
              {getLootTypeLabel(loot.loot_type)}
            </h2>
            <div className="mt-1.5 flex flex-wrap items-center gap-2">
              <Badge variant="warning">
                {getLootTypeLabel(loot.loot_type)}
              </Badge>
              {loot.party_level != null && (
                <span className="text-sm text-surface-500">
                  Party Level {loot.party_level}
                </span>
              )}
              {loot.total_value && (
                <span className="text-sm font-medium text-amber-700">
                  Total: {loot.total_value}
                </span>
              )}
            </div>
          </div>
          <Gem className="size-6 text-amber-400" />
        </div>
      </div>

      {/* Items Table */}
      <div className="px-6 py-5">
        {loot.items.length > 0 && (
          <section>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-surface-400">
              Items ({loot.items.length})
            </h3>
            <div className="space-y-3">
              {loot.items.map((item) => (
                <LootItemCard key={item.name} item={item} />
              ))}
            </div>
          </section>
        )}

        {/* Total Value */}
        {loot.total_value && (
          <div className="mt-5 flex items-center justify-between rounded-lg border border-amber-200/60 bg-amber-50/50 px-4 py-3">
            <span className="text-sm font-medium text-amber-700">
              Total Hoard Value
            </span>
            <span className="text-lg font-bold text-amber-800">
              {loot.total_value}
            </span>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-2 border-t border-amber-200/40 bg-amber-100/10 px-6 py-4">
        <Button
          variant="primary"
          size="sm"
          onClick={onSave}
          disabled={loot.is_saved}
        >
          {loot.is_saved ? (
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

interface LootItemCardProps {
  item: LootItem;
}

function LootItemCard({ item }: LootItemCardProps) {
  return (
    <div className="rounded-lg border border-surface-200 bg-white/70 px-4 py-3">
      <div className="mb-1.5 flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-surface-800">
            {item.name}
          </span>
          <Badge variant={getRarityVariant(item.rarity)}>{item.rarity}</Badge>
        </div>
        <span className="whitespace-nowrap text-sm font-medium text-amber-700">
          {item.value}
        </span>
      </div>
      <p className="text-xs leading-relaxed text-surface-600">
        {item.description}
      </p>
      {item.mechanical_effect && (
        <p className="mt-1.5 text-xs leading-relaxed text-surface-500">
          <span className="font-medium text-surface-600">Effect:</span>{" "}
          {item.mechanical_effect}
        </p>
      )}
    </div>
  );
}

function formatLootAsText(loot: LootTable): string {
  const lines: string[] = [];
  lines.push(`# ${getLootTypeLabel(loot.loot_type)}`);
  if (loot.party_level != null) {
    lines.push(`Party Level: ${loot.party_level}`);
  }
  if (loot.total_value) {
    lines.push(`Total Value: ${loot.total_value}`);
  }
  lines.push("");
  lines.push("## Items");
  for (const item of loot.items) {
    lines.push(`### ${item.name} (${item.rarity}) - ${item.value}`);
    lines.push(item.description);
    if (item.mechanical_effect) {
      lines.push(`Effect: ${item.mechanical_effect}`);
    }
    lines.push("");
  }
  return lines.join("\n");
}
