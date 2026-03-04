import type { ActiveMatch, MatchPlayer } from "./types.js";
import type { PlayerInput, MatchConfig, MatchEndStats } from "@polyduel/shared";
import {
  createInitialBoard,
  getSpawnPosition,
  movePiece,
  rotatePiece,
  lockPiece,
  findFullLines,
  clearLines,
  addGarbageLines,
  canPlacePiece,
  getDropPosition,
  calculateClearResult,
  isGameOver,
  ELO_DEFAULT,
  NEXT_PIECES_SHOWN,
} from "@polyduel/shared";
import { PieceBag } from "@polyduel/shared";

const activeMatches = new Map<string, ActiveMatch>();
const playerMatchMap = new Map<string, string>(); // socketId -> matchId

export function createMatch(
  matchId: string,
  player1SocketId: string,
  player1Name: string,
  player1Rating: number,
  player2SocketId: string,
  player2Name: string,
  player2Rating: number
): ActiveMatch {
  const seed = Date.now();
  const config: MatchConfig = {
    mode: "casual",
    seed,
    startLevel: 1,
    garbageMultiplier: 1,
  };

  const createPlayer = (socketId: string, name: string, rating: number): MatchPlayer => {
    const bag = new PieceBag(seed);
    const nextPieces: string[] = [];
    for (let i = 0; i < NEXT_PIECES_SHOWN + 1; i++) {
      nextPieces.push(bag.next());
    }

    const board = createInitialBoard();
    const firstPieceId = nextPieces.shift()!;
    nextPieces.push(bag.next());

    const spawn = getSpawnPosition(firstPieceId);

    return {
      socketId,
      name,
      rating,
      board,
      activePiece: spawn,
      nextPieces,
      alive: true,
      seed,
    };
  };

  const match: ActiveMatch = {
    matchId,
    config,
    player1: createPlayer(player1SocketId, player1Name, player1Rating),
    player2: createPlayer(player2SocketId, player2Name, player2Rating),
    startedAt: Date.now(),
    tickInterval: null,
  };

  activeMatches.set(matchId, match);
  playerMatchMap.set(player1SocketId, matchId);
  playerMatchMap.set(player2SocketId, matchId);

  return match;
}

export function getMatchByPlayer(socketId: string): ActiveMatch | undefined {
  const matchId = playerMatchMap.get(socketId);
  if (!matchId) return undefined;
  return activeMatches.get(matchId);
}

export function getPlayerInMatch(
  match: ActiveMatch,
  socketId: string
): MatchPlayer | undefined {
  if (match.player1.socketId === socketId) return match.player1;
  if (match.player2.socketId === socketId) return match.player2;
  return undefined;
}

export function getOpponentInMatch(
  match: ActiveMatch,
  socketId: string
): MatchPlayer | undefined {
  if (match.player1.socketId === socketId) return match.player2;
  if (match.player2.socketId === socketId) return match.player1;
  return undefined;
}

export function processInput(
  match: ActiveMatch,
  socketId: string,
  input: PlayerInput
): { garbageToOpponent: number; playerDied: boolean } {
  const player = getPlayerInMatch(match, socketId);
  if (!player || !player.alive || !player.activePiece) {
    return { garbageToOpponent: 0, playerDied: false };
  }

  let garbageToOpponent = 0;
  let playerDied = false;

  switch (input.type) {
    case "move": {
      const dx = input.direction === "left" ? -1 : 1;
      const moved = movePiece(player.board.grid, player.activePiece, dx, 0);
      if (moved) player.activePiece = moved;
      break;
    }
    case "rotate": {
      const rotated = rotatePiece(player.board.grid, player.activePiece, input.direction);
      if (rotated) player.activePiece = rotated;
      break;
    }
    case "softDrop": {
      const moved = movePiece(player.board.grid, player.activePiece, 0, 1);
      if (moved) {
        player.activePiece = moved;
        player.board.score += 1;
      }
      break;
    }
    case "hardDrop": {
      const dropped = getDropPosition(player.board.grid, player.activePiece);
      const distance = dropped.y - player.activePiece.y;
      player.board.score += distance * 2;
      player.activePiece = dropped;

      // Lock and process
      const result = lockAndProcess(player);
      garbageToOpponent = result.garbageToOpponent;
      playerDied = result.playerDied;
      break;
    }
    case "hold":
      // Hold logic (simplified — full implementation would track held piece per player)
      break;
  }

  return { garbageToOpponent, playerDied };
}

function lockAndProcess(player: MatchPlayer): {
  garbageToOpponent: number;
  playerDied: boolean;
} {
  if (!player.activePiece) return { garbageToOpponent: 0, playerDied: false };

  // Lock piece
  player.board.grid = lockPiece(player.board.grid, player.activePiece);

  // Clear lines
  const fullLines = findFullLines(player.board.grid);
  player.board.grid = clearLines(player.board.grid, fullLines);

  // Calculate scoring
  const clearResult = calculateClearResult(
    fullLines.length,
    player.board.combo,
    player.board.level,
    player.board.linesCleared
  );

  player.board.score += clearResult.points;
  player.board.combo = clearResult.newCombo;
  player.board.linesCleared = clearResult.newTotalLines;
  player.board.level = clearResult.newLevel;

  // Apply pending garbage
  if (fullLines.length === 0 && player.board.garbagePending > 0) {
    const gapColumn = Math.floor(Math.random() * 10);
    player.board.grid = addGarbageLines(
      player.board.grid,
      player.board.garbagePending,
      gapColumn
    );
    player.board.garbagePending = 0;
  } else if (fullLines.length > 0) {
    player.board.garbagePending = Math.max(
      0,
      player.board.garbagePending - clearResult.garbageToSend
    );
  }

  // Spawn next piece
  const nextPieceId = player.nextPieces.shift();
  if (!nextPieceId) {
    player.alive = false;
    player.activePiece = null;
    return { garbageToOpponent: clearResult.garbageToSend, playerDied: true };
  }

  const spawn = getSpawnPosition(nextPieceId);
  if (isGameOver(player.board.grid, spawn)) {
    player.alive = false;
    player.activePiece = null;
    return { garbageToOpponent: clearResult.garbageToSend, playerDied: true };
  }

  player.activePiece = spawn;
  return { garbageToOpponent: clearResult.garbageToSend, playerDied: false };
}

export function applyGarbage(
  player: MatchPlayer,
  lines: number
): void {
  player.board.garbagePending += lines;
}

export function getMatchEndStats(match: ActiveMatch): MatchEndStats {
  return {
    duration: Math.floor((Date.now() - match.startedAt) / 1000),
    player1Score: match.player1.board.score,
    player2Score: match.player2.board.score,
    player1Combos: match.player1.board.combo,
    player2Combos: match.player2.board.combo,
  };
}

export function cleanupMatch(matchId: string): void {
  const match = activeMatches.get(matchId);
  if (match) {
    if (match.tickInterval) clearInterval(match.tickInterval);
    playerMatchMap.delete(match.player1.socketId);
    playerMatchMap.delete(match.player2.socketId);
    activeMatches.delete(matchId);
  }
}
