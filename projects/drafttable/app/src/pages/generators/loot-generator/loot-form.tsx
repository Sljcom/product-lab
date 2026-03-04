import { useState } from "react";
import { Sparkles } from "lucide-react";
import type { LootGenerationParams, LootType } from "@/types/generation";
import { LOOT_TYPES } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

interface LootFormProps {
  onGenerate: (params: LootGenerationParams) => void;
  isGenerating: boolean;
}

export function LootForm({ onGenerate, isGenerating }: LootFormProps) {
  const [lootType, setLootType] = useState<LootType>("hoard");
  const [partyLevel, setPartyLevel] = useState("");
  const [theme, setTheme] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params: LootGenerationParams = {
      lootType,
      partyLevel: partyLevel ? parseInt(partyLevel, 10) : undefined,
      theme: theme.trim() || undefined,
    };
    onGenerate(params);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Select
        label="Loot Type"
        options={LOOT_TYPES}
        value={lootType}
        onChange={(e) => setLootType(e.target.value as LootType)}
        required
        disabled={isGenerating}
      />

      <Input
        label="Party Level"
        type="number"
        min={1}
        max={20}
        placeholder="e.g. 5"
        value={partyLevel}
        onChange={(e) => setPartyLevel(e.target.value)}
        helperText="Optional. Helps scale item rarity and value appropriately."
        disabled={isGenerating}
      />

      <Input
        label="Theme"
        placeholder="e.g. dragon's lair, pirate shipwreck, enchanted library"
        value={theme}
        onChange={(e) => setTheme(e.target.value)}
        helperText="Optional. Flavor the loot to match your setting."
        disabled={isGenerating}
      />

      <Button
        type="submit"
        size="lg"
        loading={isGenerating}
        className="bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800"
      >
        <Sparkles className="size-4" />
        Generate Loot
      </Button>
    </form>
  );
}
