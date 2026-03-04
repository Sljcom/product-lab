import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import PageLayout from "@/components/layout/PageLayout";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Spinner from "@/components/ui/Spinner";
import { pluralize, timeAgo } from "@/lib/utils";
import { useAuth } from "@/features/auth/useAuth";
import type { Deck, Question, Profile } from "@/types/database";

function QuizDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();

  const { data: deck, isLoading: loadingDeck } = useQuery({
    queryKey: ["deck", id],
    queryFn: async () => {
      if (!id) return null;
      const { data, error } = await supabase
        .from("decks")
        .select("*")
        .eq("id", id)
        .single();
      if (error) throw error;
      return data as Deck;
    },
    enabled: !!id,
  });

  const { data: questions = [], isLoading: loadingQuestions } = useQuery({
    queryKey: ["questions", id],
    queryFn: async () => {
      if (!id) return [];
      const { data, error } = await supabase
        .from("questions")
        .select("*")
        .eq("deck_id", id)
        .order("sort_order", { ascending: true });
      if (error) throw error;
      return data as Question[];
    },
    enabled: !!id,
  });

  const { data: creator } = useQuery({
    queryKey: ["profile", deck?.owner_id],
    queryFn: async () => {
      if (!deck?.owner_id) return null;
      const { data, error } = await supabase
        .from("profiles")
        .select("display_name, avatar_url")
        .eq("id", deck.owner_id)
        .single();
      if (error) return null;
      return data as Pick<Profile, "display_name" | "avatar_url">;
    },
    enabled: !!deck?.owner_id,
  });

  const isLoading = loadingDeck || loadingQuestions;
  const isOwner = user?.id === deck?.owner_id;

  if (isLoading) {
    return (
      <PageLayout>
        <div className="flex min-h-[60vh] items-center justify-center">
          <Spinner size="lg" />
        </div>
      </PageLayout>
    );
  }

  if (!deck) {
    return (
      <PageLayout>
        <div className="mx-auto max-w-2xl px-4 py-16 text-center">
          <h1 className="mb-4 text-2xl font-bold text-gray-900">
            Quiz Not Found
          </h1>
          <p className="mb-6 text-gray-500">
            This quiz may have been deleted or set to private.
          </p>
          <Link to="/browse">
            <Button variant="secondary">Browse Quizzes</Button>
          </Link>
        </div>
      </PageLayout>
    );
  }

  const difficultyBreakdown = {
    easy: questions.filter((q) => q.difficulty === "easy").length,
    medium: questions.filter((q) => q.difficulty === "medium").length,
    hard: questions.filter((q) => q.difficulty === "hard").length,
  };

  return (
    <PageLayout>
      <div className="mx-auto max-w-3xl px-4 py-8">
        <div className="mb-6">
          <Link
            to="/browse"
            className="text-sm text-violet-600 hover:text-violet-700"
          >
            &larr; Back to Browse
          </Link>
        </div>

        <div className="mb-8">
          <div className="mb-3 flex items-start justify-between">
            <h1 className="text-3xl font-bold text-gray-900">{deck.title}</h1>
            {deck.category && <Badge label={deck.category} />}
          </div>
          {deck.description && (
            <p className="mb-4 text-gray-600">{deck.description}</p>
          )}
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span>
              {deck.question_count} {pluralize(deck.question_count, "question")}
            </span>
            {creator && <span>by {creator.display_name}</span>}
            <span>Updated {timeAgo(deck.updated_at)}</span>
          </div>
        </div>

        <Card className="mb-6">
          <h2 className="mb-3 text-lg font-semibold text-gray-900">
            Difficulty Breakdown
          </h2>
          <div className="flex gap-6">
            <div className="text-center">
              <p className="text-xl font-bold text-green-600">
                {difficultyBreakdown.easy}
              </p>
              <p className="text-xs text-gray-500">Easy</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold text-yellow-600">
                {difficultyBreakdown.medium}
              </p>
              <p className="text-xs text-gray-500">Medium</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold text-red-600">
                {difficultyBreakdown.hard}
              </p>
              <p className="text-xs text-gray-500">Hard</p>
            </div>
          </div>
        </Card>

        <Card className="mb-8">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">
            Question Preview
          </h2>
          {questions.length === 0 ? (
            <p className="text-gray-500">No questions in this quiz yet.</p>
          ) : (
            <div className="flex flex-col gap-3">
              {questions.slice(0, 5).map((q, idx) => (
                <div
                  key={q.id}
                  className="rounded-lg border border-gray-100 bg-gray-50 px-4 py-3"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-100 text-xs font-bold text-violet-700">
                      {idx + 1}
                    </span>
                    <div>
                      <p className="font-medium text-gray-800">
                        {q.question_text}
                      </p>
                      <div className="mt-1 flex gap-2">
                        <Badge
                          label={q.difficulty}
                          color={
                            q.difficulty === "easy"
                              ? "green"
                              : q.difficulty === "hard"
                                ? "red"
                                : "yellow"
                          }
                        />
                        <span className="text-xs text-gray-400">
                          {q.time_limit}s
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              {questions.length > 5 && (
                <p className="text-center text-sm text-gray-400">
                  + {questions.length - 5} more{" "}
                  {pluralize(questions.length - 5, "question")}
                </p>
              )}
            </div>
          )}
        </Card>

        <div className="flex gap-3">
          {user ? (
            <>
              <Link to={`/game/setup/${deck.id}`} className="flex-1">
                <Button className="w-full">Host a Game</Button>
              </Link>
              {isOwner && (
                <Link to={`/edit/${deck.id}`}>
                  <Button variant="secondary">Edit Quiz</Button>
                </Link>
              )}
            </>
          ) : (
            <div className="flex flex-1 flex-col gap-3">
              <Link to={`/signin?redirect=/quiz/${deck.id}`}>
                <Button className="w-full">Sign In to Host</Button>
              </Link>
              <p className="text-center text-sm text-gray-400">
                Sign in to host a game with this quiz
              </p>
            </div>
          )}
        </div>
      </div>
    </PageLayout>
  );
}

export default QuizDetailPage;
