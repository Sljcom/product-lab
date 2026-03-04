import { useState } from "react";
import {
  Save,
  Copy,
  Check,
  BookOpen,
  MapPin,
  UserRound,
  AlertCircle,
} from "lucide-react";
import clsx from "clsx";
import type { SessionRecap } from "@/types/generation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface RecapResultCardProps {
  recap: SessionRecap;
  onSave: () => void;
}

export function RecapResultCard({ recap, onSave }: RecapResultCardProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const text = formatRecapAsText(recap);
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div
      className={clsx(
        "rounded-xl border border-emerald-200/60 bg-gradient-to-b from-emerald-50/50 to-teal-50/30 shadow-sm",
        "overflow-hidden"
      )}
    >
      {/* Header */}
      <div className="border-b border-emerald-200/40 bg-emerald-100/20 px-6 py-4">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-surface-900">
              Session {recap.session_number ?? "?"} Recap
            </h2>
            <p className="mt-0.5 text-sm text-surface-500">
              Generated from your session notes
            </p>
          </div>
          <BookOpen className="size-6 text-emerald-400" />
        </div>
      </div>

      {/* Body */}
      <div className="space-y-5 px-6 py-5">
        {/* Narrative Summary */}
        {recap.summary && (
          <section>
            <h3 className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-surface-400">
              Narrative Summary
            </h3>
            <p className="text-sm leading-relaxed text-surface-700">
              {recap.summary}
            </p>
          </section>
        )}

        {/* Key Events */}
        {recap.key_events.length > 0 && (
          <section>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-surface-400">
              Key Events
            </h3>
            <ol className="space-y-1.5">
              {recap.key_events.map((event, index) => (
                <li key={index} className="flex gap-2 text-sm text-surface-700">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-medium text-emerald-700">
                    {index + 1}
                  </span>
                  <span className="leading-relaxed">{event}</span>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* New NPCs */}
        {recap.new_npcs.length > 0 && (
          <section>
            <h3 className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-surface-400">
              <UserRound className="size-3.5" />
              New NPCs Introduced
            </h3>
            <ul className="space-y-1">
              {recap.new_npcs.map((npc) => (
                <li key={npc} className="flex items-start gap-2">
                  <Badge variant="purple" size="sm">
                    NPC
                  </Badge>
                  <span className="text-sm text-surface-700">{npc}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* New Locations */}
        {recap.new_locations.length > 0 && (
          <section>
            <h3 className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-surface-400">
              <MapPin className="size-3.5" />
              New Locations Visited
            </h3>
            <ul className="space-y-1">
              {recap.new_locations.map((location) => (
                <li key={location} className="flex items-start gap-2">
                  <Badge variant="info" size="sm">
                    Location
                  </Badge>
                  <span className="text-sm text-surface-700">{location}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Unresolved Threads */}
        {recap.unresolved_threads.length > 0 && (
          <section>
            <h3 className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-surface-400">
              <AlertCircle className="size-3.5" />
              Unresolved Threads
            </h3>
            <ul className="space-y-1.5">
              {recap.unresolved_threads.map((thread) => (
                <li
                  key={thread}
                  className="flex items-start gap-2 text-sm text-surface-700"
                >
                  <span className="mt-1 size-1.5 shrink-0 rounded-full bg-amber-400" />
                  <span className="leading-relaxed">{thread}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-2 border-t border-emerald-200/40 bg-emerald-100/10 px-6 py-4">
        <Button variant="primary" size="sm" onClick={onSave}>
          <Save className="size-4" />
          Save Recap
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

function formatRecapAsText(recap: SessionRecap): string {
  const lines: string[] = [];
  lines.push(`# Session ${recap.session_number ?? "?"} Recap`);
  lines.push("");
  if (recap.summary) {
    lines.push(`## Summary\n${recap.summary}`);
    lines.push("");
  }
  if (recap.key_events.length > 0) {
    lines.push("## Key Events");
    recap.key_events.forEach((event, i) => {
      lines.push(`${i + 1}. ${event}`);
    });
    lines.push("");
  }
  if (recap.new_npcs.length > 0) {
    lines.push("## New NPCs");
    for (const npc of recap.new_npcs) {
      lines.push(`- ${npc}`);
    }
    lines.push("");
  }
  if (recap.new_locations.length > 0) {
    lines.push("## New Locations");
    for (const loc of recap.new_locations) {
      lines.push(`- ${loc}`);
    }
    lines.push("");
  }
  if (recap.unresolved_threads.length > 0) {
    lines.push("## Unresolved Threads");
    for (const thread of recap.unresolved_threads) {
      lines.push(`- ${thread}`);
    }
  }
  return lines.join("\n");
}
