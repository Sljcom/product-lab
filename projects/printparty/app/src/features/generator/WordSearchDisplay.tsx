"use client";

import { clsx } from "clsx";
import { WordSearch } from "@/types/generator.types";

interface WordSearchDisplayProps {
  wordSearch: WordSearch;
  isPrint?: boolean;
}

export function WordSearchDisplay({ wordSearch, isPrint = false }: WordSearchDisplayProps) {
  const cellFontSize = wordSearch.gridSize === 20 ? "text-[9px]" : wordSearch.gridSize === 15 ? "text-[10px]" : "text-xs";

  return (
    <div className={clsx("w-full max-w-2xl mx-auto", isPrint && "print:max-w-full")}>
      {/* Header */}
      <div className="bg-brand-sage rounded-t-2xl px-4 py-3 text-center">
        <h2 className="font-heading font-bold text-white text-xl">
          {wordSearch.title}
        </h2>
        <p className="text-white/80 text-xs font-sans mt-0.5 font-medium capitalize">
          {wordSearch.difficulty} difficulty · Find {wordSearch.wordList.length} words
        </p>
      </div>

      {/* Grid */}
      <div
        className="bg-stone-50 border-x-2 border-b-2 border-stone-200 p-3 overflow-x-auto"
      >
        <div
          className="grid gap-0 mx-auto"
          style={{
            gridTemplateColumns: `repeat(${wordSearch.gridSize}, 1fr)`,
            maxWidth: wordSearch.gridSize === 20 ? "100%" : `${wordSearch.gridSize * 24}px`,
          }}
        >
          {wordSearch.grid.map((row, rowIdx) =>
            row.map((cell, colIdx) => (
              <div
                key={`${rowIdx}-${colIdx}`}
                className={clsx(
                  "aspect-square flex items-center justify-center",
                  cellFontSize,
                  "font-mono font-semibold uppercase leading-none",
                  cell.isPartOfWord
                    ? "text-brand-coral"
                    : "text-stone-600"
                )}
              >
                {cell.letter}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Word list */}
      <div className="border-x-2 border-b-2 border-stone-200 rounded-b-2xl bg-white px-4 py-3">
        <p className="text-xs font-semibold text-stone-500 font-sans uppercase tracking-wide mb-2">
          Find these words:
        </p>
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {wordSearch.wordList.map((word) => (
            <span key={word} className="text-xs font-mono text-brand-charcoal uppercase tracking-wide">
              {word}
            </span>
          ))}
        </div>
      </div>

      {/* Watermark */}
      <p className="text-center text-xs text-stone-300 font-sans mt-2">
        printparty.app
      </p>
    </div>
  );
}
