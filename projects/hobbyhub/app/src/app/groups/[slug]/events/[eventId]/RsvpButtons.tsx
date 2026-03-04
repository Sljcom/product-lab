"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import clsx from "clsx";
import { Button } from "@/components/ui/Button";
import type { RsvpStatus } from "@/types/database";

interface RsvpButtonsProps {
  eventId: string;
  slug: string;
  currentStatus: RsvpStatus | null;
  isMember: boolean;
}

const RSVP_OPTIONS: { status: RsvpStatus; label: string }[] = [
  { status: "going", label: "Going" },
  { status: "maybe", label: "Maybe" },
  { status: "not_going", label: "Can't Make It" },
];

export function RsvpButtons({
  eventId,
  slug,
  currentStatus,
  isMember,
}: RsvpButtonsProps) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState<RsvpStatus | null>(null);

  if (!isMember) {
    return (
      <p className="text-sm text-gray-500">
        <a
          href={`/groups/${slug}`}
          className="font-medium text-blue-600 hover:text-blue-700"
        >
          Join this group
        </a>{" "}
        to RSVP to events.
      </p>
    );
  }

  async function handleRsvp(status: RsvpStatus) {
    setSubmitting(status);

    try {
      const res = await fetch(
        `/api/groups/${slug}/events/${eventId}/rsvp`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status }),
        }
      );

      if (res.ok) {
        router.refresh();
      }
    } finally {
      setSubmitting(null);
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      {RSVP_OPTIONS.map(({ status, label }) => {
        const isActive = currentStatus === status;
        const isLoading = submitting === status;

        return (
          <Button
            key={status}
            variant={isActive ? "primary" : "outline"}
            size="sm"
            disabled={submitting !== null}
            onClick={() => handleRsvp(status)}
            className={clsx(
              isActive &&
                status === "going" &&
                "bg-green-600 hover:bg-green-700",
              isActive &&
                status === "maybe" &&
                "bg-yellow-600 hover:bg-yellow-700",
              isActive &&
                status === "not_going" &&
                "bg-gray-600 hover:bg-gray-700"
            )}
          >
            {isLoading ? "Saving..." : label}
          </Button>
        );
      })}
    </div>
  );
}
