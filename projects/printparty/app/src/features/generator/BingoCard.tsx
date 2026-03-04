"use client";

import { clsx } from "clsx";
import { BingoCard as BingoCardType } from "@/types/generator.types";

interface BingoCardProps {
  card: BingoCardType;
  isPrint?: boolean;
}

export function BingoCardDisplay({ card, isPrint = false }: BingoCardProps) {
  const cellSize = card.gridSize === 5 ? "aspect-square" : "aspect-square";

  return (
    <div
      className={clsx(
        "w-full max-w-md mx-auto select-none",
        isPrint && "print:max-w-full"
      )}
    >
      {/* Header */}
      <div className="bg-brand-coral rounded-t-2xl px-4 py-3 text-center">
        <h2 className="font-heading font-bold text-white text-2xl tracking-widest uppercase">
          {card.gridSize === 5 ? "B I N G O" : "B I N G O"}
        </h2>
        <p className="text-white/80 text-xs font-sans mt-0.5 font-medium tracking-wide uppercase">
          {card.theme} Theme
        </p>
      </div>

      {/* Grid */}
      <div
        className={clsx(
          "grid gap-0.5 bg-brand-coral/20 border-x-2 border-b-2 border-brand-coral/20 rounded-b-2xl overflow-hidden p-0.5"
        )}
        style={{
          gridTemplateColumns: `repeat(${card.gridSize}, 1fr)`,
        }}
      >
        {card.grid.map((row) =>
          row.map((cell) => (
            <div
              key={`${cell.row}-${cell.col}`}
              className={clsx(
                cellSize,
                "flex items-center justify-center p-1 text-center",
                "font-sans text-xs font-semibold leading-tight",
                cell.isFreeSpace
                  ? "bg-brand-peach text-brand-coral font-bold"
                  : "bg-white text-brand-charcoal hover:bg-brand-ivory transition-colors"
              )}
            >
              {cell.isFreeSpace ? (
                <span className="text-brand-coral font-heading font-bold text-sm">FREE</span>
              ) : (
                <span className="line-clamp-2 font-mono text-[10px] uppercase tracking-tight">
                  {cell.word}
                </span>
              )}
            </div>
          ))
        )}
      </div>

      {/* Watermark */}
      <p className="text-center text-xs text-stone-300 font-sans mt-2">
        printparty.app
      </p>
    </div>
  );
}
