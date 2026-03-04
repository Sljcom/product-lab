"use client";

import { useState, useEffect, useCallback, useMemo, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, MapPin, Clock } from "lucide-react";
import { ROUTES } from "@/lib/constants";

/* ---------- Types ---------- */

interface RecentOrder {
  id: number;
  name: string;
  location: string;
  product: string;
  productSlug: string;
  imageUrl: string;
  timeAgo: string;
}

/* ---------- Simulated data ---------- */

const FIRST_NAMES = [
  "Alex", "Jordan", "Sam", "Taylor", "Casey", "Morgan", "Riley",
  "Jamie", "Quinn", "Avery", "Cameron", "Dakota", "Emery", "Finley",
  "Harper", "Hayden", "Jessie", "Kendall", "Logan", "Parker",
  "Reese", "Rowan", "Sage", "Skyler", "Drew", "Blake", "Charlie",
];

const LOCATIONS = [
  "New York, US", "London, UK", "Berlin, DE", "Toronto, CA",
  "Sydney, AU", "Amsterdam, NL", "Paris, FR", "Tokyo, JP",
  "Stockholm, SE", "Auckland, NZ", "Dublin, IE", "Barcelona, ES",
  "Melbourne, AU", "Portland, US", "Austin, US", "Denver, US",
  "Chicago, US", "Seattle, US", "Miami, US", "Boston, US",
  "Nashville, US", "Lisbon, PT", "Copenhagen, DK", "Oslo, NO",
];

const PRODUCTS = [
  { name: "Galaxy Cat T-Shirt", slug: "t-shirts", img: "/icons/icon-192x192.png" },
  { name: "Custom Pet Mug", slug: "mugs", img: "/icons/icon-192x192.png" },
  { name: "Retro Sunset Hoodie", slug: "hoodies", img: "/icons/icon-192x192.png" },
  { name: "AI Art Phone Case", slug: "phone-cases", img: "/icons/icon-192x192.png" },
  { name: "Pop Art Sticker Pack", slug: "stickers", img: "/icons/icon-192x192.png" },
  { name: "Mountain Landscape Tote", slug: "tote-bags", img: "/icons/icon-192x192.png" },
  { name: "Watercolor Portrait Mug", slug: "mugs", img: "/icons/icon-192x192.png" },
  { name: "Pixel Art Cat Hoodie", slug: "hoodies", img: "/icons/icon-192x192.png" },
  { name: "Custom Line Art Tee", slug: "t-shirts", img: "/icons/icon-192x192.png" },
  { name: "Space Explorer Stickers", slug: "stickers", img: "/icons/icon-192x192.png" },
  { name: "Cartoon Dog Phone Case", slug: "phone-cases", img: "/icons/icon-192x192.png" },
  { name: "Abstract Pattern Tote", slug: "tote-bags", img: "/icons/icon-192x192.png" },
];

const TIME_AGOS = [
  "2 minutes ago", "5 minutes ago", "8 minutes ago",
  "12 minutes ago", "15 minutes ago", "18 minutes ago",
  "23 minutes ago", "27 minutes ago", "32 minutes ago",
  "41 minutes ago", "1 hour ago",
];

/** Simple seeded random to avoid hydration mismatches */
function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0x7fffffff;
    return s / 0x7fffffff;
  };
}

function generateOrder(index: number): RecentOrder {
  const rand = seededRandom(index * 7919 + 31);
  const firstName = FIRST_NAMES[Math.floor(rand() * FIRST_NAMES.length)] as string;
  const location = LOCATIONS[Math.floor(rand() * LOCATIONS.length)] as string;
  const product = PRODUCTS[Math.floor(rand() * PRODUCTS.length)] as (typeof PRODUCTS)[number];
  const timeAgo = TIME_AGOS[Math.floor(rand() * TIME_AGOS.length)] as string;

  return {
    id: index,
    name: firstName,
    location,
    product: product.name,
    productSlug: product.slug,
    imageUrl: product.img,
    timeAgo,
  };
}

/* ---------- Pages where we show notifications ---------- */

/** Only show on browsing/discovery pages, not on checkout/cart/auth/design */
function shouldShowOnPath(pathname: string): boolean {
  const browsePaths = ["/", "/products", "/product/", "/wishlist", "/my-designs"];
  return browsePaths.some((p) =>
    p === "/" ? pathname === "/" : pathname.startsWith(p)
  );
}

/* ---------- Hydration-safe mount check ---------- */

const emptySubscribe = () => () => {};

