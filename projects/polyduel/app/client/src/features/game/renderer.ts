import type { ActivePiece, BoardState, Grid } from "@polyduel/shared";
import {
  BOARD_COLS,
  BOARD_ROWS,
  BOARD_BUFFER_ROWS,
  PIECE_COLORS,
  GARBAGE_COLOR,
  EMPTY_COLOR,
  GRID_LINE_COLOR,
  GHOST_ALPHA,
  CELL_SIZE,
  CELL_GAP,
  getDropPosition,
  getPieceShape,
  getPieceDefinition,
} from "@polyduel/shared";

export function getCanvasWidth(): number {
  return BOARD_COLS * (CELL_SIZE + CELL_GAP) + CELL_GAP;
}

export function getCanvasHeight(): number {
  return BOARD_ROWS * (CELL_SIZE + CELL_GAP) + CELL_GAP;
}

function drawCell(
  ctx: CanvasRenderingContext2D,
  col: number,
  row: number,
  color: string,
  alpha: number = 1
) {
  const x = col * (CELL_SIZE + CELL_GAP) + CELL_GAP;
  const y = row * (CELL_SIZE + CELL_GAP) + CELL_GAP;

  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.fillRect(x, y, CELL_SIZE, CELL_SIZE);

  // Inner highlight (top-left)
  ctx.fillStyle = "rgba(255, 255, 255, 0.15)";
  ctx.fillRect(x, y, CELL_SIZE, 2);
  ctx.fillRect(x, y, 2, CELL_SIZE);

  // Inner shadow (bottom-right)
  ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
  ctx.fillRect(x, y + CELL_SIZE - 2, CELL_SIZE, 2);
  ctx.fillRect(x + CELL_SIZE - 2, y, 2, CELL_SIZE);

  ctx.globalAlpha = 1;
}

function drawGrid(ctx: CanvasRenderingContext2D, grid: Grid) {
  for (let r = BOARD_BUFFER_ROWS; r < BOARD_ROWS + BOARD_BUFFER_ROWS; r++) {
    const row = grid[r];
    if (!row) continue;
    const displayRow = r - BOARD_BUFFER_ROWS;

    for (let c = 0; c < BOARD_COLS; c++) {
      const cell = row[c];
      if (!cell) continue;

      if (cell.state === "empty") {
        drawCell(ctx, c, displayRow, EMPTY_COLOR);
      } else if (cell.state === "garbage") {
        drawCell(ctx, c, displayRow, GARBAGE_COLOR);
      } else if (cell.state === "filled") {
        const color = cell.color >= 0 ? PIECE_COLORS[cell.color] ?? EMPTY_COLOR : EMPTY_COLOR;
        drawCell(ctx, c, displayRow, color);
      }
    }
  }
}

function drawActivePiece(
  ctx: CanvasRenderingContext2D,
  piece: ActivePiece
) {
  const shape = getPieceShape(piece.definitionId, piece.rotation);
  const def = getPieceDefinition(piece.definitionId);
  const color = PIECE_COLORS[def.color] ?? "#ffffff";

  for (let r = 0; r < shape.length; r++) {
    for (let c = 0; c < (shape[r]?.length ?? 0); c++) {
      if (!shape[r]?.[c]) continue;
      const displayRow = piece.y + r - BOARD_BUFFER_ROWS;
      const displayCol = piece.x + c;
      if (displayRow < 0) continue; // above visible area
      drawCell(ctx, displayCol, displayRow, color);
    }
  }
}

function drawGhostPiece(
  ctx: CanvasRenderingContext2D,
  grid: Grid,
  piece: ActivePiece
) {
  const ghost = getDropPosition(grid, piece);
  if (ghost.y === piece.y) return; // already at bottom

  const shape = getPieceShape(ghost.definitionId, ghost.rotation);
  const def = getPieceDefinition(ghost.definitionId);
  const color = PIECE_COLORS[def.color] ?? "#ffffff";

  for (let r = 0; r < shape.length; r++) {
    for (let c = 0; c < (shape[r]?.length ?? 0); c++) {
      if (!shape[r]?.[c]) continue;
      const displayRow = ghost.y + r - BOARD_BUFFER_ROWS;
      const displayCol = ghost.x + c;
      if (displayRow < 0) continue;
      drawCell(ctx, displayCol, displayRow, color, GHOST_ALPHA);
    }
  }
}

