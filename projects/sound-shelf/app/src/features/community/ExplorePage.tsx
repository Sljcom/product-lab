import { useState } from "react";
import { motion } from "framer-motion";
import { Compass } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import ShelfCard from "./ShelfCard";
import { ShelfCardSkeleton } from "@/components/ui/Skeleton";
import type { ShelfWithCreator } from "@/types/shelf";

type SortOption = "popular" | "newest";

async function fetchShelves(sort: SortOption): Promise<ShelfWithCreator[]> {
  const query = supabase
    .from("shelves")
    .select(`
      id, user_id, name, slug, sounds, visibility, play_count, created_at, updated_at,
      creator:profiles(username, display_name)
    `)
    .eq("visibility", "public")
    .limit(24);

  if (sort === "popular") {
    query.order("play_count", { ascending: false });
  } else {
    query.order("created_at", { ascending: false });
  }

  const { data, error } = await query;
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
    creator: {
      username: (row.creator as { username: string; display_name: string | null }).username,
      displayName: (row.creator as { username: string; display_name: string | null }).display_name,
    },
  }));
}

function ExplorePage() {
  const [sort, setSort] = useState<SortOption>("popular");

  const { data: shelves, isLoading, error } = useQuery({
    queryKey: ["shelves", sort],
    queryFn: () => fetchShelves(sort),
  });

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
            <Compass className="size-5 text-amber-500" />
            <h1 className="font-display text-3xl font-bold text-white">Explore</h1>
          </div>
          <p className="text-slate-400">
            Discover focus environments shared by the community.
          </p>
        </div>

        <div className="flex gap-2">
          {(["popular", "newest"] as const).map((opt) => (
            <button
              key={opt}
              onClick={() => setSort(opt)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                sort === opt
                  ? "bg-amber-500/10 border border-amber-500/40 text-amber-400"
                  : "border border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-300"
              }`}
            >
              {opt === "popular" ? "Most played" : "Newest"}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-red-800/40 bg-red-950/30 px-4 py-3 text-sm text-red-400">
          Failed to load shelves. Please try again.
        </div>
      )}

      {isLoading && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 9 }).map((_, i) => (
            <ShelfCardSkeleton key={i} />
          ))}
        </div>
      )}

      {!isLoading && shelves && shelves.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-slate-500">
            No shelves shared yet. Be the first to share yours!
          </p>
        </div>
      )}

      {!isLoading && shelves && shelves.length > 0 && (
        <motion.div
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
        >
          {shelves.map((shelf) => (
            <motion.div
              key={shelf.id}
              variants={{
                hidden: { opacity: 0, y: 8 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.2 }}
            >
              <ShelfCard shelf={shelf} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </motion.div>
  );
}

export default ExplorePage;
