import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useGame } from "./useGame";
import QuestionDisplay from "./QuestionDisplay";
import Leaderboard from "./Leaderboard";
import AnswerFeedback from "./AnswerFeedback";
import { LEADERBOARD_DISPLAY_COUNT } from "@/lib/constants";
import { calculatePoints } from "@/lib/utils";
import Spinner from "@/components/ui/Spinner";

function GamePlayPage() {
  const { gameId } = useParams<{ gameId: string }>();
  const navigate = useNavigate();
  const game = useGame();

  useEffect(() => {
    if (game.phase === "finished") {
      navigate(`/game/${gameId}/results`, { replace: true });
    }
  }, [game.phase, gameId, navigate]);

  if (!game.currentQuestion) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-900">
        <Spinner size="lg" className="text-white" />
      </div>
    );
  }

  const currentPlayer = game.players.find((p) => p.id === game.playerId);
  const pointsEarned = game.answerSubmitted && game.selectedAnswer !== null
    ? calculatePoints(
        game.selectedAnswer === game.currentQuestion.correct_index,
        0,
        game.currentQuestion.time_limit,
        currentPlayer?.streak ?? 0
      )
    : 0;

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-violet-900 to-gray-900 text-white">
      <div className="mx-auto w-full max-w-3xl flex-1 px-4 py-6">
        {game.phase === "playing" && (
          <QuestionDisplay
            question={game.currentQuestion}
            questionIndex={game.currentQuestionIndex}
            totalQuestions={game.questions.length}
            timeRemaining={game.timeRemaining}
            timeLimit={game.currentQuestion.time_limit || game.timeLimit}
            selectedAnswer={game.selectedAnswer}
            answerSubmitted={game.answerSubmitted}
            showCorrectAnswer={false}
            onSelectAnswer={(i) => game.submitAnswer(i)}
          />
        )}

        {game.phase === "answer_reveal" && (
          <div className="flex flex-col items-center gap-6">
            <AnswerFeedback
              isCorrect={game.selectedAnswer === game.currentQuestion.correct_index}
              pointsAwarded={pointsEarned}
              streak={currentPlayer?.streak ?? 0}
            />
            <QuestionDisplay
              question={game.currentQuestion}
              questionIndex={game.currentQuestionIndex}
              totalQuestions={game.questions.length}
              timeRemaining={0}
              timeLimit={game.currentQuestion.time_limit || game.timeLimit}
              selectedAnswer={game.selectedAnswer}
              answerSubmitted={true}
              showCorrectAnswer={game.showAnswers}
              onSelectAnswer={() => {}}
            />
          </div>
        )}

        {game.phase === "leaderboard" && (
          <div className="flex flex-col items-center gap-6">
            <h2 className="text-2xl font-bold">Leaderboard</h2>
            <div className="w-full max-w-md">
              <Leaderboard
                players={game.players}
                currentPlayerId={game.playerId}
                maxDisplay={LEADERBOARD_DISPLAY_COUNT}
              />
            </div>
          </div>
        )}
      </div>

      <div className="border-t border-white/10 bg-black/20 px-4 py-3">
        <div className="mx-auto flex max-w-3xl items-center justify-between text-sm">
          <span className="text-white/60">
            Score: <span className="font-bold text-white">{currentPlayer?.score ?? 0}</span>
          </span>
          <span className="text-white/60">
            {game.currentQuestionIndex + 1} / {game.questions.length}
          </span>
        </div>
      </div>
    </div>
  );
}

export default GamePlayPage;
