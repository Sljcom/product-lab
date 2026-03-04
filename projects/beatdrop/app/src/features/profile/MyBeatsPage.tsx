import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Play, Trash2, Cloud, HardDrive, Globe, LogIn } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useBeatStore } from "@/stores/beat-store";
import { useAuthStore } from "@/stores/auth-store";
import { useUiStore } from "@/stores/ui-store";
import EmptyBeats from "@/components/icons/EmptyBeats";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Skeleton from "@/components/ui/Skeleton";
import { formatDate } from "@/lib/utils";
import { getMyBeats, publishBeat, deleteBeat as deleteCloudBeat } from "@/lib/beats-api";
import { isSupabaseConfigured } from "@/lib/supabase";
import type { Beat } from "@/types/beat";

function MyBeatsPage() {
  const { localBeats, loadBeat, deleteBeat } = useBeatStore();
  const user = useAuthStore((s) => s.user);
  const { addToast, openModal } = useUiStore();
  const navigate = useNavigate();

  const [cloudBeats, setCloudBeats] = useState<Beat[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const isAuthenticated = !!user;
  const hasCloudAccess = isAuthenticated && isSupabaseConfigured();

  useEffect(() => {
    if (hasCloudAccess) {
      setIsLoading(true);
      getMyBeats().then((result) => {
        if (!result.error) {
          setCloudBeats(result.beats);
        }
        setIsLoading(false);
      });
    }
  }, [hasCloudAccess]);

  function handleLoadLocal(beat: typeof localBeats[number]) {
    loadBeat(beat);
    navigate("/make");
    addToast(`Loaded "${beat.name}"`, "success");
  }

  function handleLoadCloud(beat: Beat) {
    loadBeat({
      id: beat.id,
      name: beat.name,
      bpm: beat.bpm,
      kitId: beat.kitId,
      pattern: beat.pattern,
      createdAt: beat.createdAt,
      updatedAt: beat.updatedAt,
    });
    navigate("/make");
    addToast(`Loaded "${beat.name}"`, "success");
  }

  function handleDeleteLocal(id: string, name: string) {
    deleteBeat(id);
    addToast(`Deleted "${name}"`, "info");
  }

  async function handleDeleteCloud(id: string, name: string) {
    const result = await deleteCloudBeat(id);
    if (result.error) {
      addToast("Failed to delete beat", "error");
      return;
    }
    setCloudBeats((prev) => prev.filter((b) => b.id !== id));
    addToast(`Deleted "${name}"`, "info");
  }

  async function handlePublish(id: string, name: string) {
    const result = await publishBeat(id);
    if (result.error) {
      addToast("Failed to publish beat", "error");
      return;
    }
    setCloudBeats((prev) =>
      prev.map((b) => (b.id === id ? { ...b, isPublished: true } : b)),
    );
    addToast(`"${name}" published to the community!`, "success");
  }

  const hasAnyBeats = localBeats.length > 0 || cloudBeats.length > 0;

  return (
    <motion.div
      className="mx-auto max-w-3xl px-4 py-6 sm:py-8"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
    >
      <h1 className="font-heading text-2xl font-bold text-text-bright mb-6">
        My Beats
      </h1>

      {!hasAnyBeats && !isLoading ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <EmptyBeats className="w-40 h-40 mb-4" />
          <h2 className="font-heading text-lg font-semibold text-text-bright">
            No saved beats yet
          </h2>
          <p className="mt-1 text-sm text-text-muted">
            Your first beat is waiting to be created.
          </p>
          <Button className="mt-4" onClick={() => navigate("/make")}>
            <Play className="size-4" />
            Make a Beat
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Cloud beats section */}
          {hasCloudAccess && (
            <section>
              <div className="flex items-center gap-2 mb-3">
                <Cloud className="size-4 text-cyan" />
                <h2 className="text-sm font-semibold text-text-body">Cloud Beats</h2>
              </div>
              {isLoading ? (
                <div className="space-y-2">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-16 w-full rounded-[var(--radius-lg)]" />
                  ))}
                </div>
              ) : cloudBeats.length > 0 ? (
                <div className="space-y-2">
                  {cloudBeats.map((beat) => (
                    <div
                      key={beat.id}
                      className="flex items-center gap-3 p-4 bg-bg-surface border border-border rounded-[var(--radius-lg)] hover:border-border-hover transition-colors"
                    >
                      <button
                        onClick={() => handleLoadCloud(beat)}
                        className="p-2 rounded-[var(--radius-md)] bg-violet/10 text-violet hover:bg-violet/20 transition-colors"
                      >
                        <Play className="size-4" />
                      </button>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-text-bright truncate">
                          {beat.name}
                        </h3>
                        <p className="text-xs text-text-muted">
                          {beat.bpm} BPM &middot; {formatDate(beat.createdAt)}
                        </p>
                      </div>
                      {beat.isPublished ? (
                        <Badge variant="lime">Published</Badge>
                      ) : (
                        <button
                          onClick={() => handlePublish(beat.id, beat.name)}
                          className="flex items-center gap-1 px-2 py-1 text-xs text-cyan hover:text-cyan-glow border border-border rounded-[var(--radius-sm)] hover:border-cyan/30 transition-colors"
                        >
                          <Globe className="size-3" />
                          Publish
                        </button>
                      )}
                      <button
                        onClick={() => handleDeleteCloud(beat.id, beat.name)}
                        className="p-1.5 text-text-muted hover:text-error transition-colors rounded-[var(--radius-sm)] hover:bg-bg-elevated"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-text-muted py-4">
                  No cloud beats yet. Save a beat from the editor to see it here.
                </p>
              )}
            </section>
          )}

          {/* Sign in prompt for guests */}
          {!isAuthenticated && localBeats.length > 0 && (
            <div className="flex items-center gap-3 p-3 bg-violet/5 border border-violet/20 rounded-[var(--radius-md)]">
              <LogIn className="size-4 text-violet shrink-0" />
              <p className="text-xs text-text-body flex-1">
                Sign in to save unlimited beats to the cloud and publish them to the community.
              </p>
              <Button size="sm" onClick={() => openModal("auth")}>
                Sign In
              </Button>
            </div>
          )}

          {/* Local beats section */}
          {localBeats.length > 0 && (
            <section>
              <div className="flex items-center gap-2 mb-3">
                <HardDrive className="size-4 text-text-muted" />
                <h2 className="text-sm font-semibold text-text-body">Local Beats</h2>
              </div>
              <div className="space-y-2">
                {localBeats.map((beat) => (
                  <div
                    key={beat.id}
                    className="flex items-center gap-3 p-4 bg-bg-surface border border-border rounded-[var(--radius-lg)] hover:border-border-hover transition-colors"
                  >
                    <button
                      onClick={() => handleLoadLocal(beat)}
                      className="p-2 rounded-[var(--radius-md)] bg-violet/10 text-violet hover:bg-violet/20 transition-colors"
                    >
                      <Play className="size-4" />
                    </button>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-text-bright truncate">
                        {beat.name}
                      </h3>
                      <p className="text-xs text-text-muted">
                        {beat.bpm} BPM &middot; {formatDate(beat.createdAt)}
                      </p>
                    </div>
                    <Badge variant="muted">{beat.kitId}</Badge>
                    <button
                      onClick={() => handleDeleteLocal(beat.id, beat.name)}
                      className="p-1.5 text-text-muted hover:text-error transition-colors rounded-[var(--radius-sm)] hover:bg-bg-elevated"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </motion.div>
  );
}

export default MyBeatsPage;
