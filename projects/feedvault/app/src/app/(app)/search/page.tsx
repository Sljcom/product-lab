"use client";

import { useState, useTransition } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/Input";
import EmptySearch from "@/components/illustrations/EmptySearch";
import { SkeletonLine } from "@/components/ui/Skeleton";
import Link from "next/link";

interface SearchResult {
  id: string;
  type: "article" | "bookmark";
  title: string;
  url: string;
  summary?: string;
}

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [searched, setSearched] = useState(false);
  const [isPending, startTransition] = useTransition();

  async function handleSearch(q: string) {
    setQuery(q);
    if (q.trim().length < 2) {
      setResults([]);
      setSearched(false);
      return;
    }
    startTransition(async () => {
      const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
      if (res.ok) {
        const data = await res.json() as { data: SearchResult[] };
        setResults(data.data);
        setSearched(true);
      }
    });
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <div className="flex items-center gap-2 mb-6">
        <Search className="h-5 w-5 text-gray-400" aria-hidden="true" />
        <h1 className="text-xl font-semibold text-gray-900">Search</h1>
      </div>

      <div className="mb-6">
        <Input
          placeholder="Search articles and bookmarks..."
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          autoFocus
        />
      </div>

      {/* Loading skeletons */}
      {isPending && (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="space-y-2 p-4 rounded-lg bg-white border border-gray-200">
              <SkeletonLine h="h-4" w="w-3/4" />
              <SkeletonLine h="h-3" w="w-full" />
              <SkeletonLine h="h-3" w="w-1/2" />
            </div>
          ))}
        </div>
      )}

      {/* Empty search state */}
      {!isPending && !searched && (
        <div className="text-center py-16">
          <div className="flex justify-center mb-4 text-gray-200">
            <EmptySearch />
          </div>
          <p className="text-sm text-gray-500">Search across your articles and bookmarks</p>
        </div>
      )}

      {/* No results */}
      {!isPending && searched && results.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-sm">No results for &quot;{query}&quot;</p>
        </div>
      )}

      {/* Results */}
      {!isPending && results.length > 0 && (
        <div className="space-y-px">
          <p className="text-xs text-gray-400 mb-3">{results.length} results</p>
          {results.map((result) => (
            <Link
              key={`${result.type}-${result.id}`}
              href={result.type === "article" ? `/article/${result.id}` : result.url}
              {...(result.type === "bookmark" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group block rounded-lg p-4 hover:bg-white hover:shadow-sm border border-transparent hover:border-gray-200 transition-all"
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs text-gray-400 capitalize">{result.type}</span>
              </div>
              <h3 className="font-medium text-gray-900 group-hover:text-indigo-700 text-sm line-clamp-2">
                {result.title}
              </h3>
              {result.summary && (
                <p className="text-xs text-gray-500 mt-1 line-clamp-2">{result.summary}</p>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
