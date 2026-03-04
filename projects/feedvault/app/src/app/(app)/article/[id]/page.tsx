import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ArticleActions from "./ArticleActions";

interface ArticlePageProps {
  params: Promise<{ id: string }>;
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: article } = await supabase
    .from("articles")
    .select("*, feed:feeds(title, url)")
    .eq("id", id)
    .eq("user_id", user!.id)
    .single();

  if (!article) notFound();

  // Mark as read
  await supabase.from("articles").update({ is_read: true }).eq("id", id);

  const feed = Array.isArray(article.feed) ? article.feed[0] : article.feed;

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* Back */}
      <div className="mb-6">
        <Link href="/feed" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Feed
        </Link>
      </div>

      {/* Article header */}
      <div className="mb-8">
        {feed && (
          <p className="text-sm text-indigo-600 font-medium mb-2">{feed.title}</p>
        )}
        <h1 className="text-2xl font-bold text-gray-900 leading-tight mb-4">
          {article.title}
        </h1>
        <div className="flex items-center gap-4 text-xs text-gray-400">
          {article.author && <span>By {article.author}</span>}
          {article.published_at && (
            <span>{new Date(article.published_at).toLocaleDateString()}</span>
          )}
        </div>
        <ArticleActions
          id={id}
          url={article.url}
          isReadLater={article.is_read_later}
          isBookmarked={article.is_bookmarked}
        />
      </div>

      {/* Article content */}
      {article.content ? (
        <div
          className="article-content"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />
      ) : article.summary ? (
        <div className="article-content">
          <p>{article.summary}</p>
          <div className="mt-8 p-4 rounded-xl bg-gray-50 border border-gray-200">
            <p className="text-sm text-gray-600">
              Full content not available.{" "}
              <a href={article.url} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">
                Read on the original site
              </a>
            </p>
          </div>
        </div>
      ) : (
        <div className="text-center py-12 text-gray-500">
          <p className="text-sm">No content available. <a href={article.url} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">Read on the original site</a></p>
        </div>
      )}
    </div>
  );
}
