import { useState } from "react";
import { Sparkles } from "lucide-react";
import type { EncounterGenerationParams } from "@/types/generation";
import { DIFFICULTY_LEVELS_DND } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

interface EncounterFormProps {
  onGenerate: (params: EncounterGenerationParams) => void;
  isGenerating: boolean;
}

export function EncounterForm({
  onGenerate,
  isGenerating,
}: EncounterFormProps) {
  const [difficulty, setDifficulty] = useState("medium");
  const [environment, setEnvironment] = useState("");
  const [narrativeContext, setNarrativeContext] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params: EncounterGenerationParams = {
      difficulty,
      environment: environment.trim() || undefined,
      narrativeContext: narrativeContext.trim() || undefined,
    };
    onGenerate(params);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Select
        label="Difficulty"
        options={DIFFICULTY_LEVELS_DND}
        value={difficulty}
        onChange={(e) => setDifficulty(e.target.value)}
        required
        disabled={isGenerating}
      />

      <Input
        label="Environment"
        placeholder='e.g. "dark forest", "underground cavern", "bustling marketplace"'
        value={environment}
        onChange={(e) => setEnvironment(e.target.value)}
        helperText="Optional. Describe where the encounter takes place."
        disabled={isGenerating}
      />

      <Textarea
        label="Narrative Context"
        placeholder="What's happening in the story? Any specific themes, enemies, or plot hooks you want woven in?"
        value={narrativeContext}
        onChange={(e) => setNarrativeContext(e.target.value)}
        helperText="Optional. Provide story context for a more tailored encounter."
        rows={3}
        disabled={isGenerating}
      />

      <Button
        type="submit"
        size="lg"
        loading={isGenerating}
        className="bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800"
      >
        <Sparkles className="size-4" />
        Generate Encounter
      </Button>
    </form>
  );
}
