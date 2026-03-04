"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import { Sparkles, Check, MousePointerClick, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Textarea";
import { AILoadingState } from "./AILoadingState";
import { PromptSuggest } from "./PromptSuggest";
import { useDesign } from "./useDesign";
import { useDesignHistory } from "./useDesignHistory";
import { useAnnounce } from "@/components/AriaLiveAnnouncer";
import { toast } from "@/lib/useToast";
import { AIUsageTracker } from "./AIUsageTracker";

export function AIGenerator() {
  const [prompt, setPrompt] = useState("");
  const [results, setResults] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [selectedUrl, setSelectedUrl] = useState<string | null>(null);
  const setDesignImage = useDesign((s) => s.setDesignImage);
  const setAiPrompt = useDesign((s) => s.setAiPrompt);
  const addHistoryEntry = useDesignHistory((s) => s.addEntry);
  const { announce } = useAnnounce();

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setError(null);
    setSelectedUrl(null);
    announce("Generating AI designs. This may take a moment.");

    try {
      const res = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: prompt.trim() }),
      });

      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        throw new Error(data.error ?? "Generation failed");
      }

      const data = (await res.json()) as { images: string[] };
      setResults(data.images);
      setAiPrompt(prompt.trim());
      window.dispatchEvent(new CustomEvent("ai-usage-changed"));
      announce(`${data.images.length} design options generated. Select one to apply to your product.`);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong";
      setError(message);
      toast.error(message);
      announce(`AI generation failed: ${message}`, "assertive");
    } finally {
      setLoading(false);
    }
  };

  const selectImage = (url: string) => {
    setSelectedUrl(url);
    setDesignImage(url, true);

    // Save to design history
    const trimmedPrompt = prompt.trim();
    addHistoryEntry({
      imageUrl: url,
      thumbnailUrl: url,
      label: trimmedPrompt.length > 30 ? trimmedPrompt.slice(0, 30) + "..." : trimmedPrompt,
      isAiGenerated: true,
      aiPrompt: trimmedPrompt,
      aiStyle: null,
    });

    toast.success("AI design applied to product");
    announce("AI design applied to product.");
  };

  return (
    <div className="flex flex-col gap-4">
      <AIUsageTracker highlight="generate" compact />
      <Textarea
        label="Describe your design"
        placeholder='e.g., "A cute cartoon golden retriever wearing sunglasses"'
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        rows={3}
        maxLength={500}
      />
      <PromptSuggest onSelect={(p) => setPrompt(p)} />
      <Button
        onClick={handleGenerate}
        loading={loading}
        disabled={!prompt.trim() || loading}
      >
        Generate 4 Options
      </Button>

      {error && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-950/50 dark:text-red-400">{error}</p>
      )}

      {loading && <AILoadingState variant="generate" />}

      <AnimatePresence mode="wait">
        {results.length > 0 && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            {/* Results header */}
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex h-6 w-6 items-center justify-center rounded-md bg-brand-100 dark:bg-brand-900/50">
                  <Sparkles className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
                </div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {results.length} designs generated
                </p>
              </div>
              <button
                onClick={handleGenerate}
                disabled={loading || !prompt.trim()}
                className="flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 disabled:opacity-40 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-200"
              >
                <RefreshCw className="h-3 w-3" />
                Regenerate
              </button>
            </div>

            {/* Instruction hint */}
            {!selectedUrl && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="mb-3 flex items-center gap-2 rounded-lg border border-dashed border-brand-200 bg-brand-50/50 px-3 py-2 dark:border-brand-800/50 dark:bg-brand-950/30"
              >
                <MousePointerClick className="h-3.5 w-3.5 shrink-0 text-brand-500" />
                <p className="text-xs text-brand-600 dark:text-brand-400">
                  Click a design to apply it to your product
                </p>
              </motion.div>
            )}

            {/* Results grid */}
            <div className="grid grid-cols-2 gap-3">
              {results.map((url, i) => {
                const isSelected = selectedUrl === url;
                return (
                  <motion.button
                    key={i}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: i * 0.08 }}
                    onClick={() => selectImage(url)}
                    className={clsx(
                      "group relative overflow-hidden rounded-xl border-2 transition-all",
                      isSelected
                        ? "border-brand-500 ring-2 ring-brand-500/30 shadow-lg shadow-brand-500/10"
                        : "border-gray-200 hover:border-brand-300 hover:shadow-md dark:border-gray-700 dark:hover:border-brand-500"
                    )}
                  >
                    <div className="relative aspect-square overflow-hidden">
                      <Image
                        src={url}
                        alt={`Generated design ${i + 1}`}
                        width={256}
                        height={256}
                        className={clsx(
                          "aspect-square w-full object-cover transition-transform duration-300",
                          !isSelected && "group-hover:scale-105"
                        )}
                      />

                      {/* Hover overlay — "Use this design" */}
                      {!isSelected && (
                        <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                          <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium text-gray-800 shadow-sm backdrop-blur-sm dark:bg-gray-800/90 dark:text-gray-200">
                            <MousePointerClick className="h-3 w-3" />
                            Use this design
                          </span>
                        </div>
                      )}

                      {/* Selected state overlay */}
                      <AnimatePresence>
                        {isSelected && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="absolute inset-0 bg-brand-600/10"
                          >
                            {/* Checkmark badge */}
                            <motion.div
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ type: "spring", stiffness: 400, damping: 20, delay: 0.1 }}
                              className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-brand-600 text-white shadow-md"
                            >
                              <Check className="h-4 w-4" strokeWidth={3} />
                            </motion.div>

                            {/* "Applied" label */}
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-900/60 to-transparent px-3 pb-2.5 pt-6">
                              <span className="flex items-center gap-1.5 text-xs font-medium text-white">
                                <Check className="h-3 w-3" />
                                Applied to product
                              </span>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Option number label */}
                    {!isSelected && (
                      <div className="absolute left-2 top-2 flex h-6 w-6 items-center justify-center rounded-md bg-black/40 text-[11px] font-bold text-white backdrop-blur-sm">
                        {i + 1}
                      </div>
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Selection confirmation */}
            <AnimatePresence>
              {selectedUrl && (
                <motion.p
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="mt-3 flex items-center gap-1.5 text-xs font-medium text-green-600 dark:text-green-400"
                >
                  <Check className="h-3.5 w-3.5" />
                  Design applied — you can adjust its position on the canvas
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
