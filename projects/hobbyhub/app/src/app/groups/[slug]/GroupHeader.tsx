"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import type { Database } from "@/types/database";

type Group = Database["public"]["Tables"]["groups"]["Row"];

interface GroupHeaderProps {
  group: Group;
  isMember: boolean;
  isOrganizer: boolean;
  slug: string;
}

export function GroupHeader({ group, isMember, isOrganizer, slug }: GroupHeaderProps) {
  const [joining, setJoining] = useState(false);
  const [copied, setCopied] = useState(false);
  const router = useRouter();

  async function handleJoin() {
    setJoining(true);
    const res = await fetch(`/api/groups/${slug}/join`, { method: "POST" });
    if (res.ok) {
      router.refresh();
    } else if (res.status === 401) {
      router.push(`/auth?redirect=/groups/${slug}`);
    }
    setJoining(false);
  }

  function handleCopyLink() {
    navigator.clipboard.writeText(`${window.location.origin}/groups/${slug}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div>
      {group.cover_image_url && (
        <img
          src={group.cover_image_url}
          alt={group.name}
          className="mb-4 h-48 w-full rounded-xl object-cover"
        />
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{group.name}</h1>
          <p className="mt-1 text-sm text-gray-500">
            {group.member_count} member{group.member_count !== 1 ? "s" : ""} &middot;{" "}
            {group.category} &middot; {group.location}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {!isMember && (
            <Button onClick={handleJoin} disabled={joining}>
              {joining ? "Joining..." : "Join Group"}
            </Button>
          )}
          {isOrganizer && (
            <>
              <Link href={`/groups/${slug}/events/new`}>
                <Button variant="secondary">Create Event</Button>
              </Link>
              <Link href={`/groups/${slug}/edit`}>
                <Button variant="outline" size="sm">
                  Edit Group
                </Button>
              </Link>
            </>
          )}
          <Button variant="outline" size="sm" onClick={handleCopyLink}>
            {copied ? "Copied!" : "Share"}
          </Button>
        </div>
      </div>
    </div>
  );
}