function drawGridLines(ctx: CanvasRenderingContext2D) {
  ctx.strokeStyle = GRID_LINE_COLOR;
  ctx.lineWidth = CELL_GAP;

  // Vertical lines
  for (let c = 0; c <= BOARD_COLS; c++) {
    const x = c * (CELL_SIZE + CELL_GAP);
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, getCanvasHeight());
    ctx.stroke();
  }

  // Horizontal lines
  for (let r = 0; r <= BOARD_ROWS; r++) {
    const y = r * (CELL_SIZE + CELL_GAP);
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(getCanvasWidth(), y);
    ctx.stroke();
  }
}

export function renderBoard(
  ctx: CanvasRenderingContext2D,
  board: BoardState,
  activePiece: ActivePiece | null
) {
  const width = getCanvasWidth();
  const height = getCanvasHeight();

  // Clear canvas
  ctx.fillStyle = "#0a0a1a";
  ctx.fillRect(0, 0, width, height);

  // Draw grid background lines
  drawGridLines(ctx);

  // Draw placed cells
  drawGrid(ctx, board.grid);

  // Draw ghost piece
  if (activePiece) {
    drawGhostPiece(ctx, board.grid, activePiece);
  }

  // Draw active piece
  if (activePiece) {
    drawActivePiece(ctx, activePiece);
  }
}

// ---- Mini Board (for opponent view) ----

export function renderMiniBoard(
  ctx: CanvasRenderingContext2D,
  board: BoardState,
  cellSize: number = 12
) {
  const gap = 1;
  const width = BOARD_COLS * (cellSize + gap) + gap;
  const height = BOARD_ROWS * (cellSize + gap) + gap;

  ctx.fillStyle = "#0a0a1a";
  ctx.fillRect(0, 0, width, height);

  for (let r = BOARD_BUFFER_ROWS; r < BOARD_ROWS + BOARD_BUFFER_ROWS; r++) {
    const row = board.grid[r];
    if (!row) continue;
    const displayRow = r - BOARD_BUFFER_ROWS;

    for (let c = 0; c < BOARD_COLS; c++) {
      const cell = row[c];
      if (!cell || cell.state === "empty") continue;

      const x = c * (cellSize + gap) + gap;
      const y = displayRow * (cellSize + gap) + gap;

      if (cell.state === "garbage") {
        ctx.fillStyle = GARBAGE_COLOR;
      } else {
        ctx.fillStyle = cell.color >= 0 ? PIECE_COLORS[cell.color] ?? "#ffffff" : "#ffffff";
      }
      ctx.fillRect(x, y, cellSize, cellSize);
    }
  }
}

// ---- Next Piece Preview ----

export function renderPiecePreview(
  ctx: CanvasRenderingContext2D,
  pieceId: string,
  size: number = 20
) {
  const shape = getPieceShape(pieceId, 0);
  const def = getPieceDefinition(pieceId);
  const color = PIECE_COLORS[def.color] ?? "#ffffff";
  const gap = 1;

  const rows = shape.length;
  const cols = shape[0]?.length ?? 0;
  const totalWidth = cols * (size + gap) + gap;
  const totalHeight = rows * (size + gap) + gap;

  ctx.clearRect(0, 0, totalWidth, totalHeight);

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (!shape[r]?.[c]) continue;
      const x = c * (size + gap) + gap;
      const y = r * (size + gap) + gap;
      ctx.fillStyle = color;
      ctx.fillRect(x, y, size, size);
    }
  }
}
