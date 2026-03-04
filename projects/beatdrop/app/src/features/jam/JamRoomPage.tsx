import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Copy, LogOut, Users, Hash, Wifi, WifiOff } from "lucide-react";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Skeleton from "@/components/ui/Skeleton";
import { useRoomStore } from "@/stores/room-store";
import { useAuthStore } from "@/stores/auth-store";
import { useUiStore } from "@/stores/ui-store";
import { getRoom, joinRoom, leaveRoom } from "@/lib/rooms-api";
import { getKit } from "@/lib/audio/kits";
import { MAX_STEPS } from "@/lib/constants";

const TRACK_COLORS = [
  "bg-violet",
  "bg-pink",
  "bg-cyan",
  "bg-lime",
] as const;

const TRACK_GLOW = [
  "shadow-violet/40",
  "shadow-pink/40",
  "shadow-cyan/40",
  "shadow-lime/40",
] as const;

function JamRoomPage() {
  const { roomId } = useParams<{ roomId: string }>();
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const { addToast } = useUiStore();

  const {
    room,
    players,
    pattern,
    myTrackIndex,
    isConnected,
    connectToRoom,
    disconnect,
    toggleCell,
  } = useRoomStore();

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!roomId || !user) {
      setError("Sign in to join a jam room");
      setIsLoading(false);
      return;
    }

    async function init() {
      setIsLoading(true);
      const result = await getRoom(roomId!);
      if (result.error || !result.room) {
        setError("Room not found");
        setIsLoading(false);
        return;
      }

      if (result.room.status === "closed") {
        setError("This room has been closed");
        setIsLoading(false);
        return;
      }

      // Join the room in the DB
      const joinResult = await joinRoom(result.room.id, 0);
      if (joinResult.error) {
        setError(joinResult.error);
        setIsLoading(false);
        return;
      }

      // Connect to realtime channel
      connectToRoom(
        result.room,
        user!.id,
        user!.profile.displayName,
        user!.profile.avatarUrl,
      );
      setIsLoading(false);
    }

    init();

    return () => {
      if (roomId) {
        leaveRoom(roomId);
      }
      disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roomId, user?.id]);

  function handleLeave() {
    navigate("/jam");
  }

  function handleCopyCode() {
    if (room?.roomCode) {
      navigator.clipboard.writeText(room.roomCode);
      addToast("Room code copied!", "success");
    }
  }

  if (isLoading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8 space-y-4">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-16 w-full" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h2 className="font-heading text-lg font-semibold text-text-bright mb-2">
          {error}
        </h2>
        <Button variant="secondary" onClick={() => navigate("/jam")}>
          Back to Rooms
        </Button>
      </div>
    );
  }

  if (!room) return null;

  const kit = getKit(room.kitId);

  return (
    <motion.div
      className="mx-auto max-w-4xl px-4 py-6 sm:py-8"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
    >
      {/* Room header */}
      <div className="flex items-center justify-between mb-6 gap-3 flex-wrap">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="font-heading text-xl font-bold text-text-bright">
              {room.name}
            </h1>
            {isConnected ? (
              <Wifi className="size-4 text-lime" />
            ) : (
              <WifiOff className="size-4 text-error" />
            )}
          </div>
          <div className="flex items-center gap-3 text-xs text-text-muted">
            <span>{room.bpm} BPM</span>
            <span>{kit.name}</span>
            <button
              onClick={handleCopyCode}
              className="flex items-center gap-1 hover:text-violet transition-colors"
            >
              <Hash className="size-3" />
              <span className="font-mono tracking-wider">{room.roomCode}</span>
              <Copy className="size-3" />
            </button>
          </div>
        </div>

        <Button variant="secondary" size="sm" onClick={handleLeave}>
          <LogOut className="size-4" />
          Leave
        </Button>
      </div>

      {/* Players bar */}
      <div className="flex items-center gap-3 mb-4 p-3 bg-bg-surface border border-border rounded-[var(--radius-lg)]">
        <Users className="size-4 text-text-muted shrink-0" />
        <div className="flex items-center gap-2 flex-wrap flex-1">
          {players.map((player) => (
            <div
              key={player.id}
              className="flex items-center gap-1.5 px-2 py-1 rounded-[var(--radius-sm)] bg-bg-elevated"
            >
              <div
                className={`size-2 rounded-full ${TRACK_COLORS[player.trackIndex] ?? "bg-text-muted"}`}
              />
              <span className="text-xs font-medium text-text-body">
                {player.displayName}
              </span>
              {player.isHost && (
                <Badge variant="muted">Host</Badge>
              )}
              {player.trackIndex === myTrackIndex && (
                <span className="text-xs text-violet">(you)</span>
              )}
            </div>
          ))}
        </div>
        <span className="text-xs text-text-muted">{players.length}/4</span>
      </div>

      {/* Shared grid */}
      <div className="bg-bg-surface border border-border rounded-[var(--radius-lg)] p-3 sm:p-4 mb-4">
        <div className="space-y-1.5">
          {kit.tracks.map((track, trackIndex) => (
            <div key={trackIndex} className="flex items-center gap-2">
              {/* Track label */}
              <div className="w-16 sm:w-20 shrink-0 text-right pr-2">
                <span className="text-xs font-medium text-text-muted truncate block">
                  {track.name}
                </span>
              </div>

              {/* Grid cells */}
              <div className="flex gap-[2px] sm:gap-[3px] flex-1">
                {Array.from({ length: MAX_STEPS }).map((_, step) => {
                  const isActive = pattern[trackIndex]?.[step] ?? false;
                  const isMine = trackIndex === myTrackIndex;
                  const color = TRACK_COLORS[trackIndex] ?? "bg-text-muted";
                  const glow = TRACK_GLOW[trackIndex] ?? "";

                  return (
                    <button
                      key={step}
                      onClick={() => toggleCell(trackIndex, step)}
                      disabled={!isMine}
                      className={`aspect-square flex-1 max-w-12 rounded-[var(--radius-sm)] transition-all duration-100 ${
                        isActive
                          ? `${color} shadow-md ${glow}`
                          : isMine
                            ? "bg-bg-elevated hover:bg-bg-elevated/80 border border-border/50"
                            : "bg-bg-elevated/50 border border-transparent"
                      } ${
                        isMine
                          ? "cursor-pointer"
                          : "cursor-default opacity-70"
                      } ${
                        step % 4 === 0 ? "ml-0.5" : ""
                      }`}
                      title={isMine ? `${track.name} - Step ${step + 1}` : `${track.name} (${players.find((p) => p.trackIndex === trackIndex)?.displayName ?? "unassigned"})`}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Info */}
      <div className="text-xs text-text-muted text-center">
        {myTrackIndex !== null ? (
          <p>
            You control{" "}
            <span className="font-medium text-text-body">
              {kit.tracks[myTrackIndex]?.name ?? `Track ${myTrackIndex + 1}`}
            </span>
            . Other tracks are controlled by other players.
          </p>
        ) : (
          <p>Waiting for a track assignment...</p>
        )}
      </div>
    </motion.div>
  );
}

export default JamRoomPage;
