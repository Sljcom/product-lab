import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDeck, useDeckQuestions } from "@/features/quiz/useDecks";
import { useGame } from "./useGame";
import PageLayout from "@/components/layout/PageLayout";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Spinner from "@/components/ui/Spinner";
import { TIME_LIMITS, DEFAULT_TIME_LIMIT, MAX_PLAYERS_DEFAULT } from "@/lib/constants";
import type { GameSettings } from "@/types/database";

function GameSetupPage() {
  const { deckId } = useParams<{ deckId: string }>();
  const navigate = useNavigate();
  const { data: deck, isLoading: deckLoading } = useDeck(deckId);
  const { data: questions = [], isLoading: questionsLoading } = useDeckQuestions(deckId);
  const { createGame } = useGame();

  const [timeLimit, setTimeLimit] = useState(DEFAULT_TIME_LIMIT);
  const [showAnswers, setShowAnswers] = useState(true);
  const [teamMode, setTeamMode] = useState(false);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (deckLoading || questionsLoading) {
    return (
      <PageLayout>
        <div className="flex min-h-[60vh] items-center justify-center">
          <Spinner size="lg" />
        </div>
      </PageLayout>
    );
  }

  if (!deck || questions.length === 0) {
    return (
      <PageLayout>
        <div className="py-20 text-center text-gray-500">
          {!deck ? "Deck not found." : "This deck has no questions yet."}
        </div>
      </PageLayout>
    );
  }

  async function handleStart() {
    if (!deckId) return;
    setCreating(true);
    try {
      const settings: GameSettings = {
        time_limit: timeLimit,
        show_answers: showAnswers,
        scoring_mode: teamMode ? "team" : "individual",
        shuffle_questions: false,
        max_players: MAX_PLAYERS_DEFAULT,
      };
      const game = await createGame(deckId, settings);
      navigate(`/game/${game.id}/lobby`);
    } catch (err) {
      setCreating(false);
      setError(err instanceof Error ? err.message : "Failed to create game. Please try again.");
    }
  }

  return (
    <PageLayout>
      <div className="mx-auto max-w-lg px-4 py-8">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">Game Setup</h1>
        <p className="mb-8 text-gray-500">
          {deck.title} — {questions.length} questions
        </p>

        <Card className="flex flex-col gap-6">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Time per Question
            </label>
            <div className="flex gap-2">
              {TIME_LIMITS.map((t) => (
                <button
                  key={t}
                  onClick={() => setTimeLimit(t)}
                  className={
                    timeLimit === t
                      ? "rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white"
                      : "rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50"
                  }
                >
                  {t}s
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-700">Show Correct Answers</p>
              <p className="text-sm text-gray-400">After each question</p>
            </div>
            <button
              onClick={() => setShowAnswers(!showAnswers)}
              role="switch"
              aria-checked={showAnswers}
              aria-label="Show correct answers after each question"
              className={
                showAnswers
                  ? "h-7 w-12 rounded-full bg-violet-600 p-0.5 transition-colors"
                  : "h-7 w-12 rounded-full bg-gray-300 p-0.5 transition-colors"
              }
            >
              <div
                className={
                  showAnswers
                    ? "h-6 w-6 translate-x-5 rounded-full bg-white transition-transform"
                    : "h-6 w-6 translate-x-0 rounded-full bg-white transition-transform"
                }
              />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-700">Team Mode</p>
              <p className="text-sm text-gray-400">Group players into teams</p>
            </div>
            <button
              onClick={() => setTeamMode(!teamMode)}
              role="switch"
              aria-checked={teamMode}
              aria-label="Enable team mode"
              className={
                teamMode
                  ? "h-7 w-12 rounded-full bg-violet-600 p-0.5 transition-colors"
                  : "h-7 w-12 rounded-full bg-gray-300 p-0.5 transition-colors"
              }
            >
              <div
                className={
                  teamMode
                    ? "h-6 w-6 translate-x-5 rounded-full bg-white transition-transform"
                    : "h-6 w-6 translate-x-0 rounded-full bg-white transition-transform"
                }
              />
            </button>
          </div>

          {error && (
            <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <Button onClick={handleStart} loading={creating} className="mt-2 w-full">
            Create Game Lobby
          </Button>
        </Card>
      </div>
    </PageLayout>
  );
}

export default GameSetupPage;
