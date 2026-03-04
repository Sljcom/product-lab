import { useState } from "react";
import { Sparkles, Wand2 } from "lucide-react";
import clsx from "clsx";
import type { NPCGenerationParams } from "@/types/generation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface NpcFormProps {
  onGenerate: (params: NPCGenerationParams) => void;
  isGenerating: boolean;
}

export function NpcForm({ onGenerate, isGenerating }: NpcFormProps) {
  const [role, setRole] = useState("");
  const [mode, setMode] = useState<"quick" | "detailed">("quick");
  const [traits, setTraits] = useState("");
  const [connections, setConnections] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params: NPCGenerationParams = {
      role: role.trim(),
      mode,
      traits: traits.trim()
        ? traits
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean)
        : undefined,
      connections: connections.trim()
        ? connections
            .split(",")
            .map((c) => c.trim())
            .filter(Boolean)
        : undefined,
    };
    onGenerate(params);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Input
        label="Role / Type"
        placeholder='e.g. "tavern keeper", "elven ranger", "corrupt merchant"'
        value={role}
        onChange={(e) => setRole(e.target.value)}
        required
        disabled={isGenerating}
      />

      <div className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-surface-700">
          Generation Mode
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setMode("quick")}
            disabled={isGenerating}
            className={clsx(
              "flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors",
              mode === "quick"
                ? "border-brand-500 bg-brand-50 text-brand-700"
                : "border-surface-300 bg-white text-surface-600 hover:bg-surface-50"
            )}
          >
            <Sparkles className="size-4" />
            Quick
          </button>
          <button
            type="button"
            onClick={() => setMode("detailed")}
            disabled={isGenerating}
            className={clsx(
              "flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors",
              mode === "detailed"
                ? "border-brand-500 bg-brand-50 text-brand-700"
                : "border-surface-300 bg-white text-surface-600 hover:bg-surface-50"
            )}
          >
            <Wand2 className="size-4" />
            Detailed
          </button>
        </div>
        <p className="text-xs text-surface-500">
          {mode === "quick"
            ? "Fast generation with essential details"
            : "Full character with backstory, secrets, and stat block"}
        </p>
      </div>

      <Input
        label="Personality Traits"
        placeholder="e.g. grumpy, kind-hearted, suspicious (comma-separated)"
        value={traits}
        onChange={(e) => setTraits(e.target.value)}
        helperText="Optional. Leave blank to let the AI decide."
        disabled={isGenerating}
      />

      <Input
        label="Connections to Existing NPCs"
        placeholder='e.g. "rival of Gareth the Smith", "sister of Queen Aria"'
        value={connections}
        onChange={(e) => setConnections(e.target.value)}
        helperText="Optional. Reference existing characters for richer worldbuilding."
        disabled={isGenerating}
      />

      <Button
        type="submit"
        size="lg"
        loading={isGenerating}
        className="bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800"
      >
        <Sparkles className="size-4" />
        Generate NPC
      </Button>
    </form>
  );
}
