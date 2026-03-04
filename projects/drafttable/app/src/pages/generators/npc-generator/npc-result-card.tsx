import { useState } from "react";
import {
  Save,
  RefreshCw,
  Copy,
  Edit,
  ChevronDown,
  ChevronUp,
  Check,
} from "lucide-react";
import clsx from "clsx";
import type { Npc } from "@/types/generation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface NpcResultCardProps {
  npc: Npc;
  onSave: () => void;
  onRegenerate: () => void;
}

export function NpcResultCard({
  npc,
  onSave,
  onRegenerate,
}: NpcResultCardProps) {
  const [secretRevealed, setSecretRevealed] = useState(false);
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const text = formatNpcAsText(npc);
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div
      className={clsx(
        "rounded-xl border border-amber-200/60 bg-gradient-to-b from-amber-50/80 to-orange-50/40 shadow-sm",
        "overflow-hidden"
      )}
    >
      {/* Header */}
      <div className="border-b border-amber-200/40 bg-amber-100/30 px-6 py-4">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-surface-900">
              {npc.name}
            </h2>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-surface-600">
              {npc.race && <span>{npc.race}</span>}
              {npc.race && npc.occupation && (
                <span className="text-surface-300">&middot;</span>
              )}
              {npc.occupation && <span>{npc.occupation}</span>}
              {npc.age && (
                <>
                  <span className="text-surface-300">&middot;</span>
                  <span>{npc.age}</span>
                </>
              )}
              {npc.gender && (
                <>
                  <span className="text-surface-300">&middot;</span>
                  <span>{npc.gender}</span>
                </>
              )}
            </div>
          </div>
          <Badge variant="purple">{npc.importance}</Badge>
        </div>
      </div>

      {/* Body */}
      <div className="space-y-5 px-6 py-5">
        {/* Appearance */}
        {npc.appearance && (
          <section>
            <h3 className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-surface-400">
              Appearance
            </h3>
            <p className="text-sm leading-relaxed text-surface-700">
              {npc.appearance}
            </p>
          </section>
        )}

        {/* Personality Traits */}
        {npc.personality_traits.length > 0 && (
          <section>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-surface-400">
              Personality Traits
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {npc.personality_traits.map((trait) => (
                <Badge key={trait} variant="info">
                  {trait}
                </Badge>
              ))}
            </div>
          </section>
        )}

        {/* Backstory */}
        {npc.backstory && (
          <section>
            <h3 className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-surface-400">
              Backstory
            </h3>
            <p className="text-sm leading-relaxed text-surface-700">
              {npc.backstory}
            </p>
          </section>
        )}

        {/* Secret (Collapsible) */}
        {npc.secret && (
          <section>
            <button
              type="button"
              onClick={() => setSecretRevealed(!secretRevealed)}
              className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-red-500 transition-colors hover:text-red-600"
            >
              Secret
              {secretRevealed ? (
                <ChevronUp className="size-3.5" />
              ) : (
                <ChevronDown className="size-3.5" />
              )}
            </button>
            {secretRevealed ? (
              <p className="mt-1.5 rounded-lg border border-red-200/50 bg-red-50/50 px-3 py-2 text-sm leading-relaxed text-surface-700">
                {npc.secret}
              </p>
            ) : (
              <p className="mt-1.5 text-xs italic text-surface-400">
                Click to reveal hidden information (DM eyes only)
              </p>
            )}
          </section>
        )}

        {/* Voice Notes */}
        {npc.voice_notes && (
          <section>
            <h3 className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-surface-400">
              Voice & Mannerisms
            </h3>
            <p className="text-sm italic leading-relaxed text-surface-600">
              {npc.voice_notes}
            </p>
          </section>
        )}

        {/* Stat Block */}
        {npc.stat_block && Object.keys(npc.stat_block).length > 0 && (
          <section>
            <h3 className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-surface-400">
              Stat Block
            </h3>
            <pre className="overflow-x-auto rounded-lg border border-surface-200 bg-surface-50 px-4 py-3 font-mono text-xs leading-relaxed text-surface-700">
              {JSON.stringify(npc.stat_block, null, 2)}
            </pre>
          </section>
        )}
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-2 border-t border-amber-200/40 bg-amber-100/20 px-6 py-4">
        <Button
          variant="primary"
          size="sm"
          onClick={onSave}
          disabled={npc.is_saved}
        >
          {npc.is_saved ? (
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
        <Button variant="ghost" size="sm">
          <Edit className="size-4" />
          Edit
        </Button>
      </div>
    </div>
  );
}

function formatNpcAsText(npc: Npc): string {
  const lines: string[] = [];
  lines.push(`# ${npc.name}`);
  if (npc.race ?? npc.occupation) {
    lines.push(
      [npc.race, npc.occupation, npc.age, npc.gender]
        .filter(Boolean)
        .join(" | ")
    );
  }
  lines.push(`Importance: ${npc.importance}`);
  lines.push("");
  if (npc.appearance) {
    lines.push(`## Appearance\n${npc.appearance}`);
    lines.push("");
  }
  if (npc.personality_traits.length > 0) {
    lines.push(`## Personality Traits\n${npc.personality_traits.join(", ")}`);
    lines.push("");
  }
  if (npc.backstory) {
    lines.push(`## Backstory\n${npc.backstory}`);
    lines.push("");
  }
  if (npc.secret) {
    lines.push(`## Secret\n${npc.secret}`);
    lines.push("");
  }
  if (npc.voice_notes) {
    lines.push(`## Voice & Mannerisms\n${npc.voice_notes}`);
    lines.push("");
  }
  if (npc.stat_block) {
    lines.push(`## Stat Block\n${JSON.stringify(npc.stat_block, null, 2)}`);
  }
  return lines.join("\n");
}
