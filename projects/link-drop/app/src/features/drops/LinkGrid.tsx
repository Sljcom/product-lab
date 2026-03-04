import { motion } from "framer-motion";
import { LinkCard } from "@/features/drops/LinkCard";
import { Skeleton } from "@/components/Skeleton";
import { EmptyLinks } from "@/components/illustrations/EmptyLinks";
import { Button } from "@/components/Button";
import { Plus } from "lucide-react";
import type { Link } from "@/types/drop";

interface LinkGridProps {
  links: Link[];
  isLoading: boolean;
  isOwner: boolean;
  onDeleteLink?: (linkId: string) => void;
  onAddLink?: () => void;
}

export function LinkGrid({
  links,
  isLoading,
  isOwner,
  onDeleteLink,
  onAddLink,
}: LinkGridProps) {
  if (isLoading) {
    return (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="rounded-lg border border-border p-0">
            <Skeleton className="aspect-video w-full rounded-t-lg" />
            <div className="p-4 space-y-2">
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-3 w-1/3" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (links.length === 0) {
    return (
      <div className="flex flex-col items-center py-16 text-center">
        <EmptyLinks className="mb-6 w-40" />
        <h3 className="font-heading text-lg font-semibold text-text-primary">
          No links yet
        </h3>
        <p className="mt-1 max-w-sm text-sm text-text-secondary">
          {isOwner
            ? "Save your first link to this Drop. Paste a URL or use the browser extension."
            : "This Drop doesn't have any links yet."}
        </p>
        {isOwner && onAddLink && (
          <Button className="mt-4" onClick={onAddLink}>
            <Plus className="size-4" />
            Add a Link
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {links.map((link, i) => (
        <motion.div
          key={link.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: i * 0.04 }}
        >
          <LinkCard
            link={link}
            isOwner={isOwner}
            onDelete={onDeleteLink}
          />
        </motion.div>
      ))}
    </div>
  );
}
