import { CANVAS_SIZE, DEFAULT_PALETTE } from "./constants";
import { createEmptyGrid } from "./canvas-utils";
import type { CanvasGrid } from "@/types/game";

// Simple AI opponent that creates rough pixel art from templates
// At MVP quality — sufficient to fill a match when no human opponent is available

type ArtTemplate = (grid: CanvasGrid, palette: readonly string[]) => CanvasGrid;

function drawCircle(
  grid: CanvasGrid,
  cx: number,
  cy: number,
  r: number,
  color: string
): CanvasGrid {
  const result = grid.map((row) => [...row]);
  for (let row = 0; row < CANVAS_SIZE; row++) {
    for (let col = 0; col < CANVAS_SIZE; col++) {
      const dx = col - cx;
      const dy = row - cy;
      if (dx * dx + dy * dy <= r * r) {
        const rowArr = result[row];
        if (rowArr) rowArr[col] = color;
      }
    }
  }
  return result;
}

function drawRect(
  grid: CanvasGrid,
  r1: number,
  c1: number,
  r2: number,
  c2: number,
  color: string
): CanvasGrid {
  const result = grid.map((row) => [...row]);
  for (let row = r1; row <= r2; row++) {
    for (let col = c1; col <= c2; col++) {
      const rowArr = result[row];
      if (rowArr) rowArr[col] = color;
    }
  }
  return result;
}

// Template: simple sun
const sunTemplate: ArtTemplate = (grid, palette) => {
  let g = drawRect(grid, 0, 0, 15, 15, palette[11] ?? "#0066FF"); // sky background first
  g = drawCircle(g, 8, 5, 4, palette[7] ?? "#FFD700"); // sun on top
  return g;
};

// Template: simple tree
const treeTemplate: ArtTemplate = (grid, palette) => {
  let g = drawRect(grid, 10, 7, 15, 8, palette[15] ?? "#8B4513"); // trunk
  g = drawCircle(g, 8, 8, 5, palette[9] ?? "#00CC00"); // canopy
  return g;
};

// Template: simple house
const houseTemplate: ArtTemplate = (grid, palette) => {
  let g = drawRect(grid, 8, 3, 14, 13, palette[2] ?? "#AAAAAA"); // walls
  g = drawRect(g, 6, 2, 8, 14, palette[5] ?? "#FF0000"); // roof
  g = drawRect(g, 10, 6, 14, 10, palette[15] ?? "#8B4513"); // door
  return g;
};

// Template: scatter pixels (abstract)
const abstractTemplate: ArtTemplate = (grid, palette) => {
  const result = grid.map((row) => [...row]);
  const colors = [palette[5], palette[11], palette[13], palette[7], palette[9]].filter(Boolean) as string[];
  for (let i = 0; i < 40; i++) {
    const r = Math.floor(Math.random() * CANVAS_SIZE);
    const c = Math.floor(Math.random() * CANVAS_SIZE);
    const color = colors[Math.floor(Math.random() * colors.length)] ?? "#FF0000";
    const rowArr = result[r];
    if (rowArr) rowArr[c] = color;
  }
  return result;
};

const TEMPLATES: Record<string, ArtTemplate> = {
  sun: sunTemplate,
  sunset: sunTemplate,
  tree: treeTemplate,
  nature: treeTemplate,
  house: houseTemplate,
  castle: houseTemplate,
  cat: abstractTemplate,
  dog: abstractTemplate,
  default: abstractTemplate,
};

export function generateAIArt(promptText: string): CanvasGrid {
  const key = promptText.toLowerCase();
  const template = TEMPLATES[key] ?? TEMPLATES["default"] ?? abstractTemplate;
  const emptyGrid = createEmptyGrid();
  return template(emptyGrid, DEFAULT_PALETTE);
}

// Simulate AI drawing progressively (returns intermediate states)
export function generateAIArtFrames(
  promptText: string,
  frames: number
): CanvasGrid[] {
  const finalGrid = generateAIArt(promptText);
  const result: CanvasGrid[] = [createEmptyGrid()];

  // Collect all non-empty pixels
  const pixels: Array<{ r: number; c: number; color: string }> = [];
  for (let r = 0; r < CANVAS_SIZE; r++) {
    for (let c = 0; c < CANVAS_SIZE; c++) {
      const color = finalGrid[r]?.[c];
      if (color) pixels.push({ r, c, color });
    }
  }

  // Distribute pixels across frames
  const pixelsPerFrame = Math.ceil(pixels.length / frames);
  let current = createEmptyGrid();
  let pixelIdx = 0;

  for (let f = 0; f < frames; f++) {
    current = current.map((row) => [...row]);
    const end = Math.min(pixelIdx + pixelsPerFrame, pixels.length);
    for (let i = pixelIdx; i < end; i++) {
      const p = pixels[i];
      if (p) {
        const rowArr = current[p.r];
        if (rowArr) rowArr[p.c] = p.color;
      }
    }
    pixelIdx = end;
    result.push(current);
  }

  return result;
}
