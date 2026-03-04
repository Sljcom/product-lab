import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useRoom } from "@/hooks/useRoom";
import { useScoring } from "@/hooks/useScoring";
import { useRealtimeScores } from "@/hooks/useRealtimeScores";
import { useRealtimePlayers } from "@/hooks/useRealtimePlayers";
import { useRealtimeRoom } from "@/hooks/useRealtimeRoom";
import { useRoomStore } from "@/stores/useRoomStore";
import { useGameStore } from "@/stores/useGameStore";
import { getSessionId } from "@/lib/utils";
import PageContainer from "@/components/layout/PageContainer";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import Scoreboard from "./Scoreboard";
import TurnIndicator from "./TurnIndicator";
import CategoryScoring from "./CategoryScoring";
import RoundTracker from "./RoundTracker";
import GameSummary from "./GameSummary";

function GameRoomPage() {
  const { code } = useParams<{ code: string }>();
  const navigate = useNavigate();
  const { fetchRoom, endGame } = useRoom();
  const { addPoints, undoLastScore, fetchScores, advanceTurn } = useScoring();
  const room = useRoomStore((s) => s.room);
  const isLoading = useRoomStore((s) => s.isLoading);
  const isGameOver = useGameStore((s) => s.isGameOver);
  const currentRound = useGameStore((s) => s.currentRound);
  const [showEndConfirm, setShowEndConfirm] = useState(false);

  useRealtimeScores();
  useRealtimePlayers();
  useRealtimeRoom();

  useEffect(() => {
    if (code && !room) {
      fetchRoom(code);
    }
  }, [code, room, fetchRoom]);

  useEffect(() => {
    if (room) {
      fetchScores();
    }
  }, [room, fetchScores]);

  useEffect(() => {
    if (room?.status === "completed") {
      useGameStore.getState().setGameOver(true);
    }
  }, [room?.status]);

  if (isLoading || !room) {
    return (
      <PageContainer narrow className="flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </PageContainer>
    );
  }

  if (room.status === "lobby") {
    navigate(`/room/${room.code}/lobby`, { replace: true });
    return null;
  }

  if (isGameOver || room.status === "completed") {
    return (
      <PageContainer narrow>
        <GameSummary />
      </PageContainer>
    );
  }

  const sessionId = getSessionId();
  const isHost = room.host_session_id === sessionId;

  function handleAddPoints(playerId: string, value: number) {
    addPoints(playerId, value);
  }

  function handleAddCategoryPoints(
    playerId: string,
    value: number,
    category: string
  ) {
    addPoints(playerId, value, null, category);
  }

  function handleAddRoundPoints(
    playerId: string,
    value: number,
    round: number
  ) {
    addPoints(playerId, value, round);
  }

  function handleNextRound() {
    useGameStore.getState().setCurrentRound(currentRound + 1);
  }

  async function handleEndGame() {
    setShowEndConfirm(false);
    await endGame();
  }

  return (
    <PageContainer narrow>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">{room.name}</h1>
          <p className="text-xs font-mono text-slate-400">{room.code}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={undoLastScore}>
            Undo
          </Button>
          {isHost && (
            <Button
              variant="danger"
              size="sm"
              onClick={() => setShowEndConfirm(true)}
            >
              End Game
            </Button>
          )}
        </div>
      </div>

      <div className="space-y-4">
        <TurnIndicator onNextTurn={advanceTurn} />

        {room.scoring_format === "categories" ? (
          <CategoryScoring onAddPoints={handleAddCategoryPoints} />
        ) : room.scoring_format === "rounds" ? (
          <RoundTracker
            onAddPoints={handleAddRoundPoints}
            onNextRound={handleNextRound}
          />
        ) : null}

        <Scoreboard onAddPoints={handleAddPoints} />
      </div>

      <Modal
        isOpen={showEndConfirm}
        onClose={() => setShowEndConfirm(false)}
        title="End Game?"
        size="sm"
      >
        <p className="mb-4 text-sm text-slate-600">
          This will finalize scores and show the results. This can&apos;t be
          undone.
        </p>
        <div className="flex gap-2 justify-end">
          <Button variant="secondary" onClick={() => setShowEndConfirm(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleEndGame}>
            End Game
          </Button>
        </div>
      </Modal>
    </PageContainer>
  );
}

export default GameRoomPage;
