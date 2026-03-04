import { createClient } from "@/lib/supabase/server";
import { Rss, Plus } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import EmptyFeed from "@/components/illustrations/EmptyFeed";

export default async function FeedPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: articles } = await supabase
    .from("articles")
    .select("id, title, url, summary, published_at, is_read, feed:feeds(title, favicon_url)")
    .eq("user_id", user!.id)
    .eq("is_read", false)
    .order("published_at", { ascending: false })
    .limit(50);

  const { data: feeds } = await supabase
    .from("feeds")
    .select("id, title, favicon_url, folder")
    .eq("user_id", user!.id)
    .order("title");

  const hasFeed = (feeds?.length ?? 0) > 0;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Rss className="h-5 w-5 text-indigo-600" aria-hidden="true" />
          <h1 className="text-xl font-semibold text-gray-900">Feed</h1>
          {articles && articles.length > 0 && (
            <span className="text-sm text-gray-500">({articles.length} unread)</span>
          )}
        </div>
        <Link href="/feed/add">
          <Button variant="primary" size="sm" leftIcon={<Plus className="h-4 w-4" />}>
            Add Feed
          </Button>
        </Link>
      </div>

      {/* No feeds state */}
      {!hasFeed && (
        <div className="text-center py-20">
          <div className="flex justify-center mb-4 text-gray-300">
            <EmptyFeed />
          </div>
          <h2 className="text-lg font-medium text-gray-900 mb-2">No feeds yet</h2>
          <p className="text-sm text-gray-500 mb-6 max-w-sm mx-auto">
            Subscribe to RSS feeds from your favorite blogs, news sites, and creators.
          </p>
          <Link href="/feed/add">
            <Button variant="primary">Add your first feed</Button>
          </Link>
        </div>
      )}

      {/* Articles list */}
      {hasFeed && articles && articles.length === 0 && (
        <div className="text-center py-16 text-gray-500">
          <p className="text-sm">All caught up! Check back later for new articles.</p>
        </div>
      )}

      {articles && articles.length > 0 && (
        <div className="space-y-px">
          {articles.map((article) => {
            const feed = Array.isArray(article.feed) ? article.feed[0] : article.feed;
            return (
              <Link
                key={article.id}
                href={`/article/${article.id}`}
                className="group flex gap-4 rounded-lg p-4 hover:bg-white hover:shadow-sm border border-transparent hover:border-gray-200 transition-all"
              >
                {/* Feed favicon */}
                <div className="h-8 w-8 rounded shrink-0 bg-gray-100 flex items-center justify-center mt-0.5">
                  {feed?.favicon_url ? (
                    <img src={feed.favicon_url} alt="" className="h-5 w-5 object-contain" />
                  ) : (
                    <Rss className="h-4 w-4 text-gray-400" aria-hidden="true" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-400 mb-1">{feed?.title}</p>
                  <h3 className="font-medium text-gray-900 group-hover:text-indigo-700 line-clamp-2 text-sm leading-snug">
                    {article.title}
                  </h3>
                  {article.summary && (
                    <p className="text-xs text-gray-500 mt-1 line-clamp-2">{article.summary}</p>
                  )}
                  {article.published_at && (
                    <p className="text-xs text-gray-400 mt-1">
                      {new Date(article.published_at).toLocaleDateString()}
                    </p>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
