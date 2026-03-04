"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";

interface RemoveMemberButtonProps {
  slug: string;
  userId: string;
  memberName: string;
}

export function RemoveMemberButton({ slug, userId, memberName }: RemoveMemberButtonProps) {
  const [confirming, setConfirming] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleRemove() {
    setLoading(true);
    const res = await fetch(
      `/api/groups/${slug}/members?userId=${encodeURIComponent(userId)}`,
      { method: "DELETE" }
    );
    if (res.ok) {
      router.refresh();
    }
    setLoading(false);
    setConfirming(false);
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
          variant="danger"
          size="sm"
          onClick={handleRemove}
          disabled={loading}
        >
          {loading ? "..." : "Remove"}
        </Button>
      </div>
    );
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => setConfirming(true)}
      title={`Remove ${memberName}`}
    >
      Remove
    </Button>
  );
}
