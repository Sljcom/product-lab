"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight, Copy, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SeverityBadge } from "./SeverityBadge";
import { CodeBlock } from "./CodeBlock";
import { cn } from "@/lib/utils";
import type { Finding } from "@/types/scan";

interface FindingCardProps {
  finding: Finding;
  defaultOpen?: boolean;
}

const SEVERITY_BORDER = {
  critical: "border-l-critical",
  warning: "border-l-warning",
  info: "border-l-safe",
} as const;

const SEVERITY_BG = {
  critical: "bg-critical-bg/50",
  warning: "bg-warning-bg/50",
  info: "bg-safe-bg/50",
} as const;

export function FindingCard({
  finding,
  defaultOpen = false,
}: FindingCardProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [copied, setCopied] = useState(false);

  async function handleCopyFix() {
    await navigator.clipboard.writeText(finding.fixCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div
      className={cn(
        "rounded-xl border border-gray-200 border-l-4 overflow-hidden transition-shadow hover:shadow-card-hover",
        SEVERITY_BORDER[finding.severity],
        SEVERITY_BG[finding.severity]
      )}
    >
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between gap-3 p-4 text-left"
      >
        <div className="flex items-center gap-3 min-w-0">
          {open ? (
            <ChevronDown className="size-4 shrink-0 text-gray-400" />
          ) : (
            <ChevronRight className="size-4 shrink-0 text-gray-400" />
          )}
          <span className="font-medium text-gray-900 truncate">
            {finding.title}
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {finding.fileName && (
            <span className="hidden text-xs text-gray-400 sm:block">
              {finding.fileName}
              {finding.lineNumber !== null && `:${finding.lineNumber}`}
            </span>
          )}
          <SeverityBadge severity={finding.severity} />
        </div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="space-y-4 border-t border-gray-200/60 px-4 pb-4 pt-3">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                  What this means
                </h4>
                <p className="mt-1 text-sm text-gray-700">
                  {finding.description}
                </p>
              </div>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Why it matters
                </h4>
                <p className="mt-1 text-sm text-gray-700">{finding.impact}</p>
              </div>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                  How to fix it
                </h4>
                <p className="mt-1 text-sm text-gray-700">
                  {finding.fixInstructions}
                </p>
              </div>
              {finding.fixCode && (
                <div>
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Suggested fix
                    </h4>
                    <button
                      onClick={handleCopyFix}
                      className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-indigo transition-colors hover:bg-indigo-subtle"
                    >
                      {copied ? (
                        <>
                          <Check className="size-3" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="size-3" />
                          Copy Fix
                        </>
                      )}
                    </button>
                  </div>
                  <CodeBlock
                    code={finding.fixCode}
                    className="mt-2"
                  />
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
