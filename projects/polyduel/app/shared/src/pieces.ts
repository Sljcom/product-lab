import type { PieceDefinition, PieceShape } from "./types.js";

/**
 * Standard 7-piece polyomino set (tetrominos).
 * Each piece has 4 rotation states.
 * Original mechanics distinction: our clearing is based on completing
 * rectangular regions, not just rows. But pieces are the familiar 7.
 */

function rotateShape(shape: PieceShape): PieceShape {
  const rows = shape.length;
  const cols = shape[0]?.length ?? 0;
  const rotated: PieceShape = [];
  for (let c = 0; c < cols; c++) {
    const newRow: boolean[] = [];
    for (let r = rows - 1; r >= 0; r--) {
      newRow.push(shape[r]?.[c] ?? false);
    }
    rotated.push(newRow);
  }
  return rotated;
}

function generateRotations(baseShape: PieceShape): PieceShape[] {
  const rotations: PieceShape[] = [baseShape];
  let current = baseShape;
  for (let i = 0; i < 3; i++) {
    current = rotateShape(current);
    rotations.push(current);
  }
  return rotations;
}

const I_SHAPE: PieceShape = [
  [false, false, false, false],
  [true, true, true, true],
  [false, false, false, false],
  [false, false, false, false],
];

const O_SHAPE: PieceShape = [
  [true, true],
  [true, true],
];

const T_SHAPE: PieceShape = [
  [false, true, false],
  [true, true, true],
  [false, false, false],
];

const S_SHAPE: PieceShape = [
  [false, true, true],
  [true, true, false],
  [false, false, false],
];

const Z_SHAPE: PieceShape = [
  [true, true, false],
  [false, true, true],
  [false, false, false],
];

const J_SHAPE: PieceShape = [
  [true, false, false],
  [true, true, true],
  [false, false, false],
];

const L_SHAPE: PieceShape = [
  [false, false, true],
  [true, true, true],
  [false, false, false],
];

export const PIECE_DEFINITIONS: PieceDefinition[] = [
  { id: "I", name: "I-Piece", shapes: generateRotations(I_SHAPE), color: 0 },
  { id: "O", name: "O-Piece", shapes: generateRotations(O_SHAPE), color: 1 },
  { id: "T", name: "T-Piece", shapes: generateRotations(T_SHAPE), color: 2 },
  { id: "S", name: "S-Piece", shapes: generateRotations(S_SHAPE), color: 3 },
  { id: "Z", name: "Z-Piece", shapes: generateRotations(Z_SHAPE), color: 4 },
  { id: "J", name: "J-Piece", shapes: generateRotations(J_SHAPE), color: 5 },
  { id: "L", name: "L-Piece", shapes: generateRotations(L_SHAPE), color: 6 },
];

export const PIECE_MAP = new Map(PIECE_DEFINITIONS.map((p) => [p.id, p]));

export function getPieceDefinition(id: string): PieceDefinition {
  const def = PIECE_MAP.get(id);
  if (!def) {
    throw new Error(`Unknown piece ID: ${id}`);
  }
  return def;
}

export function getPieceShape(id: string, rotation: number): PieceShape {
  const def = getPieceDefinition(id);
  const normalizedRotation = ((rotation % 4) + 4) % 4;
  return def.shapes[normalizedRotation]!;
}
