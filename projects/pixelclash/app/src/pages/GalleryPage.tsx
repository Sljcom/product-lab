import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageTransition } from "@/components/layout/PageTransition";
import { CanvasPreview } from "@/components/canvas/CanvasPreview";
import { Badge } from "@/components/ui/Badge";
import { Skeleton } from "@/components/ui/Skeleton";
import { EmptyGallery } from "@/components/icons/illustrations/EmptyGallery";
import { ThumbsUp } from "lucide-react";
import { formatRelativeTime } from "@/lib/utils";
import { createEmptyGrid } from "@/lib/canvas-utils";
import type { ArtPiece } from "@/types/gallery";

const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "most-voted", label: "Most Voted" },
  { value: "trending", label: "Trending" },
] as const;

export function GalleryPage() {
  const [sort, setSort] = useState<"newest" | "most-voted" | "trending">("newest");

  const { data: artPieces, isLoading } = useQuery<ArtPiece[]>({
    queryKey: ["gallery", sort],
    queryFn: async () => {
      const { data } = await supabase
        .from("gallery_art")
        .select("*")
        .order(sort === "most-voted" ? "votes" : "created_at", { ascending: false })
        .limit(40);
      return (data ?? []) as ArtPiece[];
    },
  });

  const emptyGrid = createEmptyGrid();

  return (
    <AppLayout>
      <PageTransition>
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="font-pixel text-xl text-white">GALLERY</h1>
              <p className="text-ash text-sm font-sans mt-1">
                Community pixel art — vote for your favorites
              </p>
            </div>
            <div className="flex gap-2">
              {SORT_OPTIONS.map(({ value, label }) => (
                <button
                  key={value}
                  onClick={() => setSort(value)}
                  className={`px-3 py-1.5 text-sm rounded-lg font-sans transition-colors ${
                    sort === value
                      ? "bg-cyan/20 text-cyan border border-cyan/30"
                      : "text-fog hover:text-ash hover:bg-slate border border-transparent"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <Skeleton key={i} height="200px" rounded="lg" />
              ))}
            </div>
          ) : !artPieces?.length ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <EmptyGallery className="w-32 h-32" />
              <p className="text-ash font-sans">No art yet — play a match to contribute!</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {artPieces.map((art) => (
                <div
                  key={art.id}
                  className="bg-charcoal border border-dim rounded-xl overflow-hidden hover:border-cyan/30 transition-colors group"
                >
                  <div className="p-3 flex justify-center bg-black/30">
                    <CanvasPreview grid={emptyGrid} size={120} alt={art.prompt_text} />
                  </div>
                  <div className="p-3 space-y-2">
                    <p className="text-white text-sm font-semibold font-sans truncate">
                      {art.prompt_text}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs text-fog font-sans truncate">
                          {art.artist_name}
                        </span>
                        <Badge variant="default" size="sm">
                          {art.artist_rank}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-1 text-ash text-xs">
                        <ThumbsUp size={12} />
                        {art.votes}
                      </div>
                    </div>
                    <p className="text-fog text-xs font-sans">
                      {formatRelativeTime(art.created_at)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </PageTransition>
    </AppLayout>
  );
}
