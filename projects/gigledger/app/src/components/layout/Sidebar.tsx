"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { clsx } from "clsx";
import {
  LayoutDashboard,
  TrendingUp,
  Receipt,
  Car,
  Calculator,
  Settings,
  LogOut,
  Star,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { LogoWordmark } from "@/components/illustrations/Logo";

interface NavItem {
  href: string;
  label: string;
  icon: typeof LayoutDashboard;
}

const NAV_ITEMS: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/income", label: "Income", icon: TrendingUp },
  { href: "/expenses", label: "Expenses", icon: Receipt },
  { href: "/mileage", label: "Mileage", icon: Car },
  { href: "/tax", label: "Tax", icon: Calculator },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  return (
    <aside className="hidden md:flex flex-col w-56 shrink-0 bg-white border-r border-gray-200 h-screen sticky top-0">
      {/* Logo */}
      <div className="px-4 py-5 border-b border-gray-200">
        <Link href="/dashboard" aria-label="GigLedger home">
          <LogoWordmark />
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1" aria-label="Main navigation">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-sage",
                active
                  ? "bg-sage-100 text-sage-dark"
                  : "text-gray-700 hover:bg-gray-100"
              )}
              aria-current={active ? "page" : undefined}
            >
              <Icon
                size={18}
                className={active ? "text-sage" : "text-gray-400"}
              />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Bottom actions */}
      <div className="px-3 py-4 border-t border-gray-200 space-y-1">
        <Link
          href="/upgrade"
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-amber-gig hover:bg-amber-gig-light transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-gig"
        >
          <Star size={18} />
          Upgrade to Pro
        </Link>
        <Link
          href="/settings"
          className={clsx(
            "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
            "focus:outline-none focus-visible:ring-2 focus-visible:ring-sage",
            pathname.startsWith("/settings")
              ? "bg-sage-100 text-sage-dark"
              : "text-gray-700 hover:bg-gray-100"
          )}
        >
          <Settings size={18} className={pathname.startsWith("/settings") ? "text-sage" : "text-gray-400"} />
          Settings
        </Link>
        <button
          onClick={handleSignOut}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sage"
        >
          <LogOut size={18} className="text-gray-400" />
          Sign out
        </button>
      </div>
    </aside>
  );
}
