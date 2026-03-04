import { ExternalLink, Trash2 } from "lucide-react";
import { Card } from "@/components/Card";
import { Badge } from "@/components/Badge";
import { truncate, formatRelativeTime } from "@/lib/utils";
import type { Link as LinkType } from "@/types/drop";

interface LinkCardProps {
  link: LinkType;
  onDelete?: (linkId: string) => void;
  isOwner?: boolean;
}

export function LinkCard({ link, onDelete, isOwner = false }: LinkCardProps) {
  return (
    <Card hover className="group relative flex flex-col overflow-hidden">
      {/* OG Image */}
      {link.og_image_url ? (
        <div className="relative aspect-video overflow-hidden bg-surface-alt">
          <img
            src={link.og_image_url}
            alt=""
            className="size-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
            loading="lazy"
          />
        </div>
      ) : (
        <div className="flex aspect-video items-center justify-center bg-gradient-to-br from-primary-50 to-surface-alt">
          <ExternalLink className="size-8 text-primary-300" />
        </div>
      )}

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        <a
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group/link"
        >
          <h3 className="font-semibold text-text-primary line-clamp-1 group-hover/link:text-primary-500 transition-colors">
            {link.title || link.url}
          </h3>
        </a>
        {link.description && (
          <p className="mt-1 text-sm text-text-secondary line-clamp-2">
            {truncate(link.description, 120)}
          </p>
        )}

        {/* Tags */}
        {link.tags && link.tags.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {link.tags.map((tag) => (
              <Badge key={tag.id} variant="primary">
                {tag.name}
              </Badge>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="mt-auto flex items-center justify-between pt-3">
          <div className="flex items-center gap-2 text-xs text-text-tertiary">
            {link.favicon_url && (
              <img
                src={link.favicon_url}
                alt=""
                className="size-4 rounded"
                loading="lazy"
              />
            )}
            <span>{link.domain}</span>
            <span className="text-border">|</span>
            <span>{formatRelativeTime(link.created_at)}</span>
          </div>

          <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md p-1 text-text-tertiary transition-colors hover:bg-surface-alt hover:text-primary-500"
              aria-label="Open link"
            >
              <ExternalLink className="size-4" />
            </a>
            {isOwner && onDelete && (
              <button
                onClick={() => onDelete(link.id)}
                className="rounded-md p-1 text-text-tertiary transition-colors hover:bg-coral-50 hover:text-error"
                aria-label="Delete link"
              >
                <Trash2 className="size-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
