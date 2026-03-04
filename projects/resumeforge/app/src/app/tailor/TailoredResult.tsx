"use client";

import clsx from "clsx";
import { useState } from "react";

interface TailoredResultProps {
  originalText: string;
  tailoredText: string;
}

function TailoredResult({ originalText, tailoredText }: TailoredResultProps) {
  const [view, setView] = useState<"side-by-side" | "tailored">("side-by-side");

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Tailored Resume</h3>
        <div className="flex rounded-lg border border-gray-200">
          <button
            className={clsx(
              "px-3 py-1 text-xs font-medium transition-colors",
              view === "side-by-side"
                ? "bg-primary text-white"
                : "text-gray-600 hover:bg-gray-50"
            )}
            onClick={() => setView("side-by-side")}
          >
            Side by Side
          </button>
          <button
            className={clsx(
              "px-3 py-1 text-xs font-medium transition-colors",
              view === "tailored"
                ? "bg-primary text-white"
                : "text-gray-600 hover:bg-gray-50"
            )}
            onClick={() => setView("tailored")}
          >
            Tailored Only
          </button>
        </div>
      </div>

      {view === "side-by-side" ? (
        <div className="grid gap-4 lg:grid-cols-2">
          <ResumePane title="Original" text={originalText} variant="muted" />
          <ResumePane title="Tailored" text={tailoredText} variant="highlight" />
        </div>
      ) : (
        <ResumePane title="Tailored Resume" text={tailoredText} variant="highlight" />
      )}
    </div>
  );
}

function ResumePane({
  title,
  text,
  variant,
}: {
  title: string;
  text: string;
  variant: "muted" | "highlight";
}) {
  return (
    <div
      className={clsx(
        "rounded-xl border p-4",
        variant === "muted"
          ? "border-gray-200 bg-gray-50"
          : "border-primary/30 bg-blue-50/30"
      )}
    >
      <p
        className={clsx(
          "mb-3 text-xs font-semibold uppercase tracking-wide",
          variant === "muted" ? "text-gray-400" : "text-primary"
        )}
      >
        {title}
      </p>
      <div className="max-h-[500px] overflow-y-auto whitespace-pre-wrap text-sm leading-relaxed text-gray-800">
        {text}
      </div>
    </div>
  );
}

export default TailoredResult;
