"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Menu, X, Settings, Heart, Search } from "lucide-react";
import { useCart } from "@/features/cart/useCart";
import { useWishlist } from "@/features/wishlist/useWishlist";
import { MerchMakerLogo } from "@/components/MerchMakerLogo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SearchModal, useSearchShortcut } from "@/components/SearchModal";
import { ROUTES, APP_NAME } from "@/lib/constants";

const NAV_LINKS = [
  { href: ROUTES.products, label: "Products" },
  { href: ROUTES.myDesigns, label: "My Designs" },
  { href: ROUTES.orders, label: "My Orders" },
] as const;

const MOBILE_NAV_LINKS = [
  ...NAV_LINKS,
  { href: ROUTES.wishlist, label: "Wishlist" },
  { href: ROUTES.settings, label: "Settings" },
  { href: ROUTES.auth, label: "Sign In" },
] as const;

function formatBadgeCount(count: number): string {
  return count > 9 ? "9+" : String(count);
}

interface AnimatedBadgeProps {
  count: number;
  color: "brand" | "red";
}

function AnimatedBadge({ count, color }: AnimatedBadgeProps) {
  if (count <= 0) return null;

  const bgClass = color === "brand" ? "bg-brand-600" : "bg-red-500";

  return (
    <motion.span
      key={count}
      initial={{ scale: 0.5, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 500, damping: 15 }}
      className={clsx(
        "absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-xs font-bold text-white",
        bgClass
      )}
    >
      {formatBadgeCount(count)}
    </motion.span>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const totalItems = useCart((s) => s.totalItems);
  const wishlistTotal = useWishlist((s) => s.totalItems);
  const { open: searchOpen, setOpen: setSearchOpen } = useSearchShortcut();
  const pathname = usePathname();
  const itemCount = totalItems();
  const wishlistCount = wishlistTotal();

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/80 backdrop-blur-md dark:border-gray-800 dark:bg-gray-950/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href={ROUTES.home} className="flex items-center gap-2">
          <MerchMakerLogo size={32} />
          <span className="text-lg font-bold text-gray-900 dark:text-gray-100">{APP_NAME}</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href || pathname.startsWith(link.href + "/");
            return (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  "text-sm font-medium transition-colors",
                  isActive
                    ? "text-brand-600 dark:text-brand-400"
                    : "text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1">
          {/* Search trigger */}
          <button
            onClick={() => setSearchOpen(true)}
            className="hidden items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-sm text-gray-400 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:text-gray-600 sm:inline-flex dark:border-gray-700 dark:bg-gray-800 dark:text-gray-500 dark:hover:border-gray-600 dark:hover:bg-gray-700 dark:hover:text-gray-300"
            aria-label="Search"
          >
            <Search className="h-4 w-4" />
            <span className="max-w-[120px] truncate">Search...</span>
            <kbd className="rounded border border-gray-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-gray-400 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-500">
              &#8984;K
            </kbd>
          </button>

          {/* Mobile search icon */}
          <button
            onClick={() => setSearchOpen(true)}
            className="rounded-lg p-2 text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 sm:hidden dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"
            aria-label="Search"
          >
            <Search className="h-5 w-5" />
          </button>

          <ThemeToggle />

          <Link
            href={ROUTES.wishlist}
            className="relative rounded-lg p-2 text-gray-600 transition-colors hover:bg-gray-100 hover:text-red-400 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-red-400"
            aria-label="Wishlist"
          >
            <Heart className="h-5 w-5" />
            <AnimatedBadge count={wishlistCount} color="red" />
          </Link>

          <Link
            href={ROUTES.settings}
            className="rounded-lg p-2 text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"
            aria-label="Settings"
          >
            <Settings className="h-5 w-5" />
          </Link>

          <Link
            href={ROUTES.cart}
            className="relative rounded-lg p-2 text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"
            aria-label="Shopping cart"
          >
            <ShoppingCart className="h-5 w-5" />
            <AnimatedBadge count={itemCount} color="brand" />
          </Link>

          <Link
            href={ROUTES.auth}
            className="ml-2 hidden rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800 md:inline-flex"
          >
            Sign In
          </Link>

          <button
            className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="overflow-hidden border-t border-gray-200 dark:border-gray-800 md:hidden"
            aria-hidden={!mobileOpen}
          >
            <nav className="flex flex-col gap-1 px-4 py-3">
              {MOBILE_NAV_LINKS.map((link, index) => {
                const isActive = pathname === link.href || pathname.startsWith(link.href + "/");
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.15 }}
                  >
                    <Link
                      href={link.href}
                      className={clsx(
                        "block rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-400"
                          : "text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
                      )}
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
