"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface SettingsLayoutProps {
  children: ReactNode;
}

const tabs = [
  { href: "/settings/account", label: "Account" },
  { href: "/settings/subscription", label: "Subscription" },
  { href: "/settings/import-export", label: "Import & Export" },
  { href: "/settings/privacy", label: "Privacy" },
  { href: "/settings/danger", label: "Danger Zone" },
];

export default function SettingsLayout({ children }: SettingsLayoutProps) {
  const pathname = usePathname();

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <h1 className="text-xl font-semibold text-gray-900 mb-6">Settings</h1>

      {/* Horizontal tabs (mobile scroll, desktop row) */}
      <div className="border-b border-gray-200 mb-8">
        <nav
          className="flex gap-1 overflow-x-auto scrollbar-none -mb-px"
          aria-label="Settings navigation"
        >
          {tabs.map(({ href, label }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "whitespace-nowrap px-4 py-2 text-sm font-medium border-b-2 transition-colors",
                  isActive
                    ? "border-indigo-600 text-indigo-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                )}
                aria-current={isActive ? "page" : undefined}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </div>

      {children}
    </div>
  );
}
