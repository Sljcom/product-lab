"use client";

import Link from "next/link";
import { Lock, FileText } from "lucide-react";
import clsx from "clsx";

interface FeedPost {
  id: string;
  title: string;
  body: string;
  visibility: "public" | "supporters" | "tier";
  published_at: string | null;
}

interface ContentFeedProps {
  posts: FeedPost[];
  creatorSlug: string;
}

function getPreview(html: string, maxLen = 200): string {
  // Strip HTML tags for preview
  const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  if (text.length <= maxLen) return text;
  return text.slice(0, maxLen).trimEnd() + "…";
}

export default function ContentFeed({ posts, creatorSlug }: ContentFeedProps) {
  if (posts.length === 0) return null;

  return (
    <section aria-label="Creator posts">
      <h2 className="mb-4 text-lg font-semibold text-slate-900">Recent posts</h2>
      <div className="space-y-3">
        {posts.map((post) => {
          const isGated = post.visibility !== "public";
          const publishedAt = post.published_at
            ? new Date(post.published_at).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })
            : null;

          return (
            <div
              key={post.id}
              className={clsx(
                "rounded-xl border bg-white p-5 transition-shadow",
                isGated ? "border-slate-200" : "border-slate-200 hover:shadow-sm"
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    {isGated && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700">
                        <Lock className="h-3 w-3" />
                        {post.visibility === "tier" ? "Tier exclusive" : "Supporters only"}
                      </span>
                    )}
                    {publishedAt && (
                      <span className="text-xs text-slate-400">{publishedAt}</span>
                    )}
                  </div>

                  <h3 className="font-semibold text-slate-900 leading-tight">
                    {post.title}
                  </h3>

                  {!isGated ? (
                    <p className="mt-1 text-sm text-slate-500 line-clamp-2">
                      {getPreview(post.body)}
                    </p>
                  ) : (
                    <p className="mt-1 text-sm text-slate-400 italic">
                      Support {creatorSlug ? `this creator` : "to read"} to unlock this post.
                    </p>
                  )}
                </div>

                <FileText className="mt-1 h-5 w-5 shrink-0 text-slate-300" />
              </div>

              {!isGated && (
                <Link
                  href={`/post/${post.id}`}
                  className="mt-3 inline-block text-xs font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
                >
                  Read more →
                </Link>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
