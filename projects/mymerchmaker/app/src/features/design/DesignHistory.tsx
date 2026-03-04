"use client";

import { useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import { Clock, Trash2, X, Check } from "lucide-react";
import { useDesignHistory } from "./useDesignHistory";
import { useDesign } from "./useDesign";
import { toast } from "@/lib/useToast";

function formatTimeAgo(timestamp: number): string {
  const seconds = Math.floor((Date.now() - timestamp) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export function DesignHistory() {
  const entries = useDesignHistory((s) => s.entries);
  const removeEntry = useDesignHistory((s) => s.removeEntry);
  const clearHistory = useDesignHistory((s) => s.clearHistory);
  const setDesignImage = useDesign((s) => s.setDesignImage);
  const setAiPrompt = useDesign((s) => s.setAiPrompt);
  const setAiStyle = useDesign((s) => s.setAiStyle);
  const currentDesignUrl = useDesign((s) => s.designImageUrl);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  if (entries.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-gray-200 bg-gray-50/50 px-6 py-10 text-center dark:border-gray-700 dark:bg-gray-800/50">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700">
          <Clock className="h-6 w-6 text-gray-400 dark:text-gray-500" />
        </div>
        <div>
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">No designs yet</p>
          <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">
            Designs you create will appear here so you can reuse them across products.
          </p>
        </div>
      </div>
    );
  }

  const handleSelect = (entry: typeof entries[number]) => {
    setSelectedId(entry.id);
    setDesignImage(entry.imageUrl, entry.isAiGenerated);
    if (entry.aiPrompt) setAiPrompt(entry.aiPrompt);
    if (entry.aiStyle) setAiStyle(entry.aiStyle);
    toast.success("Design restored from history");
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <Clock className="h-4 w-4" />
          <span>
            {entries.length} saved design{entries.length !== 1 ? "s" : ""}
          </span>
        </div>

        {showClearConfirm ? (
          <div className="flex items-center gap-2">
            <span className="text-xs text-red-600 dark:text-red-400">Clear all?</span>
            <button
              onClick={() => {
                clearHistory();
                setShowClearConfirm(false);
                setSelectedId(null);
                toast.info("Design history cleared");
              }}
              className="text-xs font-medium text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
            >
              Yes
            </button>
            <button
              onClick={() => setShowClearConfirm(false)}
              className="text-xs font-medium text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              No
            </button>
          </div>
        ) : (
          <button
            onClick={() => setShowClearConfirm(true)}
            className="flex items-center gap-1 text-xs text-gray-400 transition-colors hover:text-red-500 dark:text-gray-500 dark:hover:text-red-400"
          >
            <Trash2 className="h-3 w-3" />
            Clear
          </button>
        )}
      </div>

      <div className="grid grid-cols-3 gap-2">
        {entries.map((entry) => {
          const isSelected = selectedId === entry.id;
          const isCurrent = currentDesignUrl === entry.imageUrl;

          return (
            <div key={entry.id} className="group relative">
              <button
                onClick={() => handleSelect(entry)}
                className={clsx(
                  "relative w-full overflow-hidden rounded-lg border-2 transition-all",
                  isSelected || isCurrent
                    ? "border-brand-500 ring-2 ring-brand-500/30"
                    : "border-gray-200 hover:border-brand-300 hover:shadow-sm dark:border-gray-700 dark:hover:border-brand-600"
                )}
              >
                <div className="relative aspect-square bg-gray-100 dark:bg-gray-800">
                  {entry.thumbnailUrl.startsWith("data:image/svg") ? (
                    <div
                      className="h-full w-full bg-cover bg-center"
                      style={{ backgroundImage: `url(${entry.thumbnailUrl})` }}
                    />
                  ) : (
                    <Image
                      src={entry.thumbnailUrl}
                      alt={entry.label}
                      fill
                      className="object-cover"
                      sizes="100px"
                    />
                  )}
                </div>

                {/* Label overlay */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-1.5 pb-1 pt-4">
                  <span className="block truncate text-[10px] font-medium text-white">
                    {entry.label}
                  </span>
                  <span className="text-[9px] text-white/60">
                    {formatTimeAgo(entry.createdAt)}
                  </span>
                </div>

                {/* Selected indicator */}
                {(isSelected || isCurrent) && (
                  <div className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand-600 text-white shadow-sm">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </div>
                )}
              </button>

              {/* Remove button - visible on hover */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeEntry(entry.id);
                  if (selectedId === entry.id) setSelectedId(null);
                }}
                className="absolute -right-1 -top-1 z-10 flex h-5 w-5 items-center justify-center rounded-full bg-gray-800 text-white opacity-0 shadow-sm transition-opacity group-hover:opacity-100"
                aria-label={`Remove ${entry.label}`}
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          );
        })}
      </div>

      {selectedId && (
        <p className="flex items-center gap-1.5 text-xs text-green-600">
          <Check className="h-3.5 w-3.5" />
          Design applied to canvas
        </p>
      )}
    </div>
  );
}
