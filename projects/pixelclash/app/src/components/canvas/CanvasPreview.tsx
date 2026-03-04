import { useEffect, useRef } from "react";
import { CANVAS_SIZE } from "@/lib/constants";
import type { CanvasGrid } from "@/types/game";

interface CanvasPreviewProps {
  grid?: CanvasGrid;
  artUrl?: string;
  size?: number; // rendered size in px
  className?: string;
  showBorder?: boolean;
  /** Accessible description of the pixel art */
  alt?: string;
}

export function CanvasPreview({ grid, artUrl, size = 128, className = "", showBorder = true, alt = "Pixel art" }: CanvasPreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!grid || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    for (let row = 0; row < CANVAS_SIZE; row++) {
      for (let col = 0; col < CANVAS_SIZE; col++) {
        const color = grid[row]?.[col];
        if (color) {
          ctx.fillStyle = color;
          ctx.fillRect(col, row, 1, 1);
        }
      }
    }
  }, [grid]);

  if (artUrl) {
    return (
      <img
        src={artUrl}
        alt={alt}
        width={size}
        height={size}
        className={`${showBorder ? "border border-dim" : ""} ${className}`}
        style={{ imageRendering: "pixelated" }}
      />
    );
  }

  if (!grid) return null;

  return (
    <canvas
      ref={canvasRef}
      width={CANVAS_SIZE}
      height={CANVAS_SIZE}
      className={`${showBorder ? "border border-dim" : ""} ${className}`}
      style={{ width: size, height: size, imageRendering: "pixelated" }}
      role="img"
      aria-label={alt}
    />
  );
}
