"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Rss, Bookmark, Clock, FolderOpen, Search, Settings } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { LogoWithText } from "@/components/illustrations/Logo";
import { cn } from "@/lib/utils";
import type { SubscriptionTier } from "@/types/common";

interface SidebarProps {
  userEmail: string;
  tier: SubscriptionTier;
}

const navItems = [
  { href: "/feed", label: "Feed", icon: Rss },
  { href: "/bookmarks", label: "Bookmarks", icon: Bookmark },
  { href: "/read-later", label: "Read Later", icon: Clock },
  { href: "/collections", label: "Collections", icon: FolderOpen },
  { href: "/search", label: "Search", icon: Search },
  { href: "/settings", label: "Settings", icon: Settings },
];

const tierVariant: Record<SubscriptionTier, "default" | "primary" | "success"> = {
  free: "default",
  plus: "primary",
  pro: "success",
};

export default function Sidebar({ userEmail, tier }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex flex-col w-64 shrink-0 border-r border-gray-200 bg-white h-screen sticky top-0">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-gray-100">
        <LogoWithText size={26} />
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1" aria-label="App navigation">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                isActive
                  ? "bg-indigo-50 text-indigo-700 font-medium"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              )}
              aria-current={isActive ? "page" : undefined}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* User info */}
      <div className="px-4 py-4 border-t border-gray-100">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs text-gray-500 truncate">{userEmail}</p>
          <Badge variant={tierVariant[tier]} className="shrink-0 capitalize">
            {tier}
          </Badge>
        </div>
      </div>
    </aside>
  );
}
