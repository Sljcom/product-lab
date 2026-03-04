import { create } from "zustand";
import type { ActivePiece, BoardState, GamePhase } from "@polyduel/shared";
import {
  createInitialBoard,
  getSpawnPosition,
  canPlacePiece,
  movePiece,
  rotatePiece,
  getDropPosition,
  lockPiece,
  findFullLines,
  clearLines,
  addGarbageLines,
  isGameOver,
  calculateClearResult,
  NEXT_PIECES_SHOWN,
} from "@polyduel/shared";
import { PieceBag } from "@polyduel/shared";

interface GameStore {
  // State
  board: BoardState;
  activePiece: ActivePiece | null;
  nextPieces: string[];
  heldPiece: string | null;
  canHold: boolean;
  phase: GamePhase;
  startTime: number;
  elapsedMs: number;
  bag: PieceBag | null;
  lastDropTime: number;
  lockTimer: number;
  lockResets: number;

  // Actions
  initGame: (seed: number) => void;
  spawnNextPiece: () => boolean;
  moveLeft: () => boolean;
  moveRight: () => boolean;
  softDrop: () => boolean;
  hardDrop: () => void;
  rotateCW: () => boolean;
  rotateCCW: () => boolean;
  holdPiece: () => void;
  tick: (deltaMs: number) => void;
  lockCurrentPiece: () => void;
  addGarbage: (lines: number, gapColumn: number) => void;
  setPhase: (phase: GamePhase) => void;
  reset: () => void;
}

