import { createClient } from "@/lib/supabase/server";
import { Clock } from "lucide-react";
import Link from "next/link";
import EmptyReadLater from "@/components/illustrations/EmptyReadLater";
import { ProgressBar } from "@/components/ui/ProgressBar";

export default async function ReadLaterPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: articles } = await supabase
    .from("articles")
    .select("id, title, url, summary, published_at, reading_progress, feed:feeds(title)")
    .eq("user_id", user!.id)
    .eq("is_read_later", true)
    .order("created_at", { ascending: false });

  const { data: bookmarks } = await supabase
    .from("bookmarks")
    .select("id, title, url, description, reading_progress, created_at")
    .eq("user_id", user!.id)
    .eq("is_read_later", true)
    .order("created_at", { ascending: false });

  const total = (articles?.length ?? 0) + (bookmarks?.length ?? 0);

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="flex items-center gap-2 mb-6">
        <Clock className="h-5 w-5 text-emerald-600" aria-hidden="true" />
        <h1 className="text-xl font-semibold text-gray-900">Read Later</h1>
        {total > 0 && <span className="text-sm text-gray-500">({total} items)</span>}
      </div>

      {total === 0 && (
        <div className="text-center py-20">
          <div className="flex justify-center mb-4 text-gray-300">
            <EmptyReadLater />
          </div>
          <h2 className="text-lg font-medium text-gray-900 mb-2">Your reading queue is empty</h2>
          <p className="text-sm text-gray-500 max-w-sm mx-auto">
            Save articles and bookmarks to read later by clicking the clock icon.
          </p>
        </div>
      )}

      {total > 0 && (
        <div className="space-y-px">
          {articles?.map((article) => {
            const feed = Array.isArray(article.feed) ? article.feed[0] : article.feed;
            return (
              <Link
                key={`article-${article.id}`}
                href={`/article/${article.id}`}
                className="group flex gap-3 rounded-lg p-4 hover:bg-white hover:shadow-sm border border-transparent hover:border-gray-200 transition-all"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-400 mb-1">{feed?.title}</p>
                  <h3 className="font-medium text-gray-900 group-hover:text-indigo-700 text-sm line-clamp-2">
                    {article.title}
                  </h3>
                  {article.reading_progress > 0 && (
                    <div className="mt-2">
                      <ProgressBar value={article.reading_progress * 100} />
                    </div>
                  )}
                </div>
              </Link>
            );
          })}
          {bookmarks?.map((bookmark) => (
            <a
              key={`bookmark-${bookmark.id}`}
              href={bookmark.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex gap-3 rounded-lg p-4 hover:bg-white hover:shadow-sm border border-transparent hover:border-gray-200 transition-all"
            >
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-gray-900 group-hover:text-indigo-700 text-sm line-clamp-2">
                  {bookmark.title}
                </h3>
                {bookmark.reading_progress > 0 && (
                  <div className="mt-2">
                    <ProgressBar value={bookmark.reading_progress * 100} />
                  </div>
                )}
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
