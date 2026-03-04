import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import PageLayout from "@/components/layout/PageLayout";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Badge from "@/components/ui/Badge";
import Spinner from "@/components/ui/Spinner";
import { pluralize } from "@/lib/utils";
import { CATEGORIES } from "@/lib/constants";
import type { Deck } from "@/types/database";

function BrowsePage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const { data: decks = [], isLoading } = useQuery({
    queryKey: ["decks", "public", search, selectedCategory],
    queryFn: async () => {
      let query = supabase
        .from("decks")
        .select("*")
        .eq("is_public", true)
        .order("created_at", { ascending: false })
        .limit(50);

      if (search.trim()) {
        query = query.ilike("title", `%${search.trim()}%`);
      }
      if (selectedCategory) {
        query = query.eq("category", selectedCategory);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data as Deck[];
    },
  });

  return (
    <PageLayout>
      <div className="mx-auto max-w-5xl px-4 py-8">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">Browse Quizzes</h1>
        <p className="mb-8 text-gray-500">
          Discover community-created quiz decks
        </p>

        <div className="mb-6 flex flex-col gap-4 sm:flex-row">
          <div className="flex-1">
            <Input
              placeholder="Search quizzes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory(null)}
            className={
              !selectedCategory
                ? "rounded-full bg-violet-600 px-3 py-1 text-sm font-medium text-white"
                : "rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-600 hover:bg-gray-200"
            }
          >
            All
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={
                selectedCategory === cat
                  ? "rounded-full bg-violet-600 px-3 py-1 text-sm font-medium text-white"
                  : "rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-600 hover:bg-gray-200"
              }
            >
              {cat}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <Spinner />
          </div>
        ) : decks.length === 0 ? (
          <Card className="text-center">
            <p className="text-gray-500">
              No quizzes found. Try a different search or category.
            </p>
          </Card>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {decks.map((deck) => (
              <Link key={deck.id} to={`/quiz/${deck.id}`} className="block">
                <Card className="flex h-full flex-col gap-2 transition-shadow hover:shadow-md">
                  <h3 className="font-semibold text-gray-900">{deck.title}</h3>
                  {deck.description && (
                    <p className="text-sm text-gray-500 line-clamp-2">
                      {deck.description}
                    </p>
                  )}
                  <div className="mt-auto flex items-center gap-2 pt-2 text-sm text-gray-400">
                    <span>
                      {deck.question_count}{" "}
                      {pluralize(deck.question_count, "question")}
                    </span>
                    {deck.category && <Badge label={deck.category} />}
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </PageLayout>
  );
}

export default BrowsePage;
