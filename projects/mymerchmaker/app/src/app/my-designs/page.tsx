"use client";

import { useState, useMemo, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import {
  Palette,
  Trash2,
  Download,
  Clock,
  Sparkles,
  Upload,
  Paintbrush,
  LayoutTemplate,
  Filter,
  ArrowDownAZ,
  ArrowUpAZ,
  Wand2,
  ExternalLink,
  X,
  Check,
  ImageIcon,
} from "lucide-react";
import { useDesignHistory } from "@/features/design/useDesignHistory";
import type { DesignHistoryEntry } from "@/features/design/useDesignHistory";
import { useProducts } from "@/features/products/useProducts";
import { EmptyDesignsIllustration } from "@/components/illustrations/EmptyDesignsIllustration";
import { Button } from "@/components/ui/Button";
import { toast } from "@/lib/useToast";
import { ROUTES } from "@/lib/constants";

/* ------------------------------------------------------------------ */
/*  Animation variants                                                 */
/* ------------------------------------------------------------------ */

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: {
    transition: { staggerChildren: 0.05 },
  },
};

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

type DesignFilter = "all" | "upload" | "ai" | "style" | "template";
type SortOrder = "newest" | "oldest";

function inferDesignType(entry: DesignHistoryEntry): DesignFilter {
  if (entry.label.toLowerCase().includes("template")) return "template";
  if (entry.aiStyle) return "style";
  if (entry.isAiGenerated) return "ai";
  return "upload";
}

function getTypeLabel(type: DesignFilter): string {
  switch (type) {
    case "upload": return "Upload";
    case "ai": return "AI Generated";
    case "style": return "Style Transfer";
    case "template": return "Template";
    default: return "Design";
  }
}

function DesignTypeIcon({ type, className }: { type: DesignFilter; className?: string }) {
  switch (type) {
    case "upload": return <Upload className={className} />;
    case "ai": return <Sparkles className={className} />;
    case "style": return <Paintbrush className={className} />;
    case "template": return <LayoutTemplate className={className} />;
    default: return <ImageIcon className={className} />;
  }
}

