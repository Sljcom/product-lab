import { Link } from "react-router-dom";
import { useMyDecks } from "@/features/quiz/useDecks";
import PageLayout from "@/components/layout/PageLayout";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Spinner from "@/components/ui/Spinner";
import { timeAgo, pluralize } from "@/lib/utils";

function DashboardPage() {
  const { data: decks = [], isLoading } = useMyDecks();

  return (
    <PageLayout>
      <div className="mx-auto max-w-5xl px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-500">Welcome back!</p>
          </div>
          <Link to="/create">
            <Button>Create Quiz</Button>
          </Link>
        </div>

        <section className="mb-10">
          <h2 className="mb-4 text-xl font-semibold text-gray-900">
            My Quiz Decks
          </h2>
          {isLoading ? (
            <div className="flex justify-center py-12">
              <Spinner />
            </div>
          ) : decks.length === 0 ? (
            <Card className="text-center">
              <p className="mb-4 text-gray-500">
                You haven&apos;t created any quizzes yet.
              </p>
              <Link to="/create">
                <Button>Create Your First Quiz</Button>
              </Link>
            </Card>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {decks.map((deck) => (
                <Card key={deck.id} className="flex flex-col gap-3">
                  <div className="flex items-start justify-between">
                    <h3 className="font-semibold text-gray-900">{deck.title}</h3>
                    {deck.is_public && <Badge label="Public" color="green" />}
                  </div>
                  {deck.description && (
                    <p className="text-sm text-gray-500 line-clamp-2">
                      {deck.description}
                    </p>
                  )}
                  <div className="flex items-center gap-3 text-sm text-gray-400">
                    <span>
                      {deck.question_count}{" "}
                      {pluralize(deck.question_count, "question")}
                    </span>
                    {deck.category && <Badge label={deck.category} />}
                  </div>
                  <p className="text-xs text-gray-400">
                    Updated {timeAgo(deck.updated_at)}
                  </p>
                  <div className="mt-auto flex gap-2 pt-2">
                    <Link to={`/game/setup/${deck.id}`} className="flex-1">
                      <Button size="sm" className="w-full">
                        Play
                      </Button>
                    </Link>
                    <Link to={`/edit/${deck.id}`} className="flex-1">
                      <Button variant="secondary" size="sm" className="w-full">
                        Edit
                      </Button>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </section>
      </div>
    </PageLayout>
  );
}

export default DashboardPage;
