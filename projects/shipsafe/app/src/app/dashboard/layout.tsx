"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Clock, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

const SIDEBAR_LINKS = [
  { href: "/dashboard", label: "Overview", Icon: BarChart3 },
  { href: "/dashboard/history", label: "Scan History", Icon: Clock },
  { href: "/dashboard/settings", label: "Settings", Icon: Settings },
] as const;

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-[calc(100vh-120px)]">
      {/* Mobile tab bar */}
      <div className="border-b border-gray-200 bg-white md:hidden">
        <div className="flex overflow-x-auto px-4">
          {SIDEBAR_LINKS.map(({ href, label, Icon }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-1.5 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition-colors",
                pathname === href
                  ? "border-indigo text-indigo"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              )}
            >
              <Icon className="size-4" />
              {label}
            </Link>
          ))}
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl">
        {/* Desktop sidebar */}
        <aside className="hidden w-56 shrink-0 border-r border-gray-200 md:block">
          <nav className="sticky top-16 space-y-1 p-4">
            {SIDEBAR_LINKS.map(({ href, label, Icon }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  pathname === href
                    ? "bg-indigo-subtle text-indigo"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                )}
              >
                <Icon className="size-4" />
                {label}
              </Link>
            ))}
          </nav>
        </aside>

        {/* Main content */}
        <div className="flex-1">{children}</div>
      </div>
    </div>
  );
}
