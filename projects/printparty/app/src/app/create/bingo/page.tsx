"use client";

import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { RefreshCw, Printer, Settings2, Plus, X, Grid3x3 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { generateBingoCard } from "@/lib/generators/bingo";
import { THEME_WORDS } from "@/lib/generators/themes";
import { cn } from "@/lib/utils";
import type { BingoCard } from "@/types/generator.types";

// ---------------------------------------------------------------------------
// Inline BingoCardPreview component
// ---------------------------------------------------------------------------

interface BingoCardPreviewProps {
  card: BingoCard;
  gridSize: 4 | 5;
  themeName: string;
}

function BingoCardPreview({ card, gridSize, themeName }: BingoCardPreviewProps) {
  const title = themeName.charAt(0).toUpperCase() + themeName.slice(1).replace(/-/g, " ") + " Bingo";

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-lg mx-auto">
      {/* Card title */}
      <h2 className="font-heading text-3xl text-center text-brand-charcoal mb-5 tracking-tight">
        {title}
      </h2>

      {/* BINGO header row (only for 5x5) */}
      {gridSize === 5 && (
        <div className="grid grid-cols-5 gap-1 mb-1">
          {["B", "I", "N", "G", "O"].map((letter) => (
            <div
              key={letter}
              className="flex items-center justify-center h-10 bg-brand-coral rounded-lg font-heading text-white text-lg font-bold"
            >
              {letter}
            </div>
          ))}
        </div>
      )}

      {/* Grid cells */}
      <div
        className={cn(
          "grid gap-1",
          gridSize === 5 ? "grid-cols-5" : "grid-cols-4"
        )}
      >
        {card.grid.flat().map((cell, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.15, delay: index * 0.012 }}
            className={cn(
              "flex items-center justify-center text-center rounded-lg border-2 transition-colors duration-150 cursor-default select-none",
              gridSize === 5 ? "h-16 text-xs" : "h-20 text-sm",
              cell.isFreeSpace
                ? "bg-brand-coral border-brand-coral text-white font-bold font-heading text-base"
                : "bg-brand-ivory border-brand-coral/20 text-brand-charcoal hover:bg-brand-peach/40 font-sans"
            )}
          >
            <span className="px-1 leading-tight">{cell.word}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Toggle component
// ---------------------------------------------------------------------------

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
}

function Toggle({ checked, onChange, label }: ToggleProps) {
  return (
    <label className="flex items-center gap-3 cursor-pointer select-none group">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative inline-flex h-6 w-11 shrink-0 rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-brand-coral focus:ring-offset-2",
          checked ? "bg-brand-coral" : "bg-brand-charcoal/20"
        )}
      >
        <span
          className={cn(
            "pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-200",
            checked ? "translate-x-5" : "translate-x-0"
          )}
        />
      </button>
      <span className="font-sans text-sm text-brand-charcoal group-hover:text-brand-coral transition-colors">
        {label}
      </span>
    </label>
  );
}

// ---------------------------------------------------------------------------
// Main page
// ---------------------------------------------------------------------------

