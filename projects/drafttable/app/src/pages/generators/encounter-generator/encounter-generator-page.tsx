import { useState } from "react";
import { Swords } from "lucide-react";
import type { Encounter, EncounterGenerationParams } from "@/types/generation";
import { useAppStore } from "@/stores/app-store";
import {
  useGenerateEncounter,
  useSaveEncounter,
} from "@/hooks/use-encounters";
import { Spinner } from "@/components/ui/spinner";
import { EncounterForm } from "./encounter-form";
import { EncounterResultCard } from "./encounter-result-card";

function EncounterGeneratorPage() {
  const activeCampaignId = useAppStore((s) => s.activeCampaignId);
  const showToast = useAppStore((s) => s.showToast);
  const incrementGenerationCount = useAppStore(
    (s) => s.incrementGenerationCount
  );
  const generateEncounter = useGenerateEncounter();
  const saveEncounter = useSaveEncounter();
  const [result, setResult] = useState<Encounter | null>(null);

  async function handleGenerate(params: EncounterGenerationParams) {
    if (!activeCampaignId) {
      showToast("Please select a campaign first.", "error");
      return;
    }
    setResult(null);
    try {
      const encounter = await generateEncounter.mutateAsync({
        campaignId: activeCampaignId,
        params,
      });
      setResult(encounter);
      incrementGenerationCount();
      showToast("Encounter generated!", "success");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Generation failed";
      showToast(message, "error");
    }
  }

  function handleSave() {
    if (result) {
      saveEncounter.mutate(
        { encounterId: result.id, isSaved: true },
        {
          onSuccess: (saved) => {
            setResult(saved);
            showToast("Encounter saved to library!", "success");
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
        <div className="rounded-lg bg-red-50 p-2">
          <Swords className="size-6 text-red-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-surface-900">
            Generate Encounter
          </h1>
          <p className="text-sm text-surface-500">
            Design a tactical combat encounter for your party
          </p>
        </div>
      </div>

      <EncounterForm
        onGenerate={handleGenerate}
        isGenerating={generateEncounter.isPending}
      />

      {generateEncounter.isPending && (
        <div className="mt-8 flex flex-col items-center gap-3 py-12">
          <Spinner size="lg" />
          <p className="text-sm font-medium text-surface-500">
            Building your encounter...
          </p>
        </div>
      )}

      {!generateEncounter.isPending && result && (
        <div className="mt-8">
          <EncounterResultCard
            encounter={result}
            onSave={handleSave}
            onRegenerate={handleRegenerate}
          />
        </div>
      )}
    </div>
  );
}

export default EncounterGeneratorPage;
