import { useCallback } from "react";
import { motion } from "framer-motion";
import { Copy, Check, Users, Settings } from "lucide-react";
import { useState } from "react";
import Button from "@/components/Button";
import Card from "@/components/Card";
import Badge from "@/components/Badge";
import EmptyLobby from "@/components/illustrations/EmptyLobby";
import PlayerList from "./PlayerList";
import { useGameStore } from "@/store/gameStore";

interface GameLobbyProps {
  onStartGame: () => void;
}

function GameLobby({ onStartGame }: GameLobbyProps) {
  const roomCode = useGameStore((s) => s.roomCode);
  const players = useGameStore((s) => s.players);
  const settings = useGameStore((s) => s.settings);
  const playerId = useGameStore((s) => s.playerId);
  const isHost = useGameStore((s) => s.isHost);

  const [copied, setCopied] = useState(false);

  const copyCode = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(roomCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API not available or denied — fail silently
    }
  }, [roomCode]);

  const canStart = players.length >= 3 && isHost();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="mx-auto max-w-lg space-y-6 px-4 py-8"
    >
      {/* Room Code */}
      <Card glow="violet" className="text-center p-6">
        <p className="text-sm text-lavender mb-2">Share this code with friends</p>
        <div className="flex items-center justify-center gap-3">
          <span className="font-mono text-4xl font-bold tracking-[0.3em] text-violet-400">
            {roomCode}
          </span>
          <button
            onClick={copyCode}
            className="rounded-[var(--radius-btn)] p-2 text-lavender hover:text-violet-400 hover:bg-slate-soft transition-all"
            aria-label="Copy room code"
          >
            {copied ? (
              <Check className="size-5 text-emerald-500" />
            ) : (
              <Copy className="size-5" />
            )}
          </button>
        </div>
      </Card>

      {/* Players */}
      <Card className="p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-heading font-semibold flex items-center gap-2">
            <Users className="size-4 text-violet-400" />
            Players
          </h3>
          <Badge variant={players.length >= 3 ? "emerald" : "default"}>
            {players.length}/8
          </Badge>
        </div>

        {players.length === 0 ? (
          <div className="flex flex-col items-center py-4">
            <EmptyLobby className="w-32 h-32" />
          </div>
        ) : (
          <PlayerList players={players} currentPlayerId={playerId} />
        )}
      </Card>

      {/* Settings Summary */}
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <Settings className="size-4 text-lavender" />
          <span className="text-sm font-medium text-lavender">Game Settings</span>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge>{settings.rounds} rounds</Badge>
          <Badge>{settings.submissionTimer}s timer</Badge>
          {settings.familyFriendly && <Badge variant="emerald">Family-friendly</Badge>}
        </div>
      </Card>

      {/* Start / Waiting */}
      {isHost() ? (
        <Button
          size="lg"
          className="w-full"
          disabled={!canStart}
          onClick={onStartGame}
        >
          {players.length < 3
            ? `Need ${3 - players.length} more player${3 - players.length > 1 ? "s" : ""}`
            : "Start Game"}
        </Button>
      ) : (
        <p className="text-center text-lavender text-sm animate-pulse">
          Waiting for host to start the game...
        </p>
      )}
    </motion.div>
  );
}

export default GameLobby;
