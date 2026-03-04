"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Sparkles,
  Truck,
  Palette,
  Infinity,
  Check,
  ArrowRight,
  DollarSign,
} from "lucide-react";
import { CategoryIcon } from "@/components/CategoryIcon";
import { PRODUCT_CATEGORIES } from "@/types/product";
import { ROUTES } from "@/lib/constants";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: {
    transition: { staggerChildren: 0.07 },
  },
};

/** Starting prices per category (in dollars). Based on typical Printify base costs. */
const CATEGORY_PRICES: Record<string, { from: number; popular?: boolean }> = {
  stickers: { from: 4 },
  mugs: { from: 12 },
  "phone-cases": { from: 15 },
  "t-shirts": { from: 18, popular: true },
  "tote-bags": { from: 16 },
  hoodies: { from: 35 },
};

/** Accent colors per category — same palette as CategoryPageClient for consistency. */
const CATEGORY_COLORS: Record<
  string,
  { bg: string; border: string; text: string; badge: string }
> = {
  mugs: {
    bg: "bg-amber-50 dark:bg-amber-950/30",
    border: "border-amber-200 dark:border-amber-800",
    text: "text-amber-600 dark:text-amber-400",
    badge: "bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-400",
  },
  "t-shirts": {
    bg: "bg-sky-50 dark:bg-sky-950/30",
    border: "border-sky-200 dark:border-sky-800",
    text: "text-sky-600 dark:text-sky-400",
    badge: "bg-sky-100 text-sky-700 dark:bg-sky-900/50 dark:text-sky-400",
  },
  hoodies: {
    bg: "bg-violet-50 dark:bg-violet-950/30",
    border: "border-violet-200 dark:border-violet-800",
    text: "text-violet-600 dark:text-violet-400",
    badge: "bg-violet-100 text-violet-700 dark:bg-violet-900/50 dark:text-violet-400",
  },
  "phone-cases": {
    bg: "bg-rose-50 dark:bg-rose-950/30",
    border: "border-rose-200 dark:border-rose-800",
    text: "text-rose-600 dark:text-rose-400",
    badge: "bg-rose-100 text-rose-700 dark:bg-rose-900/50 dark:text-rose-400",
  },
  "tote-bags": {
    bg: "bg-emerald-50 dark:bg-emerald-950/30",
    border: "border-emerald-200 dark:border-emerald-800",
    text: "text-emerald-600 dark:text-emerald-400",
    badge: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-400",
  },
  stickers: {
    bg: "bg-pink-50 dark:bg-pink-950/30",
    border: "border-pink-200 dark:border-pink-800",
    text: "text-pink-600 dark:text-pink-400",
    badge: "bg-pink-100 text-pink-700 dark:bg-pink-900/50 dark:text-pink-400",
  },
};

const DEFAULT_COLOR = {
  bg: "bg-gray-50 dark:bg-gray-800/50",
  border: "border-gray-200 dark:border-gray-700",
  text: "text-gray-600 dark:text-gray-400",
  badge: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400",
};

interface IncludedItem {
  icon: typeof Check;
  label: string;
}

const INCLUDED_ITEMS: IncludedItem[] = [
  { icon: Sparkles, label: "AI design tools — free to use" },
  { icon: Palette, label: "6 AI style transfers per day" },
  { icon: Truck, label: "Free shipping on orders over $50" },
  { icon: Infinity, label: "No minimum order — buy just 1" },
];

// Sort categories by price for a clear visual flow
const SORTED_CATEGORIES = [...PRODUCT_CATEGORIES].sort((a, b) => {
  const priceA = CATEGORY_PRICES[a.slug]?.from ?? 0;
  const priceB = CATEGORY_PRICES[b.slug]?.from ?? 0;
  return priceA - priceB;
});

export function PricingShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      ref={sectionRef}
      className="border-t border-gray-100 bg-white py-16 dark:border-gray-800 dark:bg-gray-950 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-brand-100 dark:bg-brand-900/50">
            <DollarSign className="h-6 w-6 text-brand-600 dark:text-brand-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 sm:text-3xl">
            Transparent Pricing
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-gray-500 dark:text-gray-400">
            No hidden fees, no subscriptions. Pay per product — AI design tools included free.
          </p>
        </motion.div>

        {/* Product price cards */}
        <motion.div
          className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={stagger}
        >
          {SORTED_CATEGORIES.map((cat) => {
            const price = CATEGORY_PRICES[cat.slug];
            const colors = CATEGORY_COLORS[cat.slug] ?? DEFAULT_COLOR;

            return (
              <motion.div key={cat.id} variants={fadeUp} transition={{ duration: 0.35 }}>
                <Link
                  href={ROUTES.category(cat.slug)}
                  className={`group relative flex flex-col items-center rounded-xl border ${colors.border} ${colors.bg} p-5 transition-all hover:-translate-y-1 hover:shadow-lg`}
                >
                  {/* Popular badge */}
                  {price?.popular && (
                    <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-brand-600 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-sm">
                      Popular
                    </span>
                  )}

                  {/* Category icon */}
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${colors.badge} transition-transform group-hover:scale-110`}
                  >
                    <CategoryIcon icon={cat.icon} className="h-6 w-6" />
                  </div>

                  {/* Category name */}
                  <span className="mt-3 text-sm font-semibold text-gray-900 dark:text-gray-100">
                    {cat.name}
                  </span>

                  {/* Price */}
                  <div className="mt-2 flex items-baseline gap-0.5">
                    <span className="text-xs font-medium text-gray-400 dark:text-gray-500">
                      from
                    </span>
                    <span className={`text-xl font-bold ${colors.text}`}>
                      ${price?.from ?? "??"}
                    </span>
                  </div>

                  {/* Hover arrow */}
                  <ArrowRight className="mt-2 h-4 w-4 text-gray-300 transition-all group-hover:translate-x-0.5 group-hover:text-gray-500 dark:text-gray-600 dark:group-hover:text-gray-400" />
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        {/* What's included strip */}
        <motion.div
          className="mt-10 rounded-2xl border border-gray-200 bg-gray-50/50 p-6 dark:border-gray-700 dark:bg-gray-800/30 sm:p-8"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <p className="mb-4 text-center text-sm font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
            Included with every order
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INCLUDED_ITEMS.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-3 rounded-lg bg-white px-4 py-3 shadow-sm dark:bg-gray-800"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-900/40 dark:text-brand-400">
                  <item.icon className="h-4 w-4" />
                </div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* Bundle discount callout */}
          <div className="mt-4 flex items-center justify-center gap-2 text-center text-sm text-gray-500 dark:text-gray-400">
            <Check className="h-4 w-4 text-green-500" />
            <span>
              Order 3+ products with the same design and save up to{" "}
              <strong className="text-gray-700 dark:text-gray-200">15%</strong> with bundle
              discounts
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
