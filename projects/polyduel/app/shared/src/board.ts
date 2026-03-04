import type { ActivePiece, BoardState, Cell, Grid } from "./types.js";
import { BOARD_BUFFER_ROWS, BOARD_COLS, BOARD_ROWS } from "./constants.js";
import { getPieceShape, getPieceDefinition } from "./pieces.js";

// ---- Board Creation ----

export function createEmptyCell(): Cell {
  return { state: "empty", color: -1 };
}

export function createEmptyGrid(): Grid {
  const totalRows = BOARD_ROWS + BOARD_BUFFER_ROWS;
  const grid: Grid = [];
  for (let r = 0; r < totalRows; r++) {
    const row: Cell[] = [];
    for (let c = 0; c < BOARD_COLS; c++) {
      row.push(createEmptyCell());
    }
    grid.push(row);
  }
  return grid;
}

export function createInitialBoard(): BoardState {
  return {
    grid: createEmptyGrid(),
    score: 0,
    combo: 0,
    linesCleared: 0,
    level: 1,
    garbagePending: 0,
  };
}

// ---- Collision Detection ----

export function canPlacePiece(grid: Grid, piece: ActivePiece): boolean {
  const shape = getPieceShape(piece.definitionId, piece.rotation);
  for (let r = 0; r < shape.length; r++) {
    for (let c = 0; c < (shape[r]?.length ?? 0); c++) {
      if (!shape[r]?.[c]) continue;
      const boardRow = piece.y + r;
      const boardCol = piece.x + c;
      // Out of bounds
      if (boardCol < 0 || boardCol >= BOARD_COLS) return false;
      if (boardRow < 0 || boardRow >= BOARD_ROWS + BOARD_BUFFER_ROWS) return false;
      // Collision with existing cell
      const cell = grid[boardRow]?.[boardCol];
      if (cell && cell.state !== "empty") return false;
    }
  }
  return true;
}

// ---- Piece Movement ----

export function movePiece(
  grid: Grid,
  piece: ActivePiece,
  dx: number,
  dy: number
): ActivePiece | null {
  const moved: ActivePiece = { ...piece, x: piece.x + dx, y: piece.y + dy };
  return canPlacePiece(grid, moved) ? moved : null;
}

export function rotatePiece(
  grid: Grid,
  piece: ActivePiece,
  direction: "cw" | "ccw"
): ActivePiece | null {
  const delta = direction === "cw" ? 1 : -1;
  const newRotation = ((piece.rotation + delta) % 4 + 4) % 4;
  const rotated: ActivePiece = { ...piece, rotation: newRotation };

  // Try basic rotation
  if (canPlacePiece(grid, rotated)) return rotated;

  // Wall kick offsets (SRS-like): try offsets to see if the rotation works
  const kicks = [
    { dx: -1, dy: 0 },
    { dx: 1, dy: 0 },
    { dx: 0, dy: -1 },
    { dx: -1, dy: -1 },
    { dx: 1, dy: -1 },
    { dx: -2, dy: 0 },
    { dx: 2, dy: 0 },
  ];

  for (const kick of kicks) {
    const kicked: ActivePiece = {
      ...rotated,
      x: rotated.x + kick.dx,
      y: rotated.y + kick.dy,
    };
    if (canPlacePiece(grid, kicked)) return kicked;
  }

  return null; // rotation impossible
}

// ---- Hard Drop ----

export function getDropPosition(grid: Grid, piece: ActivePiece): ActivePiece {
  let current = piece;
  while (true) {
    const next = movePiece(grid, current, 0, 1);
    if (!next) return current;
    current = next;
  }
}

// ---- Lock Piece ----

export function lockPiece(grid: Grid, piece: ActivePiece): Grid {
  const shape = getPieceShape(piece.definitionId, piece.rotation);
  const def = getPieceDefinition(piece.definitionId);
  const newGrid = grid.map((row) => row.map((cell) => ({ ...cell })));

  for (let r = 0; r < shape.length; r++) {
    for (let c = 0; c < (shape[r]?.length ?? 0); c++) {
      if (!shape[r]?.[c]) continue;
      const boardRow = piece.y + r;
      const boardCol = piece.x + c;
      const cell = newGrid[boardRow]?.[boardCol];
      if (cell) {
        cell.state = "filled";
        cell.color = def.color;
      }
    }
  }

  return newGrid;
}

// ---- Line Clearing ----

export function findFullLines(grid: Grid): number[] {
  const fullLines: number[] = [];
  for (let r = 0; r < grid.length; r++) {
    const row = grid[r];
    if (!row) continue;
    const isFull = row.every((cell) => cell.state === "filled" || cell.state === "garbage");
    if (isFull) {
      fullLines.push(r);
    }
  }
  return fullLines;
}

export function clearLines(grid: Grid, lines: number[]): Grid {
  if (lines.length === 0) return grid;

  const lineSet = new Set(lines);
  // Remove cleared lines and add empty rows at the top
  const remaining = grid.filter((_, i) => !lineSet.has(i));
  const emptyRows: Cell[][] = [];
  for (let i = 0; i < lines.length; i++) {
    const row: Cell[] = [];
    for (let c = 0; c < BOARD_COLS; c++) {
      row.push(createEmptyCell());
    }
    emptyRows.push(row);
  }
  return [...emptyRows, ...remaining];
}

// ---- Garbage ----

export function addGarbageLines(grid: Grid, count: number, gapColumn: number): Grid {
  if (count <= 0) return grid;

  // Remove top rows to make room for garbage at bottom
  const newGrid = grid.slice(count);

  for (let i = 0; i < count; i++) {
    const garbageRow: Cell[] = [];
    for (let c = 0; c < BOARD_COLS; c++) {
      if (c === gapColumn) {
        garbageRow.push(createEmptyCell());
      } else {
        garbageRow.push({ state: "garbage", color: -1 });
      }
    }
    newGrid.push(garbageRow);
  }

  return newGrid;
}

// ---- Spawn ----

export function getSpawnPosition(definitionId: string): ActivePiece {
  const shape = getPieceShape(definitionId, 0);
  const pieceWidth = shape[0]?.length ?? 0;
  const spawnX = Math.floor((BOARD_COLS - pieceWidth) / 2);
  const spawnY = BOARD_BUFFER_ROWS - shape.length; // spawn in buffer zone

  return {
    definitionId,
    rotation: 0,
    x: spawnX,
    y: spawnY,
  };
}

export function isGameOver(grid: Grid, piece: ActivePiece): boolean {
  return !canPlacePiece(grid, piece);
}

// ---- Board State Queries ----

export function getBoardHeight(grid: Grid): number {
  for (let r = 0; r < grid.length; r++) {
    const row = grid[r];
    if (!row) continue;
    if (row.some((cell) => cell.state !== "empty")) {
      return grid.length - r;
    }
  }
  return 0;
}