function formatDate(timestamp: number): string {
  const date = new Date(timestamp);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

const FILTER_OPTIONS: Array<{ value: DesignFilter; label: string; icon: typeof Sparkles }> = [
  { value: "all", label: "All", icon: Palette },
  { value: "upload", label: "Uploads", icon: Upload },
  { value: "ai", label: "AI Generated", icon: Sparkles },
  { value: "style", label: "Style Transfer", icon: Paintbrush },
  { value: "template", label: "Templates", icon: LayoutTemplate },
];

/* ------------------------------------------------------------------ */
/*  DesignCard                                                         */
/* ------------------------------------------------------------------ */

interface DesignCardProps {
  entry: DesignHistoryEntry;
  onRemove: (id: string) => void;
}

function DesignCard({ entry, onRemove }: DesignCardProps) {
  const [showConfirm, setShowConfirm] = useState(false);
  const designType = inferDesignType(entry);
  const { data: products } = useProducts();

  const handleDownload = useCallback(async () => {
    try {
      const response = await fetch(entry.imageUrl);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${entry.label.replace(/\s+/g, "-").toLowerCase()}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast.success("Design downloaded");
    } catch {
      toast.error("Failed to download design");
    }
  }, [entry.imageUrl, entry.label]);

  // Pick a random product to link to (so the user can apply this design)
  const randomProduct = products?.[0];

  return (
    <motion.div
      layout
      variants={fadeUp}
      transition={{ duration: 0.3 }}
      className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-gray-800 dark:bg-gray-900"
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-gray-100 dark:bg-gray-800">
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
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        )}

        {/* Type badge */}
        <div className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-medium text-gray-700 shadow-sm backdrop-blur-sm dark:bg-gray-900/90 dark:text-gray-300">
          <DesignTypeIcon type={designType} className="h-3 w-3" />
          {getTypeLabel(designType)}
        </div>

        {/* Hover overlay with actions */}
        <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/0 opacity-0 transition-all duration-200 group-hover:bg-black/40 group-hover:opacity-100">
          {randomProduct && (
            <Link
              href={ROUTES.create(randomProduct.id)}
              className="flex h-9 items-center gap-1.5 rounded-lg bg-white px-3 text-xs font-medium text-gray-800 shadow-md transition-transform hover:scale-105 dark:bg-gray-800 dark:text-gray-200"
            >
              <Wand2 className="h-3.5 w-3.5" />
              Use Design
            </Link>
          )}
          <button
            onClick={handleDownload}
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/90 text-gray-700 shadow-md transition-transform hover:scale-105 dark:bg-gray-800/90 dark:text-gray-200"
            aria-label="Download design"
          >
            <Download className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-3">
        <p className="truncate text-sm font-medium text-gray-900 dark:text-gray-100">
          {entry.label}
        </p>
        <div className="mt-1 flex items-center justify-between">
          <span className="flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500">
            <Clock className="h-3 w-3" />
            {formatDate(entry.createdAt)}
          </span>

          {/* Delete */}
          <AnimatePresence mode="wait">
            {showConfirm ? (
              <motion.div
                key="confirm"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex items-center gap-1"
              >
                <button
                  onClick={() => {
                    onRemove(entry.id);
                    setShowConfirm(false);
                  }}
                  className="rounded p-0.5 text-red-500 transition-colors hover:bg-red-50 dark:hover:bg-red-950"
                  aria-label="Confirm delete"
                >
                  <Check className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => setShowConfirm(false)}
                  className="rounded p-0.5 text-gray-400 transition-colors hover:bg-gray-100 dark:hover:bg-gray-800"
                  aria-label="Cancel delete"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            ) : (
              <motion.button
                key="delete"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                onClick={() => setShowConfirm(true)}
                className="rounded p-0.5 text-gray-300 transition-colors hover:text-red-500 dark:text-gray-600 dark:hover:text-red-400"
                aria-label={`Delete ${entry.label}`}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* AI prompt if available */}
        {entry.aiPrompt && (
          <p className="mt-1.5 truncate text-[11px] text-gray-400 italic dark:text-gray-500">
            &ldquo;{entry.aiPrompt}&rdquo;
          </p>
        )}
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Stats bar                                                          */
/* ------------------------------------------------------------------ */

interface StatsBarProps {
  entries: DesignHistoryEntry[];
}

function StatsBar({ entries }: StatsBarProps) {
  const counts = useMemo(() => {
    const result = { upload: 0, ai: 0, style: 0, template: 0 };
    for (const e of entries) {
      const type = inferDesignType(e);
      if (type in result) result[type as keyof typeof result]++;
    }
    return result;
  }, [entries]);

  const stats = [
    { label: "Uploads", value: counts.upload, icon: Upload, color: "text-blue-500" },
    { label: "AI Generated", value: counts.ai, icon: Sparkles, color: "text-purple-500" },
    { label: "Style Transfers", value: counts.style, icon: Paintbrush, color: "text-pink-500" },
    { label: "Templates", value: counts.template, icon: LayoutTemplate, color: "text-amber-500" },
  ];

  return (
    <motion.div
      variants={fadeUp}
      transition={{ duration: 0.4 }}
      className="grid grid-cols-2 gap-3 sm:grid-cols-4"
    >
      {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white px-4 py-3 dark:border-gray-800 dark:bg-gray-900"
          >
            <div className={clsx("flex h-9 w-9 items-center justify-center rounded-lg bg-gray-50 dark:bg-gray-800", stat.color)}>
              <stat.icon className="h-4 w-4" />
            </div>
            <div>
              <p className="text-lg font-bold text-gray-900 dark:text-gray-100">{stat.value}</p>
              <p className="text-[11px] text-gray-500 dark:text-gray-400">{stat.label}</p>
            </div>
          </div>
      ))}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function MyDesignsPage() {
  const entries = useDesignHistory((s) => s.entries);
  const removeEntry = useDesignHistory((s) => s.removeEntry);
  const clearHistory = useDesignHistory((s) => s.clearHistory);

  const [filter, setFilter] = useState<DesignFilter>("all");
  const [sort, setSort] = useState<SortOrder>("newest");
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const filtered = useMemo(() => {
    let result = [...entries];

    // Filter
    if (filter !== "all") {
      result = result.filter((e) => inferDesignType(e) === filter);
    }

    // Sort
    result.sort((a, b) =>
      sort === "newest" ? b.createdAt - a.createdAt : a.createdAt - b.createdAt
    );

    return result;
  }, [entries, filter, sort]);

  const handleRemove = useCallback(
    (id: string) => {
      removeEntry(id);
      toast.info("Design removed");
    },
    [removeEntry]
  );

  // Empty state
  if (entries.length === 0) {
    return (
      <motion.div
        className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6 lg:px-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <EmptyDesignsIllustration className="mx-auto h-40 w-48" />
        <h1 className="mt-4 text-2xl font-bold text-gray-900 dark:text-gray-100">
          No designs yet
        </h1>
        <p className="mt-2 text-gray-500 dark:text-gray-400">
          Your design gallery is empty. Create designs by uploading images, generating with AI, or applying style transfers.
        </p>
        <Link href={ROUTES.products}>
          <Button className="mt-6">Start Creating</Button>
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
      initial="hidden"
      animate="visible"
      variants={stagger}
    >
      {/* Header */}
      <motion.div variants={fadeUp} transition={{ duration: 0.4 }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 dark:bg-brand-950">
              <Palette className="h-5 w-5 text-brand-600 dark:text-brand-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                My Designs
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {entries.length} design{entries.length !== 1 ? "s" : ""} in your gallery
              </p>
            </div>
          </div>

          {/* Clear all */}
          <AnimatePresence mode="wait">
            {showClearConfirm ? (
              <motion.div
                key="confirm"
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                className="flex items-center gap-2"
              >
                <span className="text-xs text-red-600 dark:text-red-400">Clear all designs?</span>
                <button
                  onClick={() => {
                    clearHistory();
                    setShowClearConfirm(false);
                    toast.info("All designs cleared");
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
              </motion.div>
            ) : (
              <motion.button
                key="clear"
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                onClick={() => setShowClearConfirm(true)}
                className="flex items-center gap-1.5 text-xs text-gray-400 transition-colors hover:text-red-500 dark:text-gray-500 dark:hover:text-red-400"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear all
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Stats bar */}
      <div className="mt-6">
        <StatsBar entries={entries} />
      </div>

      {/* Toolbar: filter + sort */}
      <motion.div
        variants={fadeUp}
        transition={{ duration: 0.4 }}
        className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
      >
        {/* Filter pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto">
          <Filter className="mr-1 h-4 w-4 shrink-0 text-gray-400 dark:text-gray-500" />
          {FILTER_OPTIONS.map((opt) => {
            const isActive = filter === opt.value;
            const count =
              opt.value === "all"
                ? entries.length
                : entries.filter((e) => inferDesignType(e) === opt.value).length;

            return (
              <button
                key={opt.value}
                onClick={() => setFilter(opt.value)}
                className={clsx(
                  "flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all",
                  isActive
                    ? "bg-brand-600 text-white shadow-sm"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700"
                )}
              >
                <opt.icon className="h-3 w-3" />
                {opt.label}
                <span
                  className={clsx(
                    "rounded-full px-1.5 py-0.5 text-[10px]",
                    isActive
                      ? "bg-white/20"
                      : "bg-gray-200 text-gray-500 dark:bg-gray-700 dark:text-gray-500"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Sort */}
        <button
          onClick={() => setSort((s) => (s === "newest" ? "oldest" : "newest"))}
          className="flex shrink-0 items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-400 dark:hover:bg-gray-800"
        >
          {sort === "newest" ? (
            <ArrowDownAZ className="h-3.5 w-3.5" />
          ) : (
            <ArrowUpAZ className="h-3.5 w-3.5" />
          )}
          {sort === "newest" ? "Newest first" : "Oldest first"}
        </button>
      </motion.div>

      {/* Filtered empty state */}
      {filtered.length === 0 && filter !== "all" && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-gray-500 dark:text-gray-400">
            No {getTypeLabel(filter).toLowerCase()} designs found.
          </p>
          <button
            onClick={() => setFilter("all")}
            className="mt-2 text-sm font-medium text-brand-600 hover:text-brand-700 dark:text-brand-400"
          >
            Show all designs
          </button>
        </motion.div>
      )}

      {/* Design grid */}
      <motion.div
        variants={stagger}
        className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((entry) => (
            <DesignCard key={entry.id} entry={entry} onRemove={handleRemove} />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Tip */}
      <motion.div
        variants={fadeUp}
        transition={{ duration: 0.4 }}
        className="mt-8 flex items-start gap-3 rounded-xl border border-brand-100 bg-brand-50/50 p-4 dark:border-brand-900 dark:bg-brand-950/30"
      >
        <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
        <div>
          <p className="text-sm font-medium text-brand-900 dark:text-brand-200">
            Tip: Apply designs to any product
          </p>
          <p className="mt-0.5 text-xs text-brand-700 dark:text-brand-400">
            Hover over any design and click &ldquo;Use Design&rdquo; to open it in the Design Studio.
            You can also access your designs from the History tab inside any product&apos;s design editor.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
