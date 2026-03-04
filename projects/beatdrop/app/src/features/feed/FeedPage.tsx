import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { TrendingUp, Clock, Flame } from "lucide-react";
import clsx from "clsx";
import EmptyFeed from "@/components/icons/EmptyFeed";
import Button from "@/components/ui/Button";
import Skeleton from "@/components/ui/Skeleton";
import BeatCard from "./BeatCard";
import { Link } from "react-router-dom";
import { getFeedBeats } from "@/lib/beats-api";
import { isSupabaseConfigured } from "@/lib/supabase";
import { useUiStore } from "@/stores/ui-store";
import type { Beat } from "@/types/beat";

type SortMode = "trending" | "newest" | "popular";

const SORT_OPTIONS: { value: SortMode; label: string; icon: typeof TrendingUp }[] = [
  { value: "trending", label: "Trending", icon: TrendingUp },
  { value: "newest", label: "Newest", icon: Clock },
  { value: "popular", label: "Popular", icon: Flame },
];

function FeedPage() {
  const [sort, setSort] = useState<SortMode>("trending");
  const [beats, setBeats] = useState<Beat[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { addToast } = useUiStore();

  const loadBeats = useCallback(async (sortMode: SortMode) => {
    if (!isSupabaseConfigured()) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    const result = await getFeedBeats(sortMode);
    if (result.error) {
      addToast("Failed to load feed", "error");
    }
    setBeats(result.beats);
    setIsLoading(false);
  }, [addToast]);

  useEffect(() => {
    loadBeats(sort);
  }, [sort, loadBeats]);

  return (
    <motion.div
      className="mx-auto max-w-5xl px-4 py-6 sm:py-8"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-heading text-2xl font-bold text-text-bright">
          Explore
        </h1>
        <div className="flex items-center gap-1 bg-bg-surface rounded-[var(--radius-md)] border border-border p-0.5">
          {SORT_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setSort(opt.value)}
              className={clsx(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius-sm)] text-xs font-medium transition-colors",
                sort === opt.value
                  ? "bg-violet/15 text-violet"
                  : "text-text-muted hover:text-text-body",
              )}
            >
              <opt.icon className="size-3.5" />
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-bg-surface border border-border rounded-[var(--radius-lg)] p-4">
              <Skeleton className="h-16 w-full mb-3 rounded-[var(--radius-md)]" />
              <Skeleton className="h-4 w-2/3 mb-2" />
              <Skeleton className="h-3 w-1/3" />
            </div>
          ))}
        </div>
      ) : beats.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {beats.map((beat) => (
            <BeatCard
              key={beat.id}
              beat={beat}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <EmptyFeed className="w-48 h-48 mb-4" />
          <h2 className="font-heading text-lg font-semibold text-text-bright">
            {isSupabaseConfigured()
              ? "No beats published yet"
              : "Connect Supabase to see community beats"}
          </h2>
          <p className="mt-1 text-sm text-text-muted max-w-sm">
            {isSupabaseConfigured()
              ? "Be the first to create and publish a beat to the community!"
              : "The feed will come alive once you add Supabase credentials to your .env file. For now, enjoy making beats!"}
          </p>
          <Link to="/make" className="mt-4">
            <Button>Make a Beat</Button>
          </Link>
        </div>
      )}
    </motion.div>
  );
}

export default FeedPage;
