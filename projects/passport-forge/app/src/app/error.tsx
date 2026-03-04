"use client";

import { useEffect } from "react";
import ErrorStateIllustration from "@/components/illustrations/ErrorState";
import Button from "@/components/ui/Button";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error("Unhandled error:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-snow flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <ErrorStateIllustration className="w-48 h-auto mx-auto mb-8" />
        <h1 className="font-serif text-2xl text-ink mb-2">
          Something went wrong
        </h1>
        <p className="text-sm text-slate mb-6">
          An unexpected error occurred. Don&apos;t worry — your data is safe.
          Try again, or head back to the dashboard.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Button onClick={reset}>Try again</Button>
          <a href="/dashboard">
            <Button variant="secondary">Go to dashboard</Button>
          </a>
        </div>
        {error.digest && (
          <p className="mt-6 text-xs text-slate/60 font-mono">
            Error reference: {error.digest}
          </p>
        )}
      </div>
    </div>
  );
}
