"use client";

import { useEffect } from "react";
import Link from "next/link";
import ErrorStateIllustration from "@/components/illustrations/ErrorState";
import Button from "@/components/ui/Button";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function MarketingError({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error("Page error:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-snow flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <ErrorStateIllustration className="w-40 h-auto mx-auto mb-6" />
        <h2 className="font-serif text-xl text-ink mb-2">
          Page failed to load
        </h2>
        <p className="text-sm text-slate mb-6">
          An unexpected error occurred. Please try again or return to the homepage.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Button onClick={reset} size="sm">Try again</Button>
          <Link href="/">
            <Button variant="secondary" size="sm">Homepage</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
