"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  BarChart3,
  Settings,
  FileSpreadsheet,
  CreditCard,
  X,
} from "lucide-react";
import clsx from "clsx";
import Logo from "@/components/brand/Logo";
import Badge from "@/components/ui/Badge";

interface SidebarProps {
  plan?: string;
  productCount?: number;
  productLimit?: number;
  open?: boolean;
  onClose?: () => void;
}

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/products", label: "Products", icon: Package },
  { href: "/analytics", label: "Analytics", icon: BarChart3, pro: true },
  { href: "/import", label: "CSV Import", icon: FileSpreadsheet, studio: true },
  { href: "/billing", label: "Billing", icon: CreditCard },
  { href: "/settings", label: "Settings", icon: Settings },
];

function Sidebar({ plan = "free", productCount = 0, productLimit = 10, open = false, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={onClose} aria-hidden="true" />
      )}

      <aside
        className={clsx(
          "fixed top-0 left-0 z-50 h-full w-64 bg-white border-r border-cloud flex flex-col",
          "transition-transform duration-300 ease-in-out",
          "lg:translate-x-0 lg:static lg:z-auto",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 h-16 border-b border-cloud">
          <Link href="/dashboard">
            <Logo size="sm" />
          </Link>
          <button onClick={onClose} aria-label="Close navigation menu" className="lg:hidden p-1 text-slate hover:text-ink">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname.startsWith(item.href);
            const isLocked =
              (item.pro && plan === "free") || (item.studio && plan !== "studio");

            return (
              <Link
                key={item.href}
                href={isLocked ? "/billing" : item.href}
                className={clsx(
                  "flex items-center gap-3 px-3 py-2.5 rounded-button text-sm font-medium",
                  "transition-colors duration-150",
                  isActive
                    ? "bg-forge-blue text-white"
                    : "text-charcoal hover:bg-mist hover:text-ink",
                  isLocked && "opacity-50",
                )}
              >
                <item.icon className="h-5 w-5 shrink-0" />
                <span className="flex-1">{item.label}</span>
                {item.pro && plan === "free" && <Badge variant="pro">Pro</Badge>}
                {item.studio && plan !== "studio" && <Badge variant="studio">Studio</Badge>}
              </Link>
            );
          })}
        </nav>

        {/* Product count */}
        <div className="px-5 py-4 border-t border-cloud">
          <div className="flex items-center justify-between text-xs text-slate mb-1.5">
            <span>Products</span>
            <span>
              {productCount} / {productLimit === Infinity ? "Unlimited" : productLimit}
            </span>
          </div>
          <div className="h-1.5 bg-mist rounded-pill overflow-hidden">
            <div
              className={clsx(
                "h-full rounded-pill transition-all",
                productCount >= productLimit ? "bg-warning" : "bg-forge-teal",
              )}
              style={{
                width: `${Math.min((productCount / (productLimit === Infinity ? 100 : productLimit)) * 100, 100)}%`,
              }}
            />
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
