"use client";

import { useState } from "react";
import { ExternalLink, Clock, Bookmark, BookmarkCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { toast } from "sonner";

interface ArticleActionsProps {
  id: string;
  url: string;
  isReadLater: boolean;
  isBookmarked: boolean;
}

export default function ArticleActions({ id, url, isReadLater, isBookmarked }: ArticleActionsProps) {
  const [readLater, setReadLater] = useState(isReadLater);
  const [bookmarked, setBookmarked] = useState(isBookmarked);
  const [loadingRL, setLoadingRL] = useState(false);
  const [loadingBM, setLoadingBM] = useState(false);

  async function toggleReadLater() {
    setLoadingRL(true);
    try {
      await fetch(`/api/articles/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_read_later: !readLater }),
      });
      setReadLater((v) => !v);
      toast.success(readLater ? "Removed from Read Later" : "Added to Read Later");
    } catch {
      toast.error("Failed to update");
    } finally {
      setLoadingRL(false);
    }
  }

  async function toggleBookmark() {
    setLoadingBM(true);
    try {
      await fetch(`/api/articles/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_bookmarked: !bookmarked }),
      });
      setBookmarked((v) => !v);
      toast.success(bookmarked ? "Bookmark removed" : "Bookmarked");
    } catch {
      toast.error("Failed to update");
    } finally {
      setLoadingBM(false);
    }
  }

  return (
    <div className="flex items-center gap-2 mt-4">
      <a href={url} target="_blank" rel="noopener noreferrer">
        <Button variant="secondary" size="sm" leftIcon={<ExternalLink className="h-3.5 w-3.5" />}>
          Open original
        </Button>
      </a>
      <Button
        variant="ghost"
        size="sm"
        isLoading={loadingRL}
        leftIcon={readLater ? <BookmarkCheck className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
        onClick={toggleReadLater}
      >
        {readLater ? "In Read Later" : "Read Later"}
      </Button>
      <Button
        variant="ghost"
        size="sm"
        isLoading={loadingBM}
        leftIcon={bookmarked ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
        onClick={toggleBookmark}
      >
        {bookmarked ? "Bookmarked" : "Bookmark"}
      </Button>
    </div>
  );
}