function useIsMounted(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

/* ---------- Component ---------- */

const MAX_NOTIFICATIONS_PER_PAGE = 3;
const MIN_DELAY_MS = 18_000; // 18 seconds
const MAX_DELAY_MS = 40_000; // 40 seconds
const DISPLAY_DURATION_MS = 6_000; // show for 6 seconds
const INITIAL_DELAY_MS = 8_000; // first notification after 8 seconds

export function SocialProofNotification() {
  const pathname = usePathname();
  const isMounted = useIsMounted();
  const [currentOrder, setCurrentOrder] = useState<RecentOrder | null>(null);
  const [shownCount, setShownCount] = useState(0);
  const [orderIndex, setOrderIndex] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  // Reset shown count when user navigates (derive from prop change)
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    if (shownCount !== 0) {
      setShownCount(0);
    }
  }

  const isActive = useMemo(
    () => isMounted && shouldShowOnPath(pathname) && !dismissed,
    [isMounted, pathname, dismissed]
  );

  // Notification cycle
  useEffect(() => {
    if (!isActive) return;
    if (shownCount >= MAX_NOTIFICATIONS_PER_PAGE) return;

    const delay = shownCount === 0
      ? INITIAL_DELAY_MS
      : MIN_DELAY_MS + Math.random() * (MAX_DELAY_MS - MIN_DELAY_MS);

    const showTimer = setTimeout(() => {
      const order = generateOrder(orderIndex + Date.now() % 100);
      setCurrentOrder(order);
      setOrderIndex((i) => i + 1);
      setShownCount((c) => c + 1);

      // Auto-dismiss after display duration
      const hideTimer = setTimeout(() => {
        setCurrentOrder(null);
      }, DISPLAY_DURATION_MS);

      return () => clearTimeout(hideTimer);
    }, delay);

    return () => clearTimeout(showTimer);
  }, [isActive, shownCount, orderIndex]);

  const handleDismiss = useCallback(() => {
    setCurrentOrder(null);
  }, []);

  const handleDismissAll = useCallback(() => {
    setCurrentOrder(null);
    setDismissed(true);
  }, []);

  if (!isActive && !currentOrder) return null;

  return (
    <div
      className="pointer-events-none fixed bottom-4 left-4 z-40 sm:bottom-6 sm:left-6"
      aria-live="polite"
      aria-label="Recent orders"
    >
      <AnimatePresence mode="wait">
        {currentOrder && (
          <motion.div
            key={currentOrder.id}
            initial={{ opacity: 0, y: 20, x: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, x: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, x: -20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="pointer-events-auto w-[320px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl dark:border-gray-700 dark:bg-gray-800"
          >
            {/* Progress bar */}
            <motion.div
              className="h-0.5 bg-brand-500"
              initial={{ width: "100%" }}
              animate={{ width: "0%" }}
              transition={{ duration: DISPLAY_DURATION_MS / 1000, ease: "linear" }}
            />

            <div className="flex items-start gap-3 p-3.5">
              {/* Product icon */}
              <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-gray-100 bg-gradient-to-br from-brand-50 to-accent-50 dark:border-gray-700 dark:from-brand-950/50 dark:to-accent-950/50">
                <div className="flex h-full w-full items-center justify-center">
                  <ShoppingBag className="h-5 w-5 text-brand-500 dark:text-brand-400" />
                </div>
              </div>

              {/* Content */}
              <div className="min-w-0 flex-1">
                <p className="text-sm text-gray-900 dark:text-gray-100">
                  <span className="font-semibold">{currentOrder.name}</span>{" "}
                  <span className="text-gray-500 dark:text-gray-400">just ordered</span>
                </p>
                <Link
                  href={ROUTES.category(currentOrder.productSlug)}
                  className="mt-0.5 block truncate text-sm font-medium text-brand-600 transition-colors hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300"
                  onClick={handleDismiss}
                >
                  {currentOrder.product}
                </Link>
                <div className="mt-1.5 flex items-center gap-3 text-[11px] text-gray-400 dark:text-gray-500">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {currentOrder.location}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {currentOrder.timeAgo}
                  </span>
                </div>
              </div>

              {/* Close button */}
              <button
                onClick={handleDismissAll}
                className="shrink-0 rounded-md p-1 text-gray-300 transition-colors hover:bg-gray-100 hover:text-gray-500 dark:text-gray-600 dark:hover:bg-gray-700 dark:hover:text-gray-400"
                aria-label="Dismiss notifications"
                title="Don't show again"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