export default function BingoPage() {
  const searchParams = useSearchParams();

  const [selectedTheme, setSelectedTheme] = useState<string>(
    searchParams.get("theme") ?? "unicorn"
  );
  const [customWords, setCustomWords] = useState<string[]>([]);
  const [wordInput, setWordInput] = useState<string>("");
  const [useThemeWords, setUseThemeWords] = useState<boolean>(true);
  const [gridSize, setGridSize] = useState<4 | 5>(5);
  const [freeSpace, setFreeSpace] = useState<boolean>(true);
  const [currentCard, setCurrentCard] = useState<BingoCard | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  const themeKeys = Object.keys(THEME_WORDS);

  const handleGenerate = useCallback(async () => {
    setIsGenerating(true);
    // Small delay so the animation feels intentional
    await new Promise((r) => setTimeout(r, 120));
    try {
      const card = generateBingoCard({
        theme: selectedTheme,
        gridSize,
        freeSpace,
        useThemeWords,
        customWords,
      });
      setCurrentCard(card);
    } finally {
      setIsGenerating(false);
    }
  }, [selectedTheme, gridSize, freeSpace, useThemeWords, customWords]);

  // Generate on mount
  useEffect(() => {
    handleGenerate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleThemeSelect = (theme: string) => {
    setSelectedTheme(theme);
  };

  // Regenerate when theme or core options change (not on every keystroke)
  useEffect(() => {
    handleGenerate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTheme, gridSize, freeSpace, useThemeWords]);

  const addWord = () => {
    const trimmed = wordInput.trim();
    if (trimmed && !customWords.includes(trimmed)) {
      setCustomWords((prev) => [...prev, trimmed]);
    }
    setWordInput("");
  };

  const removeWord = (word: string) => {
    setCustomWords((prev) => prev.filter((w) => w !== word));
  };

  const handleWordKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addWord();
    }
  };

  return (
    <>
      {/* Global print styles */}
      <style>{`
        @media print {
          body * { visibility: hidden !important; }
          #print-area, #print-area * { visibility: visible !important; }
          #print-area {
            position: fixed !important;
            inset: 0 !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            padding: 24px !important;
            background: white !important;
          }
        }
      `}</style>

      <div className="min-h-screen bg-brand-ivory flex flex-col">
        <div className="no-print">
          <Navbar />
        </div>

        <main className="flex-1 flex flex-col lg:flex-row gap-0 max-w-7xl mx-auto w-full px-4 py-8 gap-8">
          {/* ----------------------------------------------------------------
              LEFT PANEL — Settings
          ---------------------------------------------------------------- */}
          <aside className="no-print w-full lg:w-80 xl:w-96 shrink-0 flex flex-col gap-6">
            {/* Header */}
            <div className="flex items-center gap-2">
              <Settings2 className="w-5 h-5 text-brand-coral" />
              <h1 className="font-heading text-2xl text-brand-charcoal">Bingo Card Generator</h1>
            </div>

            {/* Theme selection */}
            <section className="bg-white rounded-2xl p-5 shadow-sm border border-brand-coral/10">
              <h2 className="font-heading text-base text-brand-charcoal mb-3">Choose a Theme</h2>
              <div className="flex flex-wrap gap-2 max-h-52 overflow-y-auto pr-1">
                {themeKeys.map((theme) => (
                  <button
                    key={theme}
                    type="button"
                    onClick={() => handleThemeSelect(theme)}
                    className={cn(
                      "px-3 py-1.5 rounded-full text-xs font-sans font-medium border transition-all duration-150",
                      selectedTheme === theme
                        ? "bg-brand-coral border-brand-coral text-white shadow-sm"
                        : "bg-brand-ivory border-brand-coral/20 text-brand-charcoal hover:border-brand-coral hover:text-brand-coral"
                    )}
                  >
                    {theme.charAt(0).toUpperCase() + theme.slice(1).replace(/-/g, " ")}
                  </button>
                ))}
              </div>
            </section>

            {/* Custom words */}
            <section className="bg-white rounded-2xl p-5 shadow-sm border border-brand-coral/10">
              <h2 className="font-heading text-base text-brand-charcoal mb-3">Custom Words</h2>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={wordInput}
                  onChange={(e) => setWordInput(e.target.value)}
                  onKeyDown={handleWordKeyDown}
                  placeholder="Type a word and press Enter"
                  className="flex-1 rounded-lg border border-brand-coral/20 bg-brand-ivory px-3 py-2 text-sm font-sans text-brand-charcoal placeholder:text-brand-charcoal/40 focus:outline-none focus:ring-2 focus:ring-brand-coral/40"
                />
                <button
                  type="button"
                  onClick={addWord}
                  disabled={!wordInput.trim()}
                  className="flex items-center justify-center w-9 h-9 rounded-lg bg-brand-coral text-white hover:bg-brand-coral-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
                  aria-label="Add word"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {customWords.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  <AnimatePresence>
                    {customWords.map((word) => (
                      <motion.span
                        key={word}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-pink/30 text-brand-charcoal text-xs font-sans"
                      >
                        {word}
                        <button
                          type="button"
                          onClick={() => removeWord(word)}
                          aria-label={`Remove ${word}`}
                          className="ml-0.5 hover:text-brand-coral transition-colors"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </motion.span>
                    ))}
                  </AnimatePresence>
                </div>
              ) : (
                <p className="text-xs text-brand-charcoal/40 font-sans">
                  No custom words yet. Added words are mixed into the card.
                </p>
              )}
            </section>

            {/* Options */}
            <section className="bg-white rounded-2xl p-5 shadow-sm border border-brand-coral/10 flex flex-col gap-4">
              <h2 className="font-heading text-base text-brand-charcoal">Options</h2>

              <Toggle
                checked={useThemeWords}
                onChange={setUseThemeWords}
                label="Use theme words"
              />

              <Toggle
                checked={freeSpace}
                onChange={setFreeSpace}
                label="Free space in center"
              />

              {/* Grid size */}
              <div>
                <p className="text-sm font-sans text-brand-charcoal/70 mb-2">Grid size</p>
                <div className="flex gap-2">
                  {([4, 5] as const).map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setGridSize(size)}
                      className={cn(
                        "flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg border text-sm font-sans font-medium transition-all duration-150",
                        gridSize === size
                          ? "bg-brand-coral border-brand-coral text-white"
                          : "bg-brand-ivory border-brand-coral/20 text-brand-charcoal hover:border-brand-coral"
                      )}
                    >
                      <Grid3x3 className="w-3.5 h-3.5" />
                      {size}x{size}
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Generate button */}
            <Button
              onClick={handleGenerate}
              disabled={isGenerating}
              size="lg"
              className="w-full"
            >
              <RefreshCw
                className={cn("w-4 h-4 mr-2", isGenerating && "animate-spin")}
              />
              {isGenerating ? "Generating..." : "Generate New Card"}
            </Button>
          </aside>

          {/* ----------------------------------------------------------------
              RIGHT PANEL — Preview
          ---------------------------------------------------------------- */}
          <section className="flex-1 flex flex-col items-center gap-5">
            {/* Action buttons */}
            <div className="no-print flex items-center gap-3 w-full max-w-lg">
              <Button
                variant="outline"
                onClick={() => window.print()}
                className="flex items-center gap-2"
              >
                <Printer className="w-4 h-4" />
                Print
              </Button>
              <Button variant="outline" disabled className="flex items-center gap-2 opacity-50 cursor-not-allowed">
                Coming Soon
              </Button>
            </div>

            {/* Card preview */}
            <div id="print-area" className="w-full flex justify-center">
              <AnimatePresence mode="wait">
                {currentCard ? (
                  <motion.div
                    key={currentCard.id ?? selectedTheme + gridSize}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.2 }}
                    className="w-full max-w-lg"
                  >
                    <BingoCardPreview
                      card={currentCard}
                      gridSize={gridSize}
                      themeName={selectedTheme}
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="skeleton"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-6 animate-pulse"
                  >
                    <div className="h-8 bg-brand-charcoal/10 rounded-lg mb-5 mx-auto w-48" />
                    <div className="grid grid-cols-5 gap-1">
                      {Array.from({ length: 25 }).map((_, i) => (
                        <div
                          key={i}
                          className="h-16 bg-brand-charcoal/10 rounded-lg"
                        />
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </section>
        </main>

        <div className="no-print">
          <Footer />
        </div>
      </div>
    </>
  );
}
