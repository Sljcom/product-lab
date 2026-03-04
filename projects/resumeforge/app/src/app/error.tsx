"use client";

import Button from "@/components/ui/Button";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="text-2xl font-bold text-gray-900">Something went wrong</h1>
      <p className="mt-2 text-gray-500">
        {error.message || "An unexpected error occurred. Please try again."}
      </p>
      <Button variant="primary" className="mt-6" onClick={reset}>
        Try Again
      </Button>
    </div>
  );
}
