import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Plus, Hash, Users, Music, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import Skeleton from "@/components/ui/Skeleton";
import Badge from "@/components/ui/Badge";
import EmptyRooms from "@/components/icons/EmptyRooms";
import { useUiStore } from "@/stores/ui-store";
import { useAuthStore } from "@/stores/auth-store";
import { getPublicRooms, getRoomByCode } from "@/lib/rooms-api";
import { isSupabaseConfigured } from "@/lib/supabase";
import type { JamRoom } from "@/types/room";

function JamBrowserPage() {
  const { openModal, addToast } = useUiStore();
  const user = useAuthStore((s) => s.user);
  const navigate = useNavigate();

  const [rooms, setRooms] = useState<JamRoom[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [joinCode, setJoinCode] = useState("");

  const loadRooms = useCallback(async () => {
    if (!isSupabaseConfigured()) {
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    const result = await getPublicRooms();
    if (!result.error) {
      setRooms(result.rooms);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    loadRooms();
  }, [loadRooms]);

  async function handleJoinByCode() {
    const code = joinCode.trim().toUpperCase();
    if (!code) return;

    if (!user) {
      openModal("auth");
      addToast("Sign in to join a jam room", "info");
      return;
    }

    const result = await getRoomByCode(code);
    if (result.error || !result.room) {
      addToast("Room not found or no longer active", "error");
      return;
    }
    navigate(`/jam/${result.room.id}`);
  }

  function handleCreateRoom() {
    if (!user) {
      openModal("auth");
      addToast("Sign in to create a jam room", "info");
      return;
    }
    openModal("create-room");
  }

  function handleJoinRoom(room: JamRoom) {
    if (!user) {
      openModal("auth");
      addToast("Sign in to join a jam room", "info");
      return;
    }
    navigate(`/jam/${room.id}`);
  }

  return (
    <motion.div
      className="mx-auto max-w-5xl px-4 py-6 sm:py-8"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div className="flex items-center justify-between mb-6 gap-3 flex-wrap">
        <h1 className="font-heading text-2xl font-bold text-text-bright">
          Jam Rooms
        </h1>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Hash className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-text-muted" />
            <input
              placeholder="Join by code"
              value={joinCode}
              onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
              maxLength={6}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleJoinByCode();
              }}
              className="pl-9 pr-3 py-2 w-32 sm:w-40 rounded-[var(--radius-md)] bg-bg-elevated border border-border text-sm text-text-bright placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-violet/30 focus:border-violet uppercase tracking-wider font-mono"
            />
          </div>
          <Button onClick={handleCreateRoom}>
            <Plus className="size-4" />
            Create Room
          </Button>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-bg-surface border border-border rounded-[var(--radius-lg)] p-4">
              <Skeleton className="h-5 w-2/3 mb-3" />
              <Skeleton className="h-4 w-1/2 mb-2" />
              <Skeleton className="h-3 w-1/3" />
            </div>
          ))}
        </div>
      ) : rooms.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {rooms.map((room) => (
            <button
              key={room.id}
              onClick={() => handleJoinRoom(room)}
              className="flex flex-col gap-3 p-4 bg-bg-surface border border-border rounded-[var(--radius-lg)] hover:border-violet/40 transition-all text-left group"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-text-bright truncate">
                  {room.name}
                </h3>
                <ArrowRight className="size-4 text-text-muted group-hover:text-violet transition-colors" />
              </div>
              <div className="flex items-center gap-3 text-xs text-text-muted">
                <span className="flex items-center gap-1">
                  <Users className="size-3" />
                  {room.playerCount}/4
                </span>
                <span className="flex items-center gap-1">
                  <Music className="size-3" />
                  {room.bpm} BPM
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="muted">{room.kitId}</Badge>
                <Badge variant={room.status === "active" ? "lime" : "muted"}>
                  {room.status}
                </Badge>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <EmptyRooms className="w-48 h-48 mb-4" />
          <h2 className="font-heading text-lg font-semibold text-text-bright">
            {isSupabaseConfigured()
              ? "No active rooms"
              : "Connect Supabase to enable jam rooms"}
          </h2>
          <p className="mt-1 text-sm text-text-muted max-w-sm">
            {isSupabaseConfigured()
              ? "Start a jam session and invite friends to make beats together in real-time."
              : "Jam rooms require a Supabase connection. Add your credentials to .env to get started."}
          </p>
          {isSupabaseConfigured() && (
            <Button className="mt-4" onClick={handleCreateRoom}>
              <Plus className="size-4" />
              Create a Room
            </Button>
          )}
        </div>
      )}
    </motion.div>
  );
}

export default JamBrowserPage;
