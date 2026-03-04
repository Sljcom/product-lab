import { Play, Share2 } from "lucide-react";
import { useMixerStore } from "@/stores/useMixerStore";
import Avatar from "@/components/ui/Avatar";
import type { ShelfWithCreator } from "@/types/shelf";
import { SOUNDS } from "@/features/mixer/SOUNDS";

interface ShelfCardProps {
  shelf: ShelfWithCreator;
  onPlay?: () => void;
}

function ShelfCard({ shelf, onPlay }: ShelfCardProps) {
  const { loadShelf } = useMixerStore();

  function handlePlay() {
    loadShelf(shelf.sounds);
    onPlay?.();
  }

  function handleShare() {
    const url = `${window.location.origin}/shelf/${shelf.slug}`;
    navigator.clipboard.writeText(url).catch(() => {
      // fallback: do nothing
    });
  }

  const soundNames = shelf.sounds
    .slice(0, 4)
    .map((s) => SOUNDS.find((so) => so.id === s.id)?.name ?? s.id);

  return (
    <div className="group flex flex-col gap-4 rounded-xl border border-slate-800 bg-slate-900 p-5 transition-all duration-200 hover:border-slate-700 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20">
      {/* Shelf name */}
      <div>
        <h3 className="font-display font-semibold text-white line-clamp-1">
          {shelf.name}
        </h3>
        <div className="mt-1 flex items-center gap-2">
          <Avatar username={shelf.creator.username} size="sm" />
          <span className="text-xs text-slate-500">
            {shelf.creator.displayName ?? shelf.creator.username}
          </span>
        </div>
      </div>

      {/* Sound chips */}
      <div className="flex flex-wrap gap-1.5">
        {soundNames.map((name) => (
          <span
            key={name}
            className="rounded-full border border-slate-700 bg-slate-800 px-2 py-0.5 text-xs text-slate-400"
          >
            {name}
          </span>
        ))}
        {shelf.sounds.length > 4 && (
          <span className="rounded-full border border-slate-700 bg-slate-800 px-2 py-0.5 text-xs text-slate-500">
            +{shelf.sounds.length - 4}
          </span>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-slate-600">
          {shelf.playCount.toLocaleString()} plays
        </span>
        <div className="flex gap-2">
          <button
            onClick={handleShare}
            className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-800 hover:text-slate-300"
            aria-label="Copy share link"
          >
            <Share2 className="size-3.5" />
          </button>
          <button
            onClick={handlePlay}
            className="flex items-center gap-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 px-3 py-1.5 text-xs font-medium text-amber-400 transition-all hover:bg-amber-500/20 hover:text-amber-300"
          >
            <Play className="size-3" />
            Play
          </button>
        </div>
      </div>
    </div>
  );
}

export default ShelfCard;
