import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Play, Square, Share2, Copy, ArrowLeft } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import { supabase } from "@/lib/supabase";
import { useMixerStore } from "@/stores/useMixerStore";
import { SOUNDS } from "@/features/mixer/SOUNDS";
import type { ShelfWithCreator } from "@/types/shelf";
import Button from "@/components/ui/Button";
import Avatar from "@/components/ui/Avatar";
import WaveformBars from "@/features/mixer/WaveformBars";

async function fetchShelfBySlug(slug: string): Promise<ShelfWithCreator | null> {
  const { data, error } = await supabase
    .from("shelves")
    .select(`
      id, user_id, name, slug, sounds, visibility, play_count, created_at, updated_at,
      creator:profiles(username, display_name)
    `)
    .eq("slug", slug)
    .eq("visibility", "public")
    .single();

  if (error || !data) return null;

  return {
    id: data.id as string,
    userId: data.user_id as string,
    name: data.name as string,
    slug: data.slug as string,
    sounds: data.sounds as Array<{ id: string; volume: number }>,
    visibility: "public",
    playCount: data.play_count as number,
    createdAt: data.created_at as string,
    updatedAt: data.updated_at as string,
    creator: {
      username: (data.creator as { username: string; display_name: string | null }).username,
      displayName: (data.creator as { username: string; display_name: string | null }).display_name,
    },
  };
}

function ShelfPage() {
  const { slug } = useParams<{ slug: string }>();
  const { loadShelf, clearAll, activeSounds, isMasterPlaying } = useMixerStore();
  const [copied, setCopied] = React.useState(false);

  const { data: shelf, isLoading } = useQuery({
    queryKey: ["shelf", slug],
    queryFn: () => fetchShelfBySlug(slug!),
    enabled: Boolean(slug),
  });

  const isLoaded =
    shelf !== undefined &&
    shelf !== null &&
    Object.keys(activeSounds).length === shelf.sounds.length &&
    shelf.sounds.every((s) => s.id in activeSounds);

  function handleLoad() {
    if (shelf) {
      loadShelf(shelf.sounds);
      // Increment play count (fire and forget)
      supabase
        .from("shelves")
        .update({ play_count: (shelf.playCount ?? 0) + 1 })
        .eq("id", shelf.id)
        .then(() => {});
    }
  }

  function handleCopy() {
    navigator.clipboard.writeText(window.location.href).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  if (isLoading) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="h-8 w-48 animate-pulse rounded-lg bg-slate-800 mx-auto mb-4" />
        <div className="h-4 w-32 animate-pulse rounded bg-slate-800 mx-auto" />
      </div>
    );
  }

  if (!shelf) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="font-display text-2xl font-bold text-white">Shelf not found</h1>
        <p className="mt-2 text-slate-500">This shelf might be private or no longer exists.</p>
        <div className="mt-6">
          <Link to="/explore" className="text-amber-400 hover:text-amber-300">
            Browse public shelves
          </Link>
        </div>
      </div>
    );
  }

  const soundDetails = shelf.sounds.map((s) => ({
    ...s,
    sound: SOUNDS.find((so) => so.id === s.id),
  }));

  return (
    <>
      <Helmet>
        <title>{shelf.name} — SoundShelf</title>
        <meta name="description" content={`A soundscape by ${shelf.creator?.displayName ?? shelf.creator?.username}: ${soundDetails.map((s) => s.sound?.name).filter(Boolean).join(", ")}`} />
      </Helmet>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mx-auto max-w-2xl px-4 py-8"
      >
        <Link
          to="/explore"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-300 transition-colors"
        >
          <ArrowLeft className="size-4" />
          Back to explore
        </Link>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">
          {/* Creator */}
          {shelf.creator && (
            <div className="mb-6 flex items-center gap-3">
              <Avatar
                name={shelf.creator.displayName ?? shelf.creator.username}
                size="sm"
              />
              <div>
                <p className="text-sm font-medium text-slate-300">
                  {shelf.creator.displayName ?? shelf.creator.username}
                </p>
                <p className="text-xs font-mono text-slate-600">
                  {shelf.playCount} plays
                </p>
              </div>
            </div>
          )}

          {/* Name */}
          <h1 className="font-display text-3xl font-bold text-white mb-6">
            {shelf.name}
          </h1>

          {/* Sound list */}
          <div className="mb-8 space-y-3">
            {soundDetails.map(({ sound, volume }) => {
              if (!sound) return null;
              return (
                <div
                  key={sound.id}
                  className="flex items-center justify-between rounded-xl border border-slate-800 bg-shelf-950 px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span className={`text-sm font-medium ${sound.accentColor}`}>
                      {sound.name}
                    </span>
                    <span className="text-xs text-slate-600 uppercase tracking-wide">
                      {sound.category}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-slate-600">
                    {Math.round(volume * 100)}%
                  </span>
                </div>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            {isLoaded && isMasterPlaying ? (
              <Button variant="secondary" onClick={clearAll} className="flex-1">
                <Square className="size-4 fill-current" />
                Stop playing
              </Button>
            ) : (
              <Button onClick={handleLoad} className="flex-1">
                <Play className="size-4 fill-current" />
                Play this shelf
              </Button>
            )}
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-400 hover:border-slate-600 hover:text-slate-300 transition-colors"
            >
              {copied ? (
                <>Copied!</>
              ) : (
                <>
                  <Copy className="size-4" />
                  Share
                </>
              )}
            </button>
          </div>

          {isLoaded && isMasterPlaying && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-4 flex items-center justify-center gap-2 text-sm text-amber-400"
            >
              <WaveformBars size="sm" />
              <span>Playing in the mini-player below</span>
            </motion.div>
          )}
        </div>
      </motion.div>
    </>
  );
}

// Need React for useState in this component
import React from "react";

export default ShelfPage;
