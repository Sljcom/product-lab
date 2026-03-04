"use client";

import { useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import { Columns2, ArrowLeftRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { AILoadingState } from "./AILoadingState";
import { AI_STYLES, type AIStyle } from "@/types/design";
import { useDesign } from "./useDesign";
import { useDesignHistory } from "./useDesignHistory";
import { useAnnounce } from "@/components/AriaLiveAnnouncer";
import { toast } from "@/lib/useToast";
import { AIUsageTracker } from "./AIUsageTracker";

type CompareMode = "slider" | "side-by-side";

export function StyleTransfer() {
  const [selectedStyle, setSelectedStyle] = useState<AIStyle | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [compareMode, setCompareMode] = useState<CompareMode>("slider");

  const originalImageUrl = useDesign((s) => s.originalImageUrl);
  const setDesignImage = useDesign((s) => s.setDesignImage);
  const setAiStyle = useDesign((s) => s.setAiStyle);
  const addHistoryEntry = useDesignHistory((s) => s.addEntry);
  const { announce } = useAnnounce();

  const handleTransfer = async (style: AIStyle) => {
    if (!originalImageUrl) return;
    setSelectedStyle(style);
    setLoading(true);
    setError(null);
    const styleName = AI_STYLES.find((s) => s.id === style)?.name ?? style;
    announce(`Applying ${styleName} style transfer. This may take a moment.`);

    try {
      const res = await fetch("/api/ai/style", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image_url: originalImageUrl, style }),
      });

      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        throw new Error(data.error ?? "Style transfer failed");
      }

      const data = (await res.json()) as { image_url: string };
      setResultUrl(data.image_url);
      setAiStyle(style);
      window.dispatchEvent(new CustomEvent("ai-usage-changed"));
      announce(`${styleName} style transfer complete. Drag the slider to compare, or click "Use This Design" to apply it.`);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong";
      setError(message);
      toast.error(message);
      announce(`Style transfer failed: ${message}`, "assertive");
    } finally {
      setLoading(false);
    }
  };

  const handleUse = () => {
    if (resultUrl && selectedStyle) {
      setDesignImage(resultUrl, true);

      // Save to design history
      const styleName = AI_STYLES.find((s) => s.id === selectedStyle)?.name ?? selectedStyle;
      addHistoryEntry({
        imageUrl: resultUrl,
        thumbnailUrl: resultUrl,
        label: `${styleName} style`,
        isAiGenerated: true,
        aiPrompt: null,
        aiStyle: selectedStyle,
      });

      toast.success(`${styleName} style applied`);
      announce(`${styleName} style applied to product.`);
    }
  };

  const currentStyleName = AI_STYLES.find((s) => s.id === selectedStyle)?.name;

  if (!originalImageUrl) {
    return (
      <div className="rounded-lg border border-gray-200 bg-gray-50 p-6 text-center dark:border-gray-700 dark:bg-gray-800/50">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Upload a photo first, then come back here to apply AI styles.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <AIUsageTracker highlight="style_transfer" compact />
      <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Choose a style for your photo:</p>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {AI_STYLES.map((style) => (
          <button
            key={style.id}
            onClick={() => handleTransfer(style.id)}
            disabled={loading}
            className={clsx(
              "rounded-lg border px-3 py-2 text-left transition-colors",
              selectedStyle === style.id
                ? "border-accent-500 bg-accent-50 dark:border-accent-400 dark:bg-accent-950/50"
                : "border-gray-200 hover:border-accent-300 hover:bg-accent-50/50 dark:border-gray-700 dark:hover:border-accent-600 dark:hover:bg-accent-950/30",
              loading && "cursor-not-allowed opacity-50"
            )}
          >
            <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{style.name}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{style.description}</p>
          </button>
        ))}
      </div>

      {error && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-950/50 dark:text-red-400">{error}</p>
      )}

      {loading && (
        <AILoadingState
          variant="style"
          styleName={currentStyleName}
        />
      )}

      {resultUrl && !loading && (
        <div className="flex flex-col gap-3">
          {/* Compare mode toggle */}
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
              Compare result
            </p>
            <div className="flex items-center gap-1 rounded-lg border border-gray-200 bg-gray-50 p-0.5 dark:border-gray-700 dark:bg-gray-800">
              <button
                onClick={() => setCompareMode("slider")}
                className={clsx(
                  "flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition-colors",
                  compareMode === "slider"
                    ? "bg-white text-gray-900 shadow-sm dark:bg-gray-700 dark:text-gray-100"
                    : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                )}
                aria-label="Slider comparison"
                title="Slider comparison"
              >
                <ArrowLeftRight className="h-3.5 w-3.5" />
                Slider
              </button>
              <button
                onClick={() => setCompareMode("side-by-side")}
                className={clsx(
                  "flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition-colors",
                  compareMode === "side-by-side"
                    ? "bg-white text-gray-900 shadow-sm dark:bg-gray-700 dark:text-gray-100"
                    : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                )}
                aria-label="Side by side comparison"
                title="Side by side comparison"
              >
                <Columns2 className="h-3.5 w-3.5" />
                Side by Side
              </button>
            </div>
          </div>

          {/* Comparison view */}
          {compareMode === "slider" ? (
            <BeforeAfterSlider
              beforeSrc={originalImageUrl}
              afterSrc={resultUrl}
              beforeLabel="Original"
              afterLabel={currentStyleName ?? "Styled"}
            />
          ) : (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="mb-1 text-xs font-medium text-gray-500 dark:text-gray-400">Original</p>
                <Image
                  src={originalImageUrl}
                  alt="Original"
                  width={256}
                  height={256}
                  className="aspect-square w-full rounded-lg object-cover"
                />
              </div>
              <div>
                <p className="mb-1 text-xs font-medium text-gray-500 dark:text-gray-400">
                  {currentStyleName}
                </p>
                <Image
                  src={resultUrl}
                  alt="Styled"
                  width={256}
                  height={256}
                  className="aspect-square w-full rounded-lg object-cover"
                />
              </div>
            </div>
          )}

          <Button onClick={handleUse}>Use This Design</Button>
        </div>
      )}
    </div>
  );
}
