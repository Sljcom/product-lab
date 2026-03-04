import { Link } from "react-router-dom";
import { FolderOpen, Globe, Lock, Bookmark } from "lucide-react";
import { Card } from "@/components/Card";
import { Badge } from "@/components/Badge";
import type { Drop } from "@/types/drop";

interface DropCardProps {
  drop: Drop;
}

export function DropCard({ drop }: DropCardProps) {
  return (
    <Link to={`/drops/${drop.id}`}>
      <Card hover className="flex flex-col p-4">
        {/* Cover placeholder */}
        <div className="mb-3 flex h-24 items-center justify-center rounded-lg bg-gradient-to-br from-primary-50 to-primary-100">
          <FolderOpen className="size-8 text-primary-400" />
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-heading text-base font-semibold text-text-primary line-clamp-1">
              {drop.title}
            </h3>
            {drop.is_public ? (
              <Globe className="size-4 shrink-0 text-text-tertiary" />
            ) : (
              <Lock className="size-4 shrink-0 text-text-tertiary" />
            )}
          </div>
          {drop.description && (
            <p className="mt-1 text-sm text-text-secondary line-clamp-2">
              {drop.description}
            </p>
          )}
        </div>

        {/* Footer */}
        <div className="mt-3 flex items-center gap-3 border-t border-border pt-3">
          <div className="flex items-center gap-1 text-xs text-text-tertiary">
            <Bookmark className="size-3" />
            {drop.link_count ?? 0} links
          </div>
          {drop.is_public && (drop.follower_count ?? 0) > 0 && (
            <Badge variant="primary">{drop.follower_count} followers</Badge>
          )}
        </div>
      </Card>
    </Link>
  );
}
