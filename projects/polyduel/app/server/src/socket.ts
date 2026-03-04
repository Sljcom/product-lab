import type { Server, Socket } from "socket.io";
import type { ClientToServerEvents, ServerToClientEvents } from "@polyduel/shared";
import { ELO_DEFAULT } from "@polyduel/shared";
import { addToQueue, removeFromQueue, findMatch } from "./matchmaking.js";
import {
  createMatch,
  getMatchByPlayer,
  getPlayerInMatch,
  getOpponentInMatch,
  processInput,
  applyGarbage,
  getMatchEndStats,
  cleanupMatch,
} from "./match.js";

type TypedSocket = Socket<ClientToServerEvents, ServerToClientEvents>;

let matchCounter = 0;

function generateMatchId(): string {
  matchCounter++;
  return `match-${Date.now()}-${matchCounter}`;
}

// Periodic matchmaking check
let matchmakingInterval: ReturnType<typeof setInterval> | null = null;

export function setupSocketHandlers(
  io: Server<ClientToServerEvents, ServerToClientEvents>
): void {
  // Start matchmaking loop
  if (matchmakingInterval) clearInterval(matchmakingInterval);
  matchmakingInterval = setInterval(() => {
    tryMatchmaking(io, "casual");
    tryMatchmaking(io, "ranked");
  }, 1000);

  io.on("connection", (socket: TypedSocket) => {
    const playerName = `Player${socket.id.slice(0, 4)}`;

    socket.on("queue:join", (data) => {
      const mode = data.mode === "ranked" ? "ranked" : "casual";
      addToQueue(mode, {
        socketId: socket.id,
        name: playerName,
        rating: ELO_DEFAULT,
        joinedAt: Date.now(),
      });
    });

    socket.on("queue:leave", () => {
      removeFromQueue(socket.id);
    });

    socket.on("game:input", (input) => {
      const match = getMatchByPlayer(socket.id);
      if (!match) return;

      const result = processInput(match, socket.id, input);

      // Send updated state to the player
      const player = getPlayerInMatch(match, socket.id);
      if (player) {
        socket.emit("match:state", {
          board: player.board,
          activePiece: player.activePiece,
          nextPieces: player.nextPieces,
        });
      }

      // Send garbage to opponent if applicable
      const opponent = getOpponentInMatch(match, socket.id);
      if (opponent && result.garbageToOpponent > 0) {
        applyGarbage(opponent, result.garbageToOpponent);
        io.to(opponent.socketId).emit("match:garbage", {
          lines: result.garbageToOpponent,
        });
      }

      // Send opponent state to both players
      if (player && opponent) {
        socket.emit("match:opponentState", { board: opponent.board });
        io.to(opponent.socketId).emit("match:opponentState", {
          board: player.board,
        });
      }

      // Check for match end
      if (result.playerDied && opponent) {
        const winner = opponent.socketId;
        const stats = getMatchEndStats(match);

        io.to(match.player1.socketId).emit("match:end", {
          winner: winner === match.player1.socketId ? match.player1.name : match.player2.name,
          stats,
        });
        io.to(match.player2.socketId).emit("match:end", {
          winner: winner === match.player1.socketId ? match.player1.name : match.player2.name,
          stats,
        });

        cleanupMatch(match.matchId);
      }
    });

    socket.on("disconnect", () => {
      removeFromQueue(socket.id);

      // Handle disconnect during match
      const match = getMatchByPlayer(socket.id);
      if (match) {
        const opponent = getOpponentInMatch(match, socket.id);
        if (opponent) {
          const stats = getMatchEndStats(match);
          io.to(opponent.socketId).emit("match:end", {
            winner: opponent.name,
            stats,
          });
        }
        cleanupMatch(match.matchId);
      }
    });
  });
}

function tryMatchmaking(
  io: Server<ClientToServerEvents, ServerToClientEvents>,
  mode: "casual" | "ranked"
): void {
  const pair = findMatch(mode);
  if (!pair) return;

  const [p1, p2] = pair;
  const matchId = generateMatchId();
  const match = createMatch(
    matchId,
    p1.socketId,
    p1.name,
    p1.rating,
    p2.socketId,
    p2.name,
    p2.rating
  );

  // Notify both players
  io.to(p1.socketId).emit("match:found", {
    matchId,
    opponent: { name: p2.name, rating: p2.rating },
  });
  io.to(p2.socketId).emit("match:found", {
    matchId,
    opponent: { name: p1.name, rating: p1.rating },
  });

  // Start match after countdown
  setTimeout(() => {
    io.to(p1.socketId).emit("match:start", {
      matchId,
      seed: match.config.seed,
      config: match.config,
    });
    io.to(p2.socketId).emit("match:start", {
      matchId,
      seed: match.config.seed,
      config: match.config,
    });

    // Send initial state
    const player1 = match.player1;
    const player2 = match.player2;

    io.to(p1.socketId).emit("match:state", {
      board: player1.board,
      activePiece: player1.activePiece,
      nextPieces: player1.nextPieces,
    });
    io.to(p2.socketId).emit("match:state", {
      board: player2.board,
      activePiece: player2.activePiece,
      nextPieces: player2.nextPieces,
    });
  }, 3000); // 3 second countdown
}
