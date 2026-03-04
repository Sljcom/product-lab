"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
  className?: string;
}

export function CodeBlock({ code, language, title, className }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className={cn("relative rounded-lg bg-gray-100 border border-gray-200", className)}>
      {title && (
        <div className="flex items-center justify-between border-b border-gray-200 px-4 py-2">
          <span className="text-xs font-medium text-gray-500">
            {title}
            {language && (
              <span className="ml-2 text-gray-400">{language}</span>
            )}
          </span>
          <button
            onClick={handleCopy}
            className="rounded p-1 text-gray-400 transition-colors hover:bg-gray-200 hover:text-gray-600"
            aria-label="Copy code"
          >
            {copied ? (
              <Check className="size-3.5 text-safe" />
            ) : (
              <Copy className="size-3.5" />
            )}
          </button>
        </div>
      )}
      <div className="relative">
        {!title && (
          <button
            onClick={handleCopy}
            className="absolute right-2 top-2 rounded p-1 text-gray-400 transition-colors hover:bg-gray-200 hover:text-gray-600"
            aria-label="Copy code"
          >
            {copied ? (
              <Check className="size-3.5 text-safe" />
            ) : (
              <Copy className="size-3.5" />
            )}
          </button>
        )}
        <pre className="overflow-x-auto p-4 font-mono text-sm leading-relaxed text-gray-800">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
}
