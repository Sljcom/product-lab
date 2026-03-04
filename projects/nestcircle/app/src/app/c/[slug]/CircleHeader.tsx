"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { joinCircle } from "@/app/actions/circle";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { CIRCLE_CATEGORIES } from "@/lib/constants";
import { Users, Settings, Link as LinkIcon, Check, Copy } from "lucide-react";
import type { Circle, Member } from "@/types/database";
import Link from "next/link";

interface CircleHeaderProps {
  circle: Circle;
  memberCount: number;
  membership: Member | null;
  userId: string | null;
}

function CircleHeader({ circle, memberCount, membership, userId }: CircleHeaderProps) {
  const [joining, setJoining] = useState(false);
  const [copied, setCopied] = useState(false);
  const router = useRouter();
  const cat = CIRCLE_CATEGORIES.find((c) => c.value === circle.category);
  const isOwner = membership?.role === "owner";
  const isAdmin = membership?.role === "admin" || isOwner;

  async function handleJoin() {
    if (!userId) {
      router.push(`/signup?redirect=/c/${circle.slug}`);
      return;
    }
    setJoining(true);
    await joinCircle(circle.id);
    router.refresh();
    setJoining(false);
  }

  function handleCopyInvite() {
    navigator.clipboard.writeText(`${window.location.origin}/c/${circle.slug}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-5xl px-4 py-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="text-3xl">{cat?.emoji ?? "\u{1F4AC}"}</span>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{circle.name}</h1>
                <div className="mt-1 flex items-center gap-3 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {memberCount} {memberCount === 1 ? "member" : "members"}
                  </span>
                  {cat && <Badge>{cat.label}</Badge>}
                </div>
              </div>
            </div>
            {circle.description && (
              <p className="mt-3 max-w-xl text-sm text-gray-600">{circle.description}</p>
            )}
          </div>

          <div className="flex items-center gap-2">
            {membership ? (
              <>
                <Button variant="secondary" size="sm" onClick={handleCopyInvite}>
                  {copied ? <Check className="mr-1 h-4 w-4" /> : <Copy className="mr-1 h-4 w-4" />}
                  {copied ? "Copied!" : "Invite Link"}
                </Button>
                {isAdmin && (
                  <Link href={`/c/${circle.slug}/settings`}>
                    <Button variant="ghost" size="sm">
                      <Settings className="h-4 w-4" />
                    </Button>
                  </Link>
                )}
              </>
            ) : (
              <>
                <Button onClick={handleJoin} loading={joining}>
                  Join Circle
                </Button>
                {!userId && (
                  <p className="text-xs text-gray-500">Viewing as guest</p>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CircleHeader;
