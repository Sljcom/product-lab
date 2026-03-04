"use client";

import { ServerErrorIllustration } from "@/components/illustrations/ServerErrorIllustration";
import { Button } from "@/components/ui/Button";

interface ErrorPageProps {
  reset: () => void;
}

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <ServerErrorIllustration className="mb-8 w-48" />
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
        Something went wrong
      </h1>
      <p className="mt-2 max-w-md text-slate-500 dark:text-slate-400">
        Something went wrong on our end. We&apos;re looking into it.
      </p>
      <Button className="mt-6" onClick={reset}>
        Try again
      </Button>
    </div>
  );
}
