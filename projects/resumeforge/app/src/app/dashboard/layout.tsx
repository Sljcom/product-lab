import Link from "next/link";
import clsx from "clsx";
import type { ReactNode } from "react";

const navItems = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/history", label: "History" },
  { href: "/dashboard/settings", label: "Settings" },
];

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <Link
          href="/tailor"
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-hover"
        >
          New Tailoring
        </Link>
      </div>
      <nav className="mb-8 flex gap-1 border-b border-gray-200">
        {navItems.map((item) => (
          <DashboardNavLink key={item.href} href={item.href} label={item.label} />
        ))}
      </nav>
      {children}
    </div>
  );
}

function DashboardNavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className={clsx(
        "border-b-2 border-transparent px-4 py-2 text-sm font-medium text-gray-500 hover:border-gray-300 hover:text-gray-700"
      )}
    >
      {label}
    </Link>
  );
}
