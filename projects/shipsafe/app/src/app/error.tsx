"use client";

import { EmptyState } from "@/components/EmptyState";
import { Button } from "@/components/ui/Button";

interface ErrorPageProps {
  reset: () => void;
}

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <div className="py-20">
      <EmptyState
        variant="error"
        title="Something went wrong"
        description="We're looking into it. Please try again in a moment."
        action={
          <Button onClick={reset}>Try Again</Button>
        }
      />
    </div>
  );
}
