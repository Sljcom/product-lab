import { createClient } from "@/lib/supabase/server";
import { FolderOpen, Plus } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import EmptyCollections from "@/components/illustrations/EmptyCollections";

export default async function CollectionsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: collections } = await supabase
    .from("collections")
    .select("id, name, description, position")
    .eq("user_id", user!.id)
    .order("position");

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <FolderOpen className="h-5 w-5 text-indigo-600" aria-hidden="true" />
          <h1 className="text-xl font-semibold text-gray-900">Collections</h1>
        </div>
        <Link href="/collections/new">
          <Button variant="primary" size="sm" leftIcon={<Plus className="h-4 w-4" />}>
            New Collection
          </Button>
        </Link>
      </div>

      {(!collections || collections.length === 0) && (
        <div className="text-center py-20">
          <div className="flex justify-center mb-4 text-gray-300">
            <EmptyCollections />
          </div>
          <h2 className="text-lg font-medium text-gray-900 mb-2">No collections yet</h2>
          <p className="text-sm text-gray-500 mb-6 max-w-sm mx-auto">
            Organize articles and bookmarks into curated collections.
          </p>
          <Link href="/collections/new">
            <Button variant="primary">Create collection</Button>
          </Link>
        </div>
      )}

      {collections && collections.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {collections.map((collection) => (
            <Link
              key={collection.id}
              href={`/collections/${collection.id}`}
              className="group rounded-xl border border-gray-200 bg-white p-5 hover:border-indigo-200 hover:shadow-sm transition-all"
            >
              <div className="h-10 w-10 rounded-lg bg-indigo-100 flex items-center justify-center mb-3">
                <FolderOpen className="h-5 w-5 text-indigo-600" aria-hidden="true" />
              </div>
              <h3 className="font-medium text-gray-900 group-hover:text-indigo-700 mb-1">
                {collection.name}
              </h3>
              {collection.description && (
                <p className="text-xs text-gray-500 line-clamp-2">{collection.description}</p>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
