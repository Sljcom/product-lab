"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FolderGit2,
  FileText,
  Settings,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import Logo from "@/components/icons/Logo";

interface NavItem {
  href: string;
  label: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: <LayoutDashboard size={20} />,
  },
  {
    href: "/repos",
    label: "Repositories",
    icon: <FolderGit2 size={20} />,
  },
  {
    href: "/reports",
    label: "Reports",
    icon: <FileText size={20} />,
  },
  {
    href: "/settings",
    label: "Settings",
    icon: <Settings size={20} />,
  },
];

interface SidebarProps {
  userAvatar?: string | null;
  userName?: string | null;
  plan?: string;
}

function Sidebar({ userAvatar, userName, plan = "free" }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="hidden w-60 flex-col border-r border-surface-border bg-surface-card lg:flex">
      <div className="flex h-16 items-center border-b border-surface-border-subtle px-5">
        <Logo size="sm" />
      </div>

      <nav className="flex flex-1 flex-col gap-1 p-3">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-150",
                isActive
                  ? "bg-radar-600/10 text-radar-400"
                  : "text-text-secondary hover:bg-surface-elevated hover:text-text-primary",
              )}
            >
              {item.icon}
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-surface-border-subtle p-3">
        <div className="flex items-center gap-3 rounded-lg px-3 py-2.5">
          {userAvatar ? (
            <img
              src={userAvatar}
              alt={userName ?? "User"}
              className="h-8 w-8 rounded-full"
            />
          ) : (
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-elevated text-sm font-medium text-text-secondary">
              {userName?.charAt(0)?.toUpperCase() ?? "U"}
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="truncate text-sm font-medium text-text-primary">
              {userName ?? "User"}
            </p>
            <p className="text-xs capitalize text-text-muted">{plan} plan</p>
          </div>
          <Link
            href="/auth/signout"
            className="rounded-lg p-1 text-text-muted transition-colors hover:bg-surface-elevated hover:text-text-primary"
            aria-label="Sign out"
          >
            <LogOut size={16} />
          </Link>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
