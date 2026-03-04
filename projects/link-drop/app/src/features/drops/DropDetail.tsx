import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Globe, Lock, Heart, Share2, Plus } from "lucide-react";
import { useDrop, useDropLinks, useDeleteLink } from "@/hooks/useDrops";
import { useFollow } from "@/hooks/useFollow";
import { useAuth } from "@/hooks/useAuth";
import { useUiStore } from "@/store/uiStore";
import { Button } from "@/components/Button";
import { Badge } from "@/components/Badge";
import { Skeleton } from "@/components/Skeleton";
import { LinkGrid } from "@/features/drops/LinkGrid";

export function DropDetail() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const { data: drop, isLoading: dropLoading } = useDrop(id);
  const { data: links, isLoading: linksLoading } = useDropLinks(id);
  const deleteLink = useDeleteLink();
  const { isFollowing, toggleFollow, loading: followLoading } = useFollow(
    id ?? "",
    user?.id
  );
  const { openSaveLinkModal } = useUiStore();

  const isOwner = user?.id === drop?.user_id;

  function handleShare() {
    const url = window.location.href;
    void navigator.clipboard.writeText(url);
  }

  if (dropLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-4 w-96" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 mt-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="rounded-lg border border-border p-0">
              <Skeleton className="aspect-video w-full rounded-t-lg" />
              <div className="p-4 space-y-2">
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!drop) {
    return (
      <div className="flex flex-col items-center py-16 text-center">
        <p className="text-text-secondary">Drop not found.</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-heading text-2xl font-bold text-text-primary">
                {drop.title}
              </h1>
              {drop.is_public ? (
                <Globe className="size-5 text-text-tertiary" />
              ) : (
                <Lock className="size-5 text-text-tertiary" />
              )}
            </div>
            {drop.description && (
              <p className="mt-1 text-text-secondary">{drop.description}</p>
            )}
            <div className="mt-2 flex items-center gap-3">
              {drop.owner && (
                <span className="text-sm text-text-secondary">
                  by{" "}
                  <span className="font-medium text-text-primary">
                    {drop.owner.display_name}
                  </span>
                </span>
              )}
              <Badge>{drop.link_count ?? links?.length ?? 0} links</Badge>
              {drop.is_public && (
                <Badge variant="coral">
                  {drop.follower_count ?? 0} followers
                </Badge>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {drop.is_public && !isOwner && (
              <Button
                variant={isFollowing ? "secondary" : "primary"}
                size="sm"
                onClick={() => void toggleFollow()}
                loading={followLoading}
              >
                <Heart
                  className={`size-4 ${isFollowing ? "fill-coral-400 text-coral-400" : ""}`}
                />
                {isFollowing ? "Following" : "Follow"}
              </Button>
            )}
            {drop.is_public && (
              <Button variant="ghost" size="sm" onClick={handleShare}>
                <Share2 className="size-4" />
              </Button>
            )}
            {isOwner && (
              <Button
                size="sm"
                onClick={() => openSaveLinkModal(id)}
              >
                <Plus className="size-4" />
                Add Link
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Links */}
      <LinkGrid
        links={links ?? []}
        isLoading={linksLoading}
        isOwner={isOwner}
        onDeleteLink={(linkId) =>
          void deleteLink.mutateAsync({ linkId, dropId: id ?? "" })
        }
        onAddLink={() => openSaveLinkModal(id)}
      />
    </motion.div>
  );
}
