import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useRoom } from "@/hooks/useRoom";
import { useRoomStore } from "@/stores/useRoomStore";
import { usePlayerStore } from "@/stores/usePlayerStore";
import { useRealtimePlayers } from "@/hooks/useRealtimePlayers";
import { getShareUrl } from "@/lib/utils";
import { getSessionId } from "@/lib/utils";
import PageContainer from "@/components/layout/PageContainer";
import QRCodeDisplay from "@/components/QRCodeDisplay";
import PlayerAvatar from "@/components/PlayerAvatar";
import Button from "@/components/ui/Button";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

function RoomLobby() {
  const { code } = useParams<{ code: string }>();
  const navigate = useNavigate();
  const { fetchRoom, startGame } = useRoom();
  const room = useRoomStore((s) => s.room);
  const isLoading = useRoomStore((s) => s.isLoading);
  const players = usePlayerStore((s) => s.players);
  const [copied, setCopied] = useState(false);

  useRealtimePlayers();

  useEffect(() => {
    if (code && !room) {
      fetchRoom(code);
    }
  }, [code, room, fetchRoom]);

  useEffect(() => {
    if (room?.status === "active") {
      navigate(`/room/${room.code}`, { replace: true });
    }
  }, [room?.status, room?.code, navigate]);

  if (isLoading || !room) {
    return (
      <PageContainer narrow className="flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </PageContainer>
    );
  }

  const shareUrl = getShareUrl(room.code);
  const isHost = room.host_session_id === getSessionId();

  async function handleCopyLink() {
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function handleShare() {
    if (navigator.share) {
      await navigator.share({
        title: `Join ${room.name} on BoardBuddy`,
        text: `Join our game of ${room.name}!`,
        url: shareUrl,
      });
    } else {
      handleCopyLink();
    }
  }

  async function handleStartGame() {
    await startGame();
  }

  return (
    <PageContainer narrow>
      <div className="flex flex-col items-center text-center">
        <h1 className="mb-1 text-2xl font-bold text-slate-900">{room.name}</h1>
        <p className="mb-6 text-sm text-slate-500">
          Share this room so players can join
        </p>

        <div className="mb-4 rounded-2xl border-2 border-dashed border-indigo-200 bg-indigo-50 px-6 py-3">
          <p className="text-xs font-medium uppercase tracking-wide text-indigo-400">
            Room Code
          </p>
          <p className="text-3xl font-black tracking-wider text-indigo-600">
            {room.code}
          </p>
        </div>

        <div className="mb-6">
          <QRCodeDisplay value={shareUrl} />
        </div>

        <div className="mb-8 flex gap-2">
          <Button variant="secondary" onClick={handleCopyLink}>
            {copied ? "Copied!" : "Copy Link"}
          </Button>
          <Button onClick={handleShare}>Share</Button>
        </div>

        <div className="w-full">
          <h2 className="mb-4 text-lg font-semibold text-slate-900">
            Players ({players.length})
          </h2>
          <div className="space-y-2">
            {players.map((player, i) => (
              <div
                key={player.id}
                className="flex items-center gap-3 rounded-xl bg-white p-3 shadow-sm"
              >
                <PlayerAvatar
                  name={player.display_name}
                  color={player.color}
                />
                <span className="font-medium text-slate-900">
                  {player.display_name}
                </span>
                {i === 0 && (
                  <span className="ml-auto rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700">
                    Host
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {isHost && players.length >= 2 && (
          <div className="mt-8 w-full">
            <Button fullWidth size="lg" onClick={handleStartGame}>
              Start Game
            </Button>
          </div>
        )}

        {isHost && players.length < 2 && (
          <p className="mt-6 text-sm text-slate-400">
            Waiting for at least 1 more player to join...
          </p>
        )}
      </div>
    </PageContainer>
  );
}

export default RoomLobby;
