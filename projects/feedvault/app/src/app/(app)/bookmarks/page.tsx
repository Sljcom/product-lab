import { createClient } from "@/lib/supabase/server";
import { Bookmark, Plus } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import EmptyBookmarks from "@/components/illustrations/EmptyBookmarks";

export default async function BookmarksPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: bookmarks } = await supabase
    .from("bookmarks")
    .select("id, title, url, description, favicon_url, created_at")
    .eq("user_id", user!.id)
    .order("created_at", { ascending: false })
    .limit(50);

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Bookmark className="h-5 w-5 text-amber-600" aria-hidden="true" />
          <h1 className="text-xl font-semibold text-gray-900">Bookmarks</h1>
          {bookmarks && bookmarks.length > 0 && (
            <span className="text-sm text-gray-500">({bookmarks.length})</span>
          )}
        </div>
        <Link href="/bookmarks/add">
          <Button variant="primary" size="sm" leftIcon={<Plus className="h-4 w-4" />}>
            Add Bookmark
          </Button>
        </Link>
      </div>

      {(!bookmarks || bookmarks.length === 0) && (
        <div className="text-center py-20">
          <div className="flex justify-center mb-4 text-gray-300">
            <EmptyBookmarks />
          </div>
          <h2 className="text-lg font-medium text-gray-900 mb-2">No bookmarks yet</h2>
          <p className="text-sm text-gray-500 mb-6 max-w-sm mx-auto">
            Save links from anywhere on the web. Or import your Pocket library.
          </p>
          <Link href="/bookmarks/add">
            <Button variant="primary">Save your first bookmark</Button>
          </Link>
        </div>
      )}

      {bookmarks && bookmarks.length > 0 && (
        <div className="space-y-px">
          {bookmarks.map((bookmark) => (
            <a
              key={bookmark.id}
              href={bookmark.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex gap-3 rounded-lg p-4 hover:bg-white hover:shadow-sm border border-transparent hover:border-gray-200 transition-all"
            >
              <div className="h-8 w-8 rounded shrink-0 bg-gray-100 flex items-center justify-center mt-0.5">
                {bookmark.favicon_url ? (
                  <img src={bookmark.favicon_url} alt="" className="h-5 w-5 object-contain" />
                ) : (
                  <Bookmark className="h-4 w-4 text-gray-400" aria-hidden="true" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-gray-900 group-hover:text-indigo-700 text-sm line-clamp-2">
                  {bookmark.title}
                </h3>
                {bookmark.description && (
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">{bookmark.description}</p>
                )}
                <p className="text-xs text-gray-400 mt-1 truncate">{bookmark.url}</p>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
