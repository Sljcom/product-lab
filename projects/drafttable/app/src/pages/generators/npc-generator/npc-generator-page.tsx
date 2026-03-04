import { useState } from "react";
import { UserRound } from "lucide-react";
import type { Npc, NPCGenerationParams } from "@/types/generation";
import { useAppStore } from "@/stores/app-store";
import { useGenerateNpc, useSaveNpc } from "@/hooks/use-npcs";
import { Spinner } from "@/components/ui/spinner";
import { NpcForm } from "./npc-form";
import { NpcResultCard } from "./npc-result-card";

function NpcGeneratorPage() {
  const activeCampaignId = useAppStore((s) => s.activeCampaignId);
  const showToast = useAppStore((s) => s.showToast);
  const incrementGenerationCount = useAppStore(
    (s) => s.incrementGenerationCount
  );
  const generateNpc = useGenerateNpc();
  const saveNpc = useSaveNpc();
  const [result, setResult] = useState<Npc | null>(null);

  async function handleGenerate(params: NPCGenerationParams) {
    if (!activeCampaignId) {
      showToast("Please select a campaign first.", "error");
      return;
    }
    setResult(null);
    try {
      const npc = await generateNpc.mutateAsync({
        campaignId: activeCampaignId,
        params,
      });
      setResult(npc);
      incrementGenerationCount();
      showToast("NPC generated!", "success");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Generation failed";
      showToast(message, "error");
    }
  }

  function handleSave() {
    if (result) {
      saveNpc.mutate(
        { npcId: result.id, isSaved: true },
        {
          onSuccess: (saved) => {
            setResult(saved);
            showToast("NPC saved to library!", "success");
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
        <div className="rounded-lg bg-violet-50 p-2">
          <UserRound className="size-6 text-violet-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-surface-900">Generate NPC</h1>
          <p className="text-sm text-surface-500">
            Create a unique non-player character for your campaign
          </p>
        </div>
      </div>

      <NpcForm
        onGenerate={handleGenerate}
        isGenerating={generateNpc.isPending}
      />

      {generateNpc.isPending && (
        <div className="mt-8 flex flex-col items-center gap-3 py-12">
          <Spinner size="lg" />
          <p className="text-sm font-medium text-surface-500">
            Crafting your NPC...
          </p>
        </div>
      )}

      {!generateNpc.isPending && result && (
        <div className="mt-8">
          <NpcResultCard
            npc={result}
            onSave={handleSave}
            onRegenerate={handleRegenerate}
          />
        </div>
      )}
    </div>
  );
}

export default NpcGeneratorPage;
