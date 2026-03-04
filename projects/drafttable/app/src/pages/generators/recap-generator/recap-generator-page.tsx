import { useState } from "react";
import { ScrollText } from "lucide-react";
import type { SessionRecap, RecapGenerationParams } from "@/types/generation";
import { useAppStore } from "@/stores/app-store";
import { useGenerateRecap } from "@/hooks/use-recaps";
import { Spinner } from "@/components/ui/spinner";
import { RecapForm } from "./recap-form";
import { RecapResultCard } from "./recap-result-card";

function RecapGeneratorPage() {
  const activeCampaignId = useAppStore((s) => s.activeCampaignId);
  const showToast = useAppStore((s) => s.showToast);
  const incrementGenerationCount = useAppStore(
    (s) => s.incrementGenerationCount
  );
  const generateRecap = useGenerateRecap();
  const [result, setResult] = useState<SessionRecap | null>(null);

  async function handleGenerate(params: RecapGenerationParams) {
    if (!activeCampaignId) {
      showToast("Please select a campaign first.", "error");
      return;
    }
    setResult(null);
    try {
      const recap = await generateRecap.mutateAsync({
        campaignId: activeCampaignId,
        params,
      });
      setResult(recap);
      incrementGenerationCount();
      showToast("Recap generated!", "success");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Generation failed";
      showToast(message, "error");
    }
  }

  function handleSave() {
    showToast("Recap auto-saved!", "info");
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-lg bg-emerald-50 p-2">
          <ScrollText className="size-6 text-emerald-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-surface-900">
            Generate Session Recap
          </h1>
          <p className="text-sm text-surface-500">
            Turn your messy session notes into a polished narrative recap
          </p>
        </div>
      </div>

      <RecapForm
        onGenerate={handleGenerate}
        isGenerating={generateRecap.isPending}
      />

      {generateRecap.isPending && (
        <div className="mt-8 flex flex-col items-center gap-3 py-12">
          <Spinner size="lg" />
          <p className="text-sm font-medium text-surface-500">
            Writing your recap...
          </p>
        </div>
      )}

      {!generateRecap.isPending && result && (
        <div className="mt-8">
          <RecapResultCard recap={result} onSave={handleSave} />
        </div>
      )}
    </div>
  );
}

export default RecapGeneratorPage;
