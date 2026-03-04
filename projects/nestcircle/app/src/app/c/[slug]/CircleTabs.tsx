"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { MessageSquare, Calendar, FolderOpen, Users } from "lucide-react";

interface CircleTabsProps {
  slug: string;
}

function CircleTabs({ slug }: CircleTabsProps) {
  const pathname = usePathname();
  const base = `/c/${slug}`;

  const tabs = [
    { label: "Discussions", href: `${base}/discussions`, icon: MessageSquare },
    { label: "Events", href: `${base}/events`, icon: Calendar },
    { label: "Resources", href: `${base}/resources`, icon: FolderOpen },
    { label: "Members", href: `${base}/members`, icon: Users },
  ];

  return (
    <div className="border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-5xl px-4">
        <nav className="flex gap-1 overflow-x-auto" role="tablist">
          {tabs.map((tab) => {
            const isActive = pathname.startsWith(tab.href);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                role="tab"
                aria-selected={isActive}
                className={cn(
                  "flex items-center gap-2 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition-colors",
                  isActive
                    ? "border-amber-600 text-amber-700"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                )}
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

export default CircleTabs;
