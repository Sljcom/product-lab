"use client";

import { useCallback } from "react";
import { Printer, RefreshCw, Download } from "lucide-react";
import { ThemeInput } from "./ThemeInput";
import { GeneratorTabs } from "./GeneratorTabs";
import { GeneratorOptions } from "./GeneratorOptions";
import { BingoCardDisplay } from "./BingoCard";
import { WordSearchDisplay } from "./WordSearchDisplay";
import { GeneratorEmpty } from "@/components/illustrations/GeneratorEmpty";
import { BingoCardSkeleton, WordSearchSkeleton } from "@/components/ui/Skeleton";
import { Button } from "@/components/ui/Button";
import { useGeneratorStore } from "@/store/generator.store";
import { generateBingoCard } from "@/lib/generators/bingo";
import { generateWordSearch } from "@/lib/generators/wordsearch";
import { incrementAnonymousGenerationCount } from "@/lib/utils";

export function GeneratorPage() {
  const {
    config,
    bingoCard,
    wordSearch,
    isGenerating,
    setConfig,
    setBingoCard,
    setWordSearch,
    setIsGenerating,
  } = useGeneratorStore();

  const handleGenerate = useCallback(async () => {
    if (!config.theme.trim()) return;

    setIsGenerating(true);

    // Small delay for perceived smoothness
    await new Promise((resolve) => setTimeout(resolve, 300));

    try {
      if (config.type === "bingo") {
        const card = generateBingoCard({
          theme: config.theme,
          customWords: config.customWords,
          useThemeWords: config.useThemeWords,
          gridSize: (config.gridSize as 4 | 5) ?? 5,
          freeSpace: config.freeSpace ?? true,
        });
        setBingoCard(card);
      } else {
        const ws = generateWordSearch({
          theme: config.theme,
          customWords: config.customWords,
          useThemeWords: config.useThemeWords,
          gridSize: (config.gridSize as 10 | 15 | 20) ?? 15,
          difficulty: config.difficulty ?? "medium",
        });
        setWordSearch(ws);
      }
      incrementAnonymousGenerationCount();
    } finally {
      setIsGenerating(false);
    }
  }, [config, setIsGenerating, setBingoCard, setWordSearch]);

  const handleRegenerate = () => {
    handleGenerate();
  };

  const handlePrint = () => {
    window.print();
  };

  const hasResult = config.type === "bingo" ? !!bingoCard : !!wordSearch;

  return (
    <div className="min-h-screen bg-brand-ivory">
      {/* Generator controls — sticky on desktop */}
      <div className="bg-white border-b border-stone-100 shadow-sm no-print">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-5">
          {/* Theme input */}
          <ThemeInput
            value={config.theme}
            onChange={(theme) => setConfig({ theme })}
            onGenerate={handleGenerate}
            isGenerating={isGenerating}
          />

          {/* Type tabs + options */}
          <div className="mt-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <GeneratorTabs
              activeType={config.type}
              onChange={(type) => {
                setConfig({
                  type,
                  gridSize: type === "bingo" ? 5 : 15,
                });
              }}
            />
            <GeneratorOptions
              type={config.type}
              gridSize={config.gridSize ?? (config.type === "bingo" ? 5 : 15)}
              difficulty={config.difficulty ?? "medium"}
              freeSpace={config.freeSpace ?? true}
              onGridSizeChange={(gridSize) => setConfig({ gridSize: gridSize as 4 | 5 | 10 | 15 | 20 })}
              onDifficultyChange={(difficulty) => setConfig({ difficulty })}
              onFreeSpaceChange={(freeSpace) => setConfig({ freeSpace })}
            />
          </div>
        </div>
      </div>

      {/* Preview area */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
        {isGenerating ? (
          <div className="py-8">
            {config.type === "bingo" ? <BingoCardSkeleton /> : <WordSearchSkeleton />}
          </div>
        ) : hasResult ? (
          <>
            {/* Action buttons */}
            <div className="flex gap-3 justify-center mb-8 no-print">
              <Button variant="ghost" size="sm" onClick={handleRegenerate}>
                <RefreshCw size={16} className="mr-2" />
                Regenerate
              </Button>
              <Button variant="outline" size="sm" onClick={handlePrint}>
                <Printer size={16} className="mr-2" />
                Print
              </Button>
              <Button variant="primary" size="sm" onClick={handlePrint}>
                <Download size={16} className="mr-2" />
                Download PDF
              </Button>
            </div>

            {/* Printable output */}
            <div className="flex justify-center">
              {config.type === "bingo" && bingoCard ? (
                <BingoCardDisplay card={bingoCard} />
              ) : null}
              {config.type === "wordsearch" && wordSearch ? (
                <WordSearchDisplay wordSearch={wordSearch} />
              ) : null}
            </div>
          </>
        ) : (
          <GeneratorEmpty />
        )}
      </div>
    </div>
  );
}
