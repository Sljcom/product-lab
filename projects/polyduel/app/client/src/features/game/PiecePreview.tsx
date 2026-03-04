import { useRef, useEffect } from "react";
import { renderPiecePreview } from "./renderer";

interface PiecePreviewProps {
  pieceId: string;
  size?: number;
}

export function PiecePreview({ pieceId, size = 16 }: PiecePreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    renderPiecePreview(ctx, pieceId, size);
  }, [pieceId, size]);

  // Max dimensions for any piece (I-piece is 4 wide)
  const maxCells = 4;
  const gap = 1;
  const dimension = maxCells * (size + gap) + gap;

  return (
    <canvas
      ref={canvasRef}
      width={dimension}
      height={dimension}
      className="mx-auto"
    />
  );
}
