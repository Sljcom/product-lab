"use client";

import { useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import { Upload, ImagePlus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Textarea";
import { AILoadingState } from "./AILoadingState";
import { PromptSuggest } from "./PromptSuggest";
import { useDesign } from "./useDesign";
import { useDesignHistory } from "./useDesignHistory";
import { useAnnounce } from "@/components/AriaLiveAnnouncer";
import { toast } from "@/lib/useToast";
import { AIUsageTracker } from "./AIUsageTracker";

const STRENGTH_PRESETS = [
  { value: 0.3, label: "Subtle", description: "Keeps most of the original image" },
  { value: 0.5, label: "Balanced", description: "Mix of original and new" },
  { value: 0.65, label: "Creative", description: "Mostly new, inspired by original" },
  { value: 0.85, label: "Wild", description: "Almost entirely new creation" },
] as const;

export function AIImg2Img() {
  const [prompt, setPrompt] = useState("");
  const [strength, setStrength] = useState(0.65);
  const [results, setResults] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedUrl, setSelectedUrl] = useState<string | null>(null);
  const [localImage, setLocalImage] = useState<string | null>(null);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);

  const originalImageUrl = useDesign((s) => s.originalImageUrl);
  const designImageUrl = useDesign((s) => s.designImageUrl);
  const setDesignImage = useDesign((s) => s.setDesignImage);
  const setOriginalImage = useDesign((s) => s.setOriginalImage);
  const setAiPrompt = useDesign((s) => s.setAiPrompt);
  const addHistoryEntry = useDesignHistory((s) => s.addEntry);
  const { announce } = useAnnounce();

  // The source image is either a specifically uploaded one for img2img,
  // or the current original image from the design store
  const sourceImage = uploadedUrl ?? originalImageUrl;
  const displayImage = localImage ?? originalImageUrl ?? designImageUrl;

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate
    const validTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!validTypes.includes(file.type)) {
      toast.error("Please upload a JPG, PNG, or WebP image");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      toast.error("Image must be under 10MB");
      return;
    }

    // Show local preview immediately
    const previewUrl = URL.createObjectURL(file);
    setLocalImage(previewUrl);
    setOriginalImage(previewUrl);

    // Upload to server for AI processing
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        const data = (await res.json()) as { url: string };
        setUploadedUrl(data.url);
        setOriginalImage(data.url);
      }
    } catch {
      // Keep using existing originalImageUrl if upload fails
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim() || !sourceImage) return;
    setLoading(true);
    setError(null);
    announce("Remixing image with AI. This may take a moment.");

    try {
      const res = await fetch("/api/ai/img2img", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          image_url: sourceImage,
          prompt: prompt.trim(),
          strength,
        }),
      });

      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        throw new Error(data.error ?? "Generation failed");
      }

      const data = (await res.json()) as { images: string[] };
      setResults(data.images);
      setAiPrompt(prompt.trim());
      window.dispatchEvent(new CustomEvent("ai-usage-changed"));
      announce(`${data.images.length} remixed design options generated. Select one to apply to your product.`);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong";
      setError(message);
      toast.error(message);
      announce(`Image remix failed: ${message}`, "assertive");
    } finally {
      setLoading(false);
    }
  };

  const selectImage = (url: string) => {
    setSelectedUrl(url);
    setDesignImage(url, true);

    const trimmedPrompt = prompt.trim();
    addHistoryEntry({
      imageUrl: url,
      thumbnailUrl: url,
      label: `img2img: ${trimmedPrompt.length > 25 ? trimmedPrompt.slice(0, 25) + "..." : trimmedPrompt}`,
      isAiGenerated: true,
      aiPrompt: trimmedPrompt,
      aiStyle: null,
    });

    toast.success("AI-remixed design applied to product");
    announce("AI-remixed design applied to product.");
  };

  return (
    <div className="flex flex-col gap-4">
      <AIUsageTracker highlight="generate" compact />
      {/* Source image section */}
      <div>
        <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
          Reference image
        </p>
        {displayImage ? (
          <div className="relative">
            <Image
              src={displayImage}
              alt="Reference image"
              width={200}
              height={200}
              className="h-32 w-32 rounded-lg border border-gray-200 object-cover dark:border-gray-700"
            />
            <label className="absolute bottom-1.5 right-1.5 flex cursor-pointer items-center gap-1 rounded-md bg-white/90 px-2 py-1 text-xs font-medium text-gray-700 shadow-sm transition-colors hover:bg-white dark:bg-gray-800/90 dark:text-gray-300 dark:hover:bg-gray-800">
              <Upload className="h-3 w-3" />
              Change
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileUpload}
                className="sr-only"
              />
            </label>
          </div>
        ) : (
          <label className="flex cursor-pointer flex-col items-center gap-2 rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 p-6 transition-colors hover:border-brand-400 hover:bg-brand-50/50 dark:border-gray-600 dark:bg-gray-800 dark:hover:border-brand-500 dark:hover:bg-brand-950/20">
            <ImagePlus className="h-8 w-8 text-gray-400" />
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Upload an image to remix with AI
            </span>
            <span className="text-xs text-gray-400 dark:text-gray-500">
              JPG, PNG, or WebP (max 10MB)
            </span>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileUpload}
              className="sr-only"
            />
          </label>
        )}
      </div>

      {/* Prompt */}
      <Textarea
        label="Describe what to create from this image"
        placeholder='e.g., "Transform into a neon cyberpunk cityscape" or "Make it a retro travel poster"'
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        rows={3}
        maxLength={500}
      />

      <PromptSuggest onSelect={(p) => setPrompt(p)} />

      {/* Creativity strength */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Creativity level
          </label>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {Math.round(strength * 100)}%
          </span>
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          {STRENGTH_PRESETS.map((preset) => (
            <button
              key={preset.value}
              onClick={() => setStrength(preset.value)}
              className={clsx(
                "rounded-md px-2 py-2 text-center transition-colors",
                Math.abs(strength - preset.value) < 0.01
                  ? "bg-brand-100 text-brand-800 ring-1 ring-brand-500 dark:bg-brand-900/40 dark:text-brand-200 dark:ring-brand-400"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700"
              )}
            >
              <p className="text-xs font-medium">{preset.label}</p>
              <p className="mt-0.5 hidden text-[10px] opacity-70 sm:block">
                {preset.description}
              </p>
            </button>
          ))}
        </div>
        <input
          type="range"
          min={10}
          max={95}
          value={Math.round(strength * 100)}
          onChange={(e) => setStrength(Number(e.target.value) / 100)}
          className="range-slider mt-2 w-full"
          aria-label="Creativity strength"
        />
      </div>

      {/* Generate button */}
      <Button
        onClick={handleGenerate}
        loading={loading}
        disabled={!prompt.trim() || !sourceImage || loading}
      >
        <ImagePlus className="h-4 w-4" />
        Remix Image (4 Options)
      </Button>

      {!sourceImage && prompt.trim() && (
        <p className="text-xs text-amber-600 dark:text-amber-400">
          Upload a reference image first, or use the Upload tab to add one.
        </p>
      )}

      {/* Error */}
      {error && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-950/30 dark:text-red-400">
          {error}
        </p>
      )}

      {/* Loading */}
      {loading && <AILoadingState variant="img2img" />}

      {/* Results */}
      {results.length > 0 && !loading && (
        <div>
          <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Click a result to use it on your product:
          </p>
          <div className="grid grid-cols-2 gap-3">
            {results.map((url, i) => (
              <button
                key={i}
                onClick={() => selectImage(url)}
                className={clsx(
                  "overflow-hidden rounded-lg border-2 transition-all hover:border-brand-500",
                  selectedUrl === url
                    ? "border-brand-500 ring-2 ring-brand-500/30"
                    : "border-gray-200 dark:border-gray-700"
                )}
              >
                <Image
                  src={url}
                  alt={`Remixed design ${i + 1}`}
                  width={256}
                  height={256}
                  className="aspect-square w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
