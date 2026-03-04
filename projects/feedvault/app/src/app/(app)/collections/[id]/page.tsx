import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, FolderOpen } from "lucide-react";

interface CollectionPageProps {
  params: Promise<{ id: string }>;
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: collection } = await supabase
    .from("collections")
    .select("id, name, description")
    .eq("id", id)
    .eq("user_id", user!.id)
    .single();

  if (!collection) notFound();

  const { data: items } = await supabase
    .from("collection_items")
    .select("id, position, article:articles(id, title, url, summary), bookmark:bookmarks(id, title, url, description)")
    .eq("collection_id", id)
    .order("position");

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="mb-6">
        <Link href="/collections" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Collections
        </Link>
      </div>

      <div className="flex items-start gap-3 mb-8">
        <div className="h-10 w-10 rounded-lg bg-indigo-100 flex items-center justify-center shrink-0">
          <FolderOpen className="h-5 w-5 text-indigo-600" aria-hidden="true" />
        </div>
        <div>
          <h1 className="text-xl font-semibold text-gray-900">{collection.name}</h1>
          {collection.description && (
            <p className="text-sm text-gray-500 mt-1">{collection.description}</p>
          )}
        </div>
      </div>

      {(!items || items.length === 0) && (
        <div className="text-center py-16 text-gray-500">
          <p className="text-sm">This collection is empty. Add articles and bookmarks from their detail pages.</p>
        </div>
      )}

      {items && items.length > 0 && (
        <div className="space-y-px">
          {items.map((item) => {
            const article = Array.isArray(item.article) ? item.article[0] : item.article;
            const bookmark = Array.isArray(item.bookmark) ? item.bookmark[0] : item.bookmark;
            const content = article ?? bookmark;
            if (!content) return null;
            return (
              <Link
                key={item.id}
                href={article ? `/article/${article.id}` : content.url}
                {...(!article ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group block rounded-lg p-4 hover:bg-white hover:shadow-sm border border-transparent hover:border-gray-200 transition-all"
              >
                <h3 className="font-medium text-gray-900 group-hover:text-indigo-700 text-sm line-clamp-2">
                  {content.title}
                </h3>
                {(article?.summary ?? bookmark?.description) && (
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                    {article?.summary ?? bookmark?.description}
                  </p>
                )}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
