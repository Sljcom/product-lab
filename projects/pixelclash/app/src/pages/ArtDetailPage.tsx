import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageTransition } from "@/components/layout/PageTransition";
import { CanvasPreview } from "@/components/canvas/CanvasPreview";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { ThumbsUp, ArrowLeft } from "lucide-react";
import { formatRelativeTime } from "@/lib/utils";
import { createEmptyGrid } from "@/lib/canvas-utils";
import type { ArtPiece } from "@/types/gallery";

export function ArtDetailPage() {
  const { artId } = useParams<{ artId: string }>();

  const { data: art, isLoading } = useQuery<ArtPiece | null>({
    queryKey: ["art", artId],
    queryFn: async () => {
      if (!artId) return null;
      const { data } = await supabase
        .from("gallery_art")
        .select("*")
        .eq("id", artId)
        .single();
      return data as ArtPiece | null;
    },
    enabled: !!artId,
  });

  const emptyGrid = createEmptyGrid();

  return (
    <AppLayout>
      <PageTransition>
        <div className="max-w-2xl mx-auto px-4 py-8">
          <Link to="/gallery" className="inline-flex items-center gap-2 text-ash hover:text-white text-sm font-sans mb-6 transition-colors">
            <ArrowLeft size={16} />
            Back to Gallery
          </Link>

          {isLoading ? (
            <div className="space-y-4">
              <Skeleton className="h-64 w-full" rounded="lg" />
              <Skeleton className="h-6 w-1/2" />
              <Skeleton className="h-4 w-1/3" />
            </div>
          ) : !art ? (
            <div className="text-center py-20">
              <p className="font-pixel text-sm text-ash mb-2">404</p>
              <p className="text-fog font-sans">This artwork could not be found.</p>
              <Link to="/gallery" className="mt-4 inline-block">
                <Button variant="secondary" size="sm">Back to Gallery</Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex justify-center bg-charcoal border border-dim rounded-xl p-8">
                <CanvasPreview grid={emptyGrid} size={256} alt={art.prompt_text} />
              </div>

              <div className="space-y-3">
                <h1 className="font-pixel text-lg text-white">{art.prompt_text.toUpperCase()}</h1>
                <div className="flex items-center justify-between text-sm font-sans">
                  <div className="text-ash">
                    By <span className="text-white">{art.artist_name}</span> &bull; {art.artist_rank}
                  </div>
                  <div className="flex items-center gap-1.5 text-ash">
                    <ThumbsUp size={14} />
                    <span>{art.votes} votes</span>
                  </div>
                </div>
                <p className="text-fog text-xs font-sans">{formatRelativeTime(art.created_at)}</p>
              </div>
            </div>
          )}
        </div>
      </PageTransition>
    </AppLayout>
  );
}
