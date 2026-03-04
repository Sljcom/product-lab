import { useRef, useEffect, useCallback } from "react";
import { CANVAS_SIZE, CELL_SIZE } from "@/lib/constants";
import type { CanvasGrid } from "@/types/game";
import type { DrawingTool } from "@/types/game";

const GRID_COLOR = "rgba(255,255,255,0.06)";
const CANVAS_PX = CANVAS_SIZE * CELL_SIZE;

interface PixelCanvasProps {
  grid: CanvasGrid;
  currentTool: DrawingTool;
  currentColor: string;
  showGrid: boolean;
  onPixelClick: (row: number, col: number) => void;
  onColorPick?: (row: number, col: number) => void;
  readOnly?: boolean;
  className?: string;
}

export function PixelCanvas({
  grid, currentTool, currentColor: _currentColor, showGrid,
  onPixelClick, onColorPick, readOnly = false, className = "",
}: PixelCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawing = useRef(false);
  const lastCell = useRef<{ row: number; col: number } | null>(null);

  // Render the grid
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, CANVAS_PX, CANVAS_PX);

    // Draw pixels
    for (let row = 0; row < CANVAS_SIZE; row++) {
      for (let col = 0; col < CANVAS_SIZE; col++) {
        const color = grid[row]?.[col];
        if (color) {
          ctx.fillStyle = color;
          ctx.fillRect(col * CELL_SIZE, row * CELL_SIZE, CELL_SIZE, CELL_SIZE);
        } else {
          ctx.fillStyle = "#16161F";
          ctx.fillRect(col * CELL_SIZE, row * CELL_SIZE, CELL_SIZE, CELL_SIZE);
        }
      }
    }

    // Draw grid lines
    if (showGrid) {
      ctx.strokeStyle = GRID_COLOR;
      ctx.lineWidth = 0.5;
      for (let i = 0; i <= CANVAS_SIZE; i++) {
        ctx.beginPath();
        ctx.moveTo(i * CELL_SIZE, 0);
        ctx.lineTo(i * CELL_SIZE, CANVAS_PX);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i * CELL_SIZE);
        ctx.lineTo(CANVAS_PX, i * CELL_SIZE);
        ctx.stroke();
      }
    }
  }, [grid, showGrid]);

  const getCellFromEvent = useCallback((e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const scaleX = CANVAS_PX / rect.width;
    const scaleY = CANVAS_PX / rect.height;
    let clientX: number, clientY: number;
    if ("touches" in e) {
      const touch = e.touches[0];
      if (!touch) return null;
      clientX = touch.clientX;
      clientY = touch.clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }
    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;
    const col = Math.floor(x / CELL_SIZE);
    const row = Math.floor(y / CELL_SIZE);
    if (row < 0 || row >= CANVAS_SIZE || col < 0 || col >= CANVAS_SIZE) return null;
    return { row, col };
  }, []);

  const handleCellAction = useCallback((row: number, col: number) => {
    if (readOnly) return;
    if (currentTool === "eyedropper") {
      onColorPick?.(row, col);
    } else {
      onPixelClick(row, col);
    }
  }, [currentTool, onColorPick, onPixelClick, readOnly]);

  const handleMouseDown = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    if (readOnly) return;
    isDrawing.current = true;
    const cell = getCellFromEvent(e);
    if (cell) {
      lastCell.current = cell;
      handleCellAction(cell.row, cell.col);
    }
  }, [getCellFromEvent, handleCellAction, readOnly]);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing.current || readOnly || currentTool === "fill" || currentTool === "eyedropper") return;
    const cell = getCellFromEvent(e);
    if (cell && (lastCell.current?.row !== cell.row || lastCell.current?.col !== cell.col)) {
      lastCell.current = cell;
      handleCellAction(cell.row, cell.col);
    }
  }, [currentTool, getCellFromEvent, handleCellAction, readOnly]);

  const handleMouseUp = useCallback(() => {
    isDrawing.current = false;
    lastCell.current = null;
  }, []);

  const handleTouchStart = useCallback((e: React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    if (readOnly) return;
    isDrawing.current = true;
    const cell = getCellFromEvent(e);
    if (cell) {
      lastCell.current = cell;
      handleCellAction(cell.row, cell.col);
    }
  }, [getCellFromEvent, handleCellAction, readOnly]);

  const handleTouchMove = useCallback((e: React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    if (!isDrawing.current || readOnly || currentTool === "fill" || currentTool === "eyedropper") return;
    const cell = getCellFromEvent(e);
    if (cell && (lastCell.current?.row !== cell.row || lastCell.current?.col !== cell.col)) {
      lastCell.current = cell;
      handleCellAction(cell.row, cell.col);
    }
  }, [currentTool, getCellFromEvent, handleCellAction, readOnly]);

  const cursorStyle = readOnly ? "default" : {
    pencil: "crosshair",
    eraser: "cell",
    fill: "copy",
    eyedropper: "zoom-in",
  }[currentTool] ?? "crosshair";

  return (
    <canvas
      ref={canvasRef}
      width={CANVAS_PX}
      height={CANVAS_PX}
      className={`pixel-canvas border border-dim rounded-none ${className}`}
      style={{ cursor: cursorStyle, touchAction: "none", width: "100%", maxWidth: `${CANVAS_PX}px`, aspectRatio: "1 / 1" }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleMouseUp}
      role="img"
      aria-label="Pixel art canvas editor"
    />
  );
}
