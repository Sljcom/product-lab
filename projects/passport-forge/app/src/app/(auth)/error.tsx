"use client";

import { useEffect } from "react";
import Link from "next/link";
import ErrorStateIllustration from "@/components/illustrations/ErrorState";
import Button from "@/components/ui/Button";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function AuthError({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error("Auth error:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-snow flex items-center justify-center px-4">
      <div className="text-center max-w-sm">
        <ErrorStateIllustration className="w-36 h-auto mx-auto mb-6" />
        <h2 className="font-serif text-xl text-ink mb-2">
          Authentication error
        </h2>
        <p className="text-sm text-slate mb-6">
          Something went wrong during sign in. Please try again.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Button onClick={reset} size="sm">Try again</Button>
          <Link href="/login">
            <Button variant="secondary" size="sm">Back to login</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
