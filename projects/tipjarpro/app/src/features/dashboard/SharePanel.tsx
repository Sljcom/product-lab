"use client";

import { useState } from "react";
import { Copy, Check, ExternalLink } from "lucide-react";
import clsx from "clsx";

interface SharePanelProps {
  slug: string;
  appUrl: string;
}

export default function SharePanel({ slug, appUrl }: SharePanelProps) {
  const pageUrl = `${appUrl}/${slug}`;
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(pageUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: select text
    }
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <h3 className="text-sm font-semibold text-slate-900 mb-3">Your page link</h3>
      <div className="flex items-center gap-2">
        <div className="flex-1 min-w-0 rounded-lg bg-slate-50 border border-slate-200 px-3 py-2.5">
          <p className="text-sm text-indigo-600 font-medium truncate">{pageUrl}</p>
        </div>
        <button
          onClick={handleCopy}
          className={clsx(
            "flex items-center gap-1.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-all shrink-0",
            copied
              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
              : "bg-indigo-600 text-white hover:bg-indigo-700"
          )}
          aria-label="Copy page URL"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              Copy
            </>
          )}
        </button>
        <a
          href={pageUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shrink-0"
          aria-label="Open your page in a new tab"
        >
          <ExternalLink className="h-4 w-4" />
          Preview
        </a>
      </div>
    </div>
  );
}
