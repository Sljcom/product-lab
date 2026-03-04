import { CANVAS_SIZE } from "./constants";
import type { CanvasGrid } from "@/types/game";

export function createEmptyGrid(): CanvasGrid {
  return Array.from({ length: CANVAS_SIZE }, () =>
    Array.from({ length: CANVAS_SIZE }, () => "")
  );
}

export function gridToCanvas(
  grid: CanvasGrid,
  cellSize: number
): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = CANVAS_SIZE * cellSize;
  canvas.height = CANVAS_SIZE * cellSize;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let row = 0; row < CANVAS_SIZE; row++) {
    for (let col = 0; col < CANVAS_SIZE; col++) {
      const color = grid[row]?.[col];
      if (color) {
        ctx.fillStyle = color;
        ctx.fillRect(col * cellSize, row * cellSize, cellSize, cellSize);
      }
    }
  }

  return canvas;
}

export function exportGridToPNG(grid: CanvasGrid, scale = 8): string {
  const canvas = gridToCanvas(grid, scale);
  return canvas.toDataURL("image/png");
}

export function gridToCoords(
  x: number,
  y: number,
  cellSize: number
): { col: number; row: number } {
  return {
    col: Math.floor(x / cellSize),
    row: Math.floor(y / cellSize),
  };
}

export function cloneGrid(grid: CanvasGrid): CanvasGrid {
  return grid.map((row) => [...row]);
}

// Flood fill algorithm
export function floodFill(
  grid: CanvasGrid,
  row: number,
  col: number,
  fillColor: string
): CanvasGrid {
  const target = grid[row]?.[col] ?? "";
  if (target === fillColor) return grid;

  const newGrid = cloneGrid(grid);
  const stack: Array<{ r: number; c: number }> = [{ r: row, c: col }];

  while (stack.length > 0) {
    const cell = stack.pop();
    if (!cell) continue;
    const { r, c } = cell;

    if (r < 0 || r >= CANVAS_SIZE || c < 0 || c >= CANVAS_SIZE) continue;
    if (newGrid[r]?.[c] !== target) continue;

    if (newGrid[r]) {
      newGrid[r][c] = fillColor;
    }

    stack.push({ r: r - 1, c }, { r: r + 1, c }, { r, c: c - 1 }, { r, c: c + 1 });
  }

  return newGrid;
}
