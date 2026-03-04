import { useState } from "react";
import { motion } from "framer-motion";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Play, Share2, Trash2, LayoutGrid } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useAuthStore } from "@/stores/useAuthStore";
import { useMixerStore } from "@/stores/useMixerStore";
import Button from "@/components/ui/Button";
import { ShelfCardSkeleton } from "@/components/ui/Skeleton";
import EmptyShelves from "@/components/illustrations/EmptyShelves";
import type { Shelf } from "@/types/shelf";
import { SOUNDS } from "@/features/mixer/SOUNDS";

async function fetchUserShelves(userId: string): Promise<Shelf[]> {
  const { data, error } = await supabase
    .from("shelves")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return (data ?? []).map((row) => ({
    id: row.id as string,
    userId: row.user_id as string,
    name: row.name as string,
    slug: row.slug as string,
    sounds: row.sounds as Array<{ id: string; volume: number }>,
    visibility: row.visibility as "public" | "private",
    playCount: row.play_count as number,
    createdAt: row.created_at as string,
    updatedAt: row.updated_at as string,
  }));
}

function DashboardPage() {
  const { user, plan } = useAuthStore();
  const { loadShelf } = useMixerStore();
  const queryClient = useQueryClient();
  const [deleting, setDeleting] = useState<string | null>(null);

  const { data: shelves, isLoading } = useQuery({
    queryKey: ["user-shelves", user?.id],
    queryFn: () => fetchUserShelves(user!.id),
    enabled: Boolean(user),
  });

  async function handleDelete(shelfId: string) {
    setDeleting(shelfId);
    await supabase.from("shelves").delete().eq("id", shelfId);
    await queryClient.invalidateQueries({ queryKey: ["user-shelves"] });
    setDeleting(null);
  }

  function handleShare(slug: string) {
    const url = `${window.location.origin}/shelf/${slug}`;
    navigator.clipboard.writeText(url).catch(() => {});
  }

  const shelfLimit = plan === "free" ? 1 : Infinity;
  const canSaveMore = (shelves?.length ?? 0) < shelfLimit;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mx-auto max-w-5xl px-4 py-8"
    >
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-1 flex items-center gap-2">
            <LayoutGrid className="size-5 text-amber-500" />
            <h1 className="font-display text-3xl font-bold text-white">My Shelves</h1>
          </div>
          <p className="text-slate-400">
            Your saved soundscapes.{" "}
            {plan === "free" && (
              <span className="text-slate-500">
                Free plan: {shelves?.length ?? 0}/1 shelf used.{" "}
                <a href="/upgrade" className="text-amber-400 hover:text-amber-300">
                  Upgrade for unlimited
                </a>
              </span>
            )}
          </p>
        </div>
        {canSaveMore && (
          <Button onClick={() => (window.location.href = "/mixer")}>
            Create new shelf
          </Button>
        )}
      </div>

      {isLoading && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => <ShelfCardSkeleton key={i} />)}
        </div>
      )}

      {!isLoading && (!shelves || shelves.length === 0) && (
        <div className="py-16 text-center">
          <EmptyShelves />
          <h2 className="font-display text-xl font-semibold text-white">
            Your shelf is empty
          </h2>
          <p className="mt-2 text-slate-500">
            Mix something and save it here.
          </p>
          <div className="mt-6">
            <Button onClick={() => (window.location.href = "/mixer")}>
              Open mixer
            </Button>
          </div>
        </div>
      )}

      {!isLoading && shelves && shelves.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shelves.map((shelf) => {
            const soundNames = shelf.sounds
              .slice(0, 4)
              .map((s) => SOUNDS.find((so) => so.id === s.id)?.name ?? s.id);

            return (
              <div
                key={shelf.id}
                className="flex flex-col gap-4 rounded-xl border border-slate-800 bg-slate-900 p-5"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <h3 className="font-display font-semibold text-white line-clamp-1">
                      {shelf.name}
                    </h3>
                    <span
                      className={`text-xs rounded-full px-2 py-0.5 ${
                        shelf.visibility === "public"
                          ? "text-green-400 bg-green-950/30 border border-green-800/40"
                          : "text-slate-500 bg-slate-800 border border-slate-700"
                      }`}
                    >
                      {shelf.visibility}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-xs text-slate-600">
                    {shelf.playCount} plays
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {soundNames.map((name) => (
                    <span
                      key={name}
                      className="rounded-full border border-slate-700 bg-slate-800 px-2 py-0.5 text-xs text-slate-400"
                    >
                      {name}
                    </span>
                  ))}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => loadShelf(shelf.sounds)}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 px-3 py-2 text-xs font-medium text-amber-400 transition-all hover:bg-amber-500/20"
                  >
                    <Play className="size-3" />
                    Play
                  </button>
                  {shelf.visibility === "public" && (
                    <button
                      onClick={() => handleShare(shelf.slug)}
                      className="rounded-lg border border-slate-700 p-2 text-slate-400 hover:bg-slate-800 hover:text-slate-300 transition-colors"
                      aria-label="Copy share link"
                    >
                      <Share2 className="size-3.5" />
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(shelf.id)}
                    disabled={deleting === shelf.id}
                    className="rounded-lg border border-red-800/40 p-2 text-red-500 hover:bg-red-950/30 transition-colors disabled:opacity-50"
                    aria-label="Delete shelf"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}

export default DashboardPage;
