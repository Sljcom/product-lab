import { useNavigate, Link } from "react-router-dom";
import { useGame } from "./useGame";
import PageLayout from "@/components/layout/PageLayout";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Leaderboard from "./Leaderboard";
import ResultsShare from "./ResultsShare";
import { useAuth } from "@/features/auth/useAuth";
import { formatScore, formatAccuracy } from "@/lib/utils";

function GameResultsPage() {
  const navigate = useNavigate();
  const game = useGame();
  const { user } = useAuth();

  const sorted = [...game.players].sort((a, b) => b.score - a.score);
  const podium = sorted.slice(0, 3);
  const currentPlayer = game.players.find((p) => p.id === game.playerId);
  const rank = sorted.findIndex((p) => p.id === game.playerId) + 1;
  const medals = ["🥇", "🥈", "🥉"];

  return (
    <PageLayout>
      <div className="mx-auto max-w-2xl px-4 py-8">
        <h1 className="mb-8 text-center text-3xl font-bold text-gray-900">
          Game Over!
        </h1>

        {podium.length > 0 && (
          <div className="mb-8 flex items-end justify-center gap-4">
            {podium.map((player, i) => (
              <div
                key={player.id}
                className="flex flex-col items-center gap-2"
              >
                <span className="text-4xl">{medals[i]}</span>
                <div className="rounded-xl bg-white px-6 py-4 text-center shadow-md">
                  <p className="font-bold text-gray-900">{player.displayName}</p>
                  <p className="text-lg font-semibold text-violet-600">
                    {formatScore(player.score)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {currentPlayer && (
          <Card className="mb-6 text-center">
            <p className="text-gray-500">Your Result</p>
            <p className="text-3xl font-bold text-gray-900">
              #{rank} — {formatScore(currentPlayer.score)} points
            </p>
            <p className="text-sm text-gray-400">
              {currentPlayer.correctCount} correct —{" "}
              {formatAccuracy(
                currentPlayer.correctCount,
                game.questions.length
              )}
            </p>
          </Card>
        )}

        <Card className="mb-6">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">
            Full Rankings
          </h2>
          <Leaderboard
            players={game.players}
            currentPlayerId={game.playerId}
          />
        </Card>

        {currentPlayer && rank > 0 && (
          <div className="mb-6">
            <ResultsShare
              rank={rank}
              totalPlayers={game.players.length}
              score={currentPlayer.score}
              correctCount={currentPlayer.correctCount}
              totalQuestions={game.questions.length}
              gameCode={game.gameCode}
            />
          </div>
        )}

        <div className="flex flex-col gap-3">
          {game.isHost && (
            <Button onClick={() => navigate(`/game/setup/${game.gameId}`)}>
              Play Again
            </Button>
          )}
          <Button variant="secondary" onClick={() => navigate("/dashboard")}>
            Back to Dashboard
          </Button>
          {!user && (
            <Card className="mt-4 text-center">
              <p className="mb-2 text-gray-600">
                Want to save your stats and track your wins?
              </p>
              <Link to="/signup">
                <Button variant="ghost">Create a Free Account</Button>
              </Link>
            </Card>
          )}
        </div>
      </div>
    </PageLayout>
  );
}

export default GameResultsPage;
