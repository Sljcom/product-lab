"use client";

import { useEffect } from "react";
import { RefreshCw, Home } from "lucide-react";
import ErrorStateIllustration from "@/components/illustrations/ErrorState";
import Button from "@/components/ui/Button";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function DashboardError({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error("Dashboard error:", error);
  }, [error]);

  return (
    <div className="flex-1 flex items-center justify-center py-16">
      <div className="text-center max-w-md">
        <ErrorStateIllustration className="w-40 h-auto mx-auto mb-6" />
        <h2 className="font-serif text-xl text-ink mb-2">
          Something went wrong
        </h2>
        <p className="text-sm text-slate mb-6">
          This page encountered an error. Your data is safe — try reloading
          or navigate to another section.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Button onClick={reset} size="sm">
            <RefreshCw className="w-4 h-4" />
            Retry
          </Button>
          <a href="/dashboard">
            <Button variant="secondary" size="sm">
              <Home className="w-4 h-4" />
              Dashboard
            </Button>
          </a>
        </div>
        {error.digest && (
          <p className="mt-4 text-xs text-slate/60 font-mono">
            Ref: {error.digest}
          </p>
        )}
      </div>
    </div>
  );
}
