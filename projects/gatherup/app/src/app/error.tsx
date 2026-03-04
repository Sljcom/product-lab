"use client";

import { Button } from "@/components/ui/Button";

interface ErrorPageProps {
  error: Error;
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-300">Oops!</h1>
        <p className="mt-4 text-lg text-gray-600">Something went wrong.</p>
        <p className="mt-2 text-sm text-gray-400">{error.message}</p>
        <Button onClick={reset} className="mt-6">
          Try Again
        </Button>
      </div>
    </div>
  );
}
