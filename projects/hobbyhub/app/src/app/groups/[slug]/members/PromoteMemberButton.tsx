"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";

interface PromoteMemberButtonProps {
  slug: string;
  userId: string;
  memberName: string;
}

export function PromoteMemberButton({
  slug,
  userId,
  memberName,
}: PromoteMemberButtonProps) {
  const [confirming, setConfirming] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handlePromote() {
    setLoading(true);
    try {
      const res = await fetch(`/api/groups/${slug}/members`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          role: "co_organizer",
        }),
      });

      if (res.ok) {
        router.refresh();
      }
    } finally {
      setLoading(false);
      setConfirming(false);
    }
  }

  if (confirming) {
    return (
      <div className="flex gap-1">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setConfirming(false)}
          disabled={loading}
        >
          Cancel
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={handlePromote}
          disabled={loading}
        >
          {loading ? "..." : "Confirm"}
        </Button>
      </div>
    );
  }

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => setConfirming(true)}
      title={`Promote ${memberName} to Co-organizer`}
    >
      Promote
    </Button>
  );
}