export const useGameState = create<GameStore>((set, get) => ({
  board: createInitialBoard(),
  activePiece: null,
  nextPieces: [],
  heldPiece: null,
  canHold: true,
  phase: "waiting",
  startTime: 0,
  elapsedMs: 0,
  bag: null,
  lastDropTime: 0,
  lockTimer: 0,
  lockResets: 0,

  initGame: (seed: number) => {
    const bag = new PieceBag(seed);
    const nextPieces: string[] = [];
    for (let i = 0; i < NEXT_PIECES_SHOWN + 1; i++) {
      nextPieces.push(bag.next());
    }

    set({
      board: createInitialBoard(),
      activePiece: null,
      nextPieces,
      heldPiece: null,
      canHold: true,
      phase: "playing",
      startTime: Date.now(),
      elapsedMs: 0,
      bag,
      lastDropTime: 0,
      lockTimer: 0,
      lockResets: 0,
    });

    // Spawn first piece
    get().spawnNextPiece();
  },

  spawnNextPiece: () => {
    const { nextPieces, bag, board } = get();
    if (!bag || nextPieces.length === 0) return false;

    const pieceId = nextPieces[0]!;
    const remaining = nextPieces.slice(1);
    remaining.push(bag.next());

    const spawn = getSpawnPosition(pieceId);

    if (isGameOver(board.grid, spawn)) {
      set({ phase: "ended", activePiece: null });
      return false;
    }

    set({
      activePiece: spawn,
      nextPieces: remaining,
      canHold: true,
      lockTimer: 0,
      lockResets: 0,
    });
    return true;
  },

  moveLeft: () => {
    const { activePiece, board } = get();
    if (!activePiece) return false;
    const moved = movePiece(board.grid, activePiece, -1, 0);
    if (moved) {
      const { lockResets } = get();
      set({
        activePiece: moved,
        lockTimer: 0,
        lockResets: lockResets + 1,
      });
      return true;
    }
    return false;
  },

  moveRight: () => {
    const { activePiece, board } = get();
    if (!activePiece) return false;
    const moved = movePiece(board.grid, activePiece, 1, 0);
    if (moved) {
      const { lockResets } = get();
      set({
        activePiece: moved,
        lockTimer: 0,
        lockResets: lockResets + 1,
      });
      return true;
    }
    return false;
  },

  softDrop: () => {
    const { activePiece, board } = get();
    if (!activePiece) return false;
    const moved = movePiece(board.grid, activePiece, 0, 1);
    if (moved) {
      set({
        activePiece: moved,
        board: { ...board, score: board.score + 1 },
        lockTimer: 0,
      });
      return true;
    }
    return false;
  },

  hardDrop: () => {
    const { activePiece, board } = get();
    if (!activePiece) return;
    const dropped = getDropPosition(board.grid, activePiece);
    const distance = dropped.y - activePiece.y;
    set({
      activePiece: dropped,
      board: { ...board, score: board.score + distance * 2 },
    });
    get().lockCurrentPiece();
  },

  rotateCW: () => {
    const { activePiece, board } = get();
    if (!activePiece) return false;
    const rotated = rotatePiece(board.grid, activePiece, "cw");
    if (rotated) {
      const { lockResets } = get();
      set({
        activePiece: rotated,
        lockTimer: 0,
        lockResets: lockResets + 1,
      });
      return true;
    }
    return false;
  },

  rotateCCW: () => {
    const { activePiece, board } = get();
    if (!activePiece) return false;
    const rotated = rotatePiece(board.grid, activePiece, "ccw");
    if (rotated) {
      const { lockResets } = get();
      set({
        activePiece: rotated,
        lockTimer: 0,
        lockResets: lockResets + 1,
      });
      return true;
    }
    return false;
  },

  holdPiece: () => {
    const { activePiece, heldPiece, canHold, board } = get();
    if (!activePiece || !canHold) return;

    if (heldPiece) {
      // Swap held piece with current
      const spawn = getSpawnPosition(heldPiece);
      if (!canPlacePiece(board.grid, spawn)) return;
      set({
        activePiece: spawn,
        heldPiece: activePiece.definitionId,
        canHold: false,
        lockTimer: 0,
        lockResets: 0,
      });
    } else {
      // Store current piece, spawn next
      set({
        heldPiece: activePiece.definitionId,
        activePiece: null,
        canHold: false,
      });
      get().spawnNextPiece();
    }
  },

  tick: (deltaMs: number) => {
    const state = get();
    if (state.phase !== "playing" || !state.activePiece) return;

    const newElapsed = state.elapsedMs + deltaMs;

    // Check if piece can move down
    const canMoveDown = movePiece(state.board.grid, state.activePiece, 0, 1) !== null;

    if (canMoveDown) {
      // Auto-drop based on level speed
      const dropInterval = 1000 * Math.pow(0.85, state.board.level - 1);
      const newDropTime = state.lastDropTime + deltaMs;
      if (newDropTime >= dropInterval) {
        get().softDrop();
        set({ lastDropTime: 0, elapsedMs: newElapsed });
      } else {
        set({ lastDropTime: newDropTime, elapsedMs: newElapsed });
      }
    } else {
      // Piece is on ground — lock delay
      const newLockTimer = state.lockTimer + deltaMs;
      if (newLockTimer >= 500 || state.lockResets >= 15) {
        get().lockCurrentPiece();
      }
      set({ lockTimer: newLockTimer, elapsedMs: newElapsed });
    }
  },

  lockCurrentPiece: () => {
    const { activePiece, board } = get();
    if (!activePiece) return;

    // Lock piece into grid
    const newGrid = lockPiece(board.grid, activePiece);

    // Check for line clears
    const fullLines = findFullLines(newGrid);
    const clearedGrid = clearLines(newGrid, fullLines);

    // Calculate scoring
    const clearResult = calculateClearResult(
      fullLines.length,
      board.combo,
      board.level,
      board.linesCleared
    );

    const newBoard: BoardState = {
      grid: clearedGrid,
      score: board.score + clearResult.points,
      combo: clearResult.newCombo,
      linesCleared: clearResult.newTotalLines,
      level: clearResult.newLevel,
      garbagePending: board.garbagePending,
    };

    // Apply pending garbage if no clears (clears cancel garbage)
    if (fullLines.length === 0 && newBoard.garbagePending > 0) {
      const gapColumn = Math.floor(Math.random() * 10);
      newBoard.grid = addGarbageLines(newBoard.grid, newBoard.garbagePending, gapColumn);
      newBoard.garbagePending = 0;
    } else if (fullLines.length > 0) {
      // Clears cancel some garbage
      newBoard.garbagePending = Math.max(0, newBoard.garbagePending - clearResult.garbageToSend);
    }

    set({
      board: newBoard,
      activePiece: null,
      lockTimer: 0,
      lockResets: 0,
    });

    // Spawn next piece
    get().spawnNextPiece();
  },

  addGarbage: (lines: number, gapColumn: number) => {
    const { board } = get();
    set({
      board: {
        ...board,
        garbagePending: board.garbagePending + lines,
      },
    });
  },

  setPhase: (phase: GamePhase) => set({ phase }),

  reset: () =>
    set({
      board: createInitialBoard(),
      activePiece: null,
      nextPieces: [],
      heldPiece: null,
      canHold: true,
      phase: "waiting",
      startTime: 0,
      elapsedMs: 0,
      bag: null,
      lastDropTime: 0,
      lockTimer: 0,
      lockResets: 0,
    }),
}));
