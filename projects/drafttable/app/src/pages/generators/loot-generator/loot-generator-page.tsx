import { useState } from "react";
import { Coins } from "lucide-react";
import type { LootTable, LootGenerationParams } from "@/types/generation";
import { useAppStore } from "@/stores/app-store";
import { useGenerateLoot, useSaveLoot } from "@/hooks/use-loot";
import { Spinner } from "@/components/ui/spinner";
import { LootForm } from "./loot-form";
import { LootResultCard } from "./loot-result-card";

function LootGeneratorPage() {
  const activeCampaignId = useAppStore((s) => s.activeCampaignId);
  const showToast = useAppStore((s) => s.showToast);
  const incrementGenerationCount = useAppStore(
    (s) => s.incrementGenerationCount
  );
  const generateLoot = useGenerateLoot();
  const saveLoot = useSaveLoot();
  const [result, setResult] = useState<LootTable | null>(null);

  async function handleGenerate(params: LootGenerationParams) {
    if (!activeCampaignId) {
      showToast("Please select a campaign first.", "error");
      return;
    }
    setResult(null);
    try {
      const loot = await generateLoot.mutateAsync({
        campaignId: activeCampaignId,
        params,
      });
      setResult(loot);
      incrementGenerationCount();
      showToast("Loot generated!", "success");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Generation failed";
      showToast(message, "error");
    }
  }

  function handleSave() {
    if (result) {
      saveLoot.mutate(
        { lootId: result.id, isSaved: true },
        {
          onSuccess: (saved) => {
            setResult(saved);
            showToast("Loot saved to library!", "success");
          },
        }
      );
    }
  }

  function handleRegenerate() {
    setResult(null);
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-lg bg-amber-50 p-2">
          <Coins className="size-6 text-amber-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-surface-900">
            Generate Loot
          </h1>
          <p className="text-sm text-surface-500">
            Create treasure hoards, individual drops, or shop inventories
          </p>
        </div>
      </div>

      <LootForm
        onGenerate={handleGenerate}
        isGenerating={generateLoot.isPending}
      />

      {generateLoot.isPending && (
        <div className="mt-8 flex flex-col items-center gap-3 py-12">
          <Spinner size="lg" />
          <p className="text-sm font-medium text-surface-500">
            Rolling for loot...
          </p>
        </div>
      )}

      {!generateLoot.isPending && result && (
        <div className="mt-8">
          <LootResultCard
            loot={result}
            onSave={handleSave}
            onRegenerate={handleRegenerate}
          />
        </div>
      )}
    </div>
  );
}

export default LootGeneratorPage;
