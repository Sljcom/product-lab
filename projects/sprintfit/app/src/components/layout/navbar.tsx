"use client";

import { Avatar } from "@/components/ui/avatar";
import { useAuth } from "@/features/auth/use-auth";
import { NotificationBell } from "@/features/notifications/notification-bell";
import { Zap } from "lucide-react";
import Link from "next/link";

export function Navbar() {
  const { profile } = useAuth();

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur dark:border-gray-800 dark:bg-gray-950/95">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <Link href="/dashboard" className="flex items-center gap-2">
          <Zap className="h-6 w-6 text-emerald-600" />
          <span className="text-lg font-bold text-gray-900 dark:text-gray-100">
            SprintFit
          </span>
        </Link>

        <div className="flex items-center gap-3">
          <NotificationBell />
          {profile && (
            <Link href="/profile">
              <Avatar src={profile.avatar_url} name={profile.display_name} size="sm" />
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
