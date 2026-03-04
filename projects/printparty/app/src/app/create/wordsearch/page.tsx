"use client";

import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { RefreshCw, Printer, Settings2, Plus, X, Eye, EyeOff } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { generateWordSearch } from "@/lib/generators/wordsearch";
import { THEME_WORDS } from "@/lib/generators/themes";
import { cn } from "@/lib/utils";
import type { WordSearch, WordSearchCell } from "@/types/generator.types";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type GridSize = 10 | 15 | 20;
type Difficulty = "easy" | "medium" | "hard";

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
// WordSearch grid preview component
// ---------------------------------------------------------------------------

interface WordSearchPreviewProps {
  wordSearch: WordSearch;
  showSolution: boolean;
  themeName: string;
}

function WordSearchPreview({ wordSearch, showSolution, themeName }: WordSearchPreviewProps) {
  const title =
    themeName.charAt(0).toUpperCase() + themeName.slice(1).replace(/-/g, " ") + " Word Search";

  const cols = wordSearch.grid[0]?.length ?? 0;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 w-full">
      {/* Title */}
      <h2 className="font-heading text-2xl text-center text-brand-charcoal mb-5 tracking-tight">
        {title}
      </h2>

      {/* Puzzle grid */}
      <div className="overflow-x-auto mb-6">
        <div
          className="inline-grid gap-0.5 mx-auto"
          style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
        >
          {wordSearch.grid.map((row: WordSearchCell[], rowIndex: number) =>
            row.map((cell: WordSearchCell, colIndex: number) => (
              <div
                key={`${rowIndex},${colIndex}`}
                className={cn(
                  "flex items-center justify-center font-mono text-center select-none transition-colors",
                  cols <= 10 ? "w-8 h-8 text-sm" : cols <= 15 ? "w-7 h-7 text-xs" : "w-6 h-6 text-[10px]",
                  showSolution && cell.isPartOfWord
                    ? "bg-brand-yellow/60 text-brand-charcoal font-bold"
                    : "text-stone-700"
                )}
              >
                {cell.letter}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Word list */}
      <div>
        <h3 className="font-heading text-sm text-brand-charcoal/60 uppercase tracking-widest mb-2">
          Find these words
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1">
          {wordSearch.wordList.map((word: string) => (
            <span
              key={word}
              className="font-sans text-sm text-brand-charcoal py-0.5 border-b border-brand-coral/10"
            >
              {word.toUpperCase()}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Skeleton loader
// ---------------------------------------------------------------------------

function WordSearchSkeleton({ gridSize }: { gridSize: GridSize }) {
  const cells = gridSize * gridSize;
  const cellClass = gridSize <= 10 ? "w-8 h-8" : gridSize <= 15 ? "w-7 h-7" : "w-6 h-6";
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 w-full animate-pulse">
      <div className="h-7 bg-brand-charcoal/10 rounded-lg mb-5 mx-auto w-56" />
      <div
        className="inline-grid gap-0.5 mb-6"
        style={{ gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: cells }).map((_, i) => (
          <div key={i} className={cn("bg-brand-charcoal/10 rounded-sm", cellClass)} />
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main page
// ---------------------------------------------------------------------------

const GRID_OPTIONS: { size: GridSize; label: string }[] = [
  { size: 10, label: "10x10" },
  { size: 15, label: "15x15" },
  { size: 20, label: "20x20" },
];

const DIFFICULTY_OPTIONS: { value: Difficulty; label: string; description: string }[] = [
  { value: "easy", label: "Easy", description: "Words go right & down only" },
  { value: "medium", label: "Medium", description: "Adds diagonal words" },
  { value: "hard", label: "Hard", description: "Words can go in any direction" },
];

export default function WordSearchPage() {
  const searchParams = useSearchParams();

  const [selectedTheme, setSelectedTheme] = useState<string>(
    searchParams.get("theme") ?? "unicorn"
  );
  const [customWords, setCustomWords] = useState<string[]>([]);
  const [wordInput, setWordInput] = useState<string>("");
  const [useThemeWords, setUseThemeWords] = useState<boolean>(true);
  const [gridSize, setGridSize] = useState<GridSize>(15);
  const [difficulty, setDifficulty] = useState<Difficulty>("medium");
  const [currentWordSearch, setCurrentWordSearch] = useState<WordSearch | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [showSolution, setShowSolution] = useState<boolean>(false);

  const themeKeys = Object.keys(THEME_WORDS);

  const handleGenerate = useCallback(async () => {
    setIsGenerating(true);
    setShowSolution(false);
    await new Promise((r) => setTimeout(r, 120));
    try {
      const ws = generateWordSearch({
        theme: selectedTheme,
        gridSize,
        difficulty,
        useThemeWords,
        customWords,
      });
      setCurrentWordSearch(ws);
    } finally {
      setIsGenerating(false);
    }
  }, [selectedTheme, gridSize, difficulty, useThemeWords, customWords]);

  // Generate on mount
  useEffect(() => {
    handleGenerate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Regenerate when key options change
  useEffect(() => {
    handleGenerate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTheme, gridSize, difficulty, useThemeWords]);

  const addWord = () => {
    const trimmed = wordInput.trim().toUpperCase();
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
      {/* Print styles */}
      <style>{`
        @media print {
          body * { visibility: hidden !important; }
          #print-area, #print-area * { visibility: visible !important; }
          #print-area {
            position: fixed !important;
            inset: 0 !important;
            display: flex !important;
            align-items: flex-start !important;
            justify-content: center !important;
            padding: 16px !important;
            background: white !important;
          }
        }
      `}</style>

      <div className="min-h-screen bg-brand-ivory flex flex-col">
        <div className="no-print">
          <Navbar />
        </div>

        <main className="flex-1 flex flex-col lg:flex-row gap-8 max-w-7xl mx-auto w-full px-4 py-8">
          {/* ----------------------------------------------------------------
              LEFT PANEL — Settings
          ---------------------------------------------------------------- */}
          <aside className="no-print w-full lg:w-80 xl:w-96 shrink-0 flex flex-col gap-6">
            {/* Header */}
            <div className="flex items-center gap-2">
              <Settings2 className="w-5 h-5 text-brand-coral" />
              <h1 className="font-heading text-2xl text-brand-charcoal">Word Search Generator</h1>
            </div>

            {/* Theme selection */}
            <section className="bg-white rounded-2xl p-5 shadow-sm border border-brand-coral/10">
              <h2 className="font-heading text-base text-brand-charcoal mb-3">Choose a Theme</h2>
              <div className="flex flex-wrap gap-2 max-h-52 overflow-y-auto pr-1">
                {themeKeys.map((theme) => (
                  <button
                    key={theme}
                    type="button"
                    onClick={() => setSelectedTheme(theme)}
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
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-sage/30 text-brand-charcoal text-xs font-sans"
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
                  No custom words yet. Added words will be placed in the puzzle.
                </p>
              )}
            </section>

            {/* Grid size */}
            <section className="bg-white rounded-2xl p-5 shadow-sm border border-brand-coral/10">
              <h2 className="font-heading text-base text-brand-charcoal mb-3">Grid Size</h2>
              <div className="grid grid-cols-3 gap-2">
                {GRID_OPTIONS.map(({ size, label }) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setGridSize(size)}
                    className={cn(
                      "py-2 rounded-lg border text-sm font-sans font-medium transition-all duration-150",
                      gridSize === size
                        ? "bg-brand-coral border-brand-coral text-white"
                        : "bg-brand-ivory border-brand-coral/20 text-brand-charcoal hover:border-brand-coral"
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </section>

            {/* Difficulty */}
            <section className="bg-white rounded-2xl p-5 shadow-sm border border-brand-coral/10">
              <h2 className="font-heading text-base text-brand-charcoal mb-3">Difficulty</h2>
              <div className="flex flex-col gap-2">
                {DIFFICULTY_OPTIONS.map(({ value, label, description }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setDifficulty(value)}
                    className={cn(
                      "flex items-start gap-3 p-3 rounded-xl border text-left transition-all duration-150",
                      difficulty === value
                        ? "bg-brand-coral/10 border-brand-coral"
                        : "bg-brand-ivory border-brand-coral/20 hover:border-brand-coral/50"
                    )}
                  >
                    <div
                      className={cn(
                        "mt-0.5 w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center transition-colors",
                        difficulty === value
                          ? "border-brand-coral bg-brand-coral"
                          : "border-brand-charcoal/30"
                      )}
                    >
                      {difficulty === value && (
                        <div className="w-1.5 h-1.5 rounded-full bg-white" />
                      )}
                    </div>
                    <div>
                      <p className="font-sans text-sm font-medium text-brand-charcoal">{label}</p>
                      <p className="font-sans text-xs text-brand-charcoal/50">{description}</p>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* Use theme words toggle */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-brand-coral/10">
              <Toggle
                checked={useThemeWords}
                onChange={setUseThemeWords}
                label="Use theme words"
              />
            </div>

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
              {isGenerating ? "Generating..." : "Generate Puzzle"}
            </Button>
          </aside>

          {/* ----------------------------------------------------------------
              RIGHT PANEL — Preview
          ---------------------------------------------------------------- */}
          <section className="flex-1 flex flex-col items-center gap-5">
            {/* Action buttons */}
            <div className="no-print flex items-center gap-3 w-full">
              <Button
                variant="outline"
                onClick={() => window.print()}
                className="flex items-center gap-2"
              >
                <Printer className="w-4 h-4" />
                Print
              </Button>

              <Button
                variant="outline"
                onClick={() => setShowSolution((s) => !s)}
                disabled={!currentWordSearch}
                className="flex items-center gap-2"
              >
                {showSolution ? (
                  <>
                    <EyeOff className="w-4 h-4" />
                    Hide Solution
                  </>
                ) : (
                  <>
                    <Eye className="w-4 h-4" />
                    Show Solution
                  </>
                )}
              </Button>

              <Button
                variant="outline"
                disabled
                className="flex items-center gap-2 opacity-50 cursor-not-allowed"
              >
                Coming Soon
              </Button>
            </div>

            {/* Puzzle preview */}
            <div id="print-area" className="w-full">
              <AnimatePresence mode="wait">
                {isGenerating || !currentWordSearch ? (
                  <motion.div
                    key="skeleton"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <WordSearchSkeleton gridSize={gridSize} />
                  </motion.div>
                ) : (
                  <motion.div
                    key={`${selectedTheme}-${gridSize}-${difficulty}`}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.22 }}
                  >
                    <WordSearchPreview
                      wordSearch={currentWordSearch}
                      showSolution={showSolution}
                      themeName={selectedTheme}
                    />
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
