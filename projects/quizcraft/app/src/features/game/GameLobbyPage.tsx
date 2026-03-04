import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useGame } from "./useGame";
import { useDeckQuestions } from "@/features/quiz/useDecks";
import PageLayout from "@/components/layout/PageLayout";
import Card from "@/components/ui/Card";
import Spinner from "@/components/ui/Spinner";
import Button from "@/components/ui/Button";
import JoinCode from "./JoinCode";
import PlayerList from "./PlayerList";
import { MIN_PLAYERS_TO_START } from "@/lib/constants";

function GameLobbyPage() {
  const { gameId } = useParams<{ gameId: string }>();
  const navigate = useNavigate();
  const game = useGame();

  const { data: questions = [] } = useDeckQuestions(
    game.questions.length > 0 ? undefined : game.deckId ?? undefined
  );

  useEffect(() => {
    if (game.phase === "playing") {
      navigate(`/game/${gameId}/play`, { replace: true });
    }
  }, [game.phase, gameId, navigate]);

  if (!game.gameId || !game.gameCode) {
    return (
      <PageLayout hideFooter>
        <div className="flex min-h-[60vh] items-center justify-center">
          <Spinner size="lg" />
        </div>
      </PageLayout>
    );
  }

  const appUrl = import.meta.env["VITE_APP_URL"] as string || window.location.origin;
  const gameUrl = `${appUrl}/join/${game.gameCode}`;
  const canStart = game.players.length >= MIN_PLAYERS_TO_START;

  return (
    <PageLayout hideFooter>
      <div className="mx-auto max-w-2xl px-4 py-8">
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-3xl font-bold text-gray-900">Game Lobby</h1>
          <p className="text-gray-500">Share the code below to invite players</p>
        </div>

        <Card variant="elevated" className="mb-8">
          <JoinCode code={game.gameCode} gameUrl={gameUrl} />
        </Card>

        <Card className="mb-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">
              Players ({game.players.length})
            </h2>
          </div>
          <PlayerList players={game.players} />
        </Card>

        {game.isHost && (
          <Button
            onClick={() => {
              const qs = game.questions.length > 0 ? game.questions : questions;
              if (qs.length > 0) game.startGame(qs);
            }}
            disabled={!canStart}
            className="w-full"
          >
            {canStart
              ? `Start Game (${game.players.length} players)`
              : `Need ${MIN_PLAYERS_TO_START} players to start`}
          </Button>
        )}

        {!game.isHost && (
          <div className="text-center">
            <p className="text-gray-500">Waiting for host to start the game...</p>
          </div>
        )}
      </div>
    </PageLayout>
  );
}

export default GameLobbyPage;
