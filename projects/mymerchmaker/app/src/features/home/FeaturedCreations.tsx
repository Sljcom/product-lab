"use client";

import { motion } from "framer-motion";
import { Sparkles, Paintbrush, Upload, Type } from "lucide-react";
import Link from "next/link";
import clsx from "clsx";
import { ROUTES } from "@/lib/constants";

interface Creation {
  id: number;
  title: string;
  product: string;
  method: "ai-generate" | "style-transfer" | "upload" | "text";
  colors: { from: string; to: string; accent: string };
}

const METHOD_CONFIG = {
  "ai-generate": {
    icon: Sparkles,
    label: "AI Generated",
    badgeClass: "bg-brand-50 text-brand-700 dark:bg-brand-950 dark:text-brand-300",
  },
  "style-transfer": {
    icon: Paintbrush,
    label: "Style Transfer",
    badgeClass: "bg-accent-50 text-accent-700 dark:bg-accent-950 dark:text-accent-300",
  },
  upload: {
    icon: Upload,
    label: "Photo Upload",
    badgeClass: "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300",
  },
  text: {
    icon: Type,
    label: "Text Design",
    badgeClass: "bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
  },
};

const CREATIONS: Creation[] = [
  {
    id: 1,
    title: "Galaxy Cat Wizard",
    product: "T-Shirt",
    method: "ai-generate",
    colors: { from: "#6366f1", to: "#a855f7", accent: "#c084fc" },
  },
  {
    id: 2,
    title: "Pet Portrait — Pop Art",
    product: "Mug",
    method: "style-transfer",
    colors: { from: "#ec4899", to: "#f97316", accent: "#fb923c" },
  },
  {
    id: 3,
    title: "Mountain Sunset",
    product: "Tote Bag",
    method: "upload",
    colors: { from: "#059669", to: "#0891b2", accent: "#2dd4bf" },
  },
  {
    id: 4,
    title: "Best Dog Dad Ever",
    product: "Hoodie",
    method: "text",
    colors: { from: "#dc2626", to: "#ea580c", accent: "#f97316" },
  },
  {
    id: 5,
    title: "Retro Pixel Landscape",
    product: "Phone Case",
    method: "ai-generate",
    colors: { from: "#7c3aed", to: "#2563eb", accent: "#60a5fa" },
  },
  {
    id: 6,
    title: "Watercolor Flowers",
    product: "Sticker",
    method: "style-transfer",
    colors: { from: "#db2777", to: "#9333ea", accent: "#c084fc" },
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: {
    transition: { staggerChildren: 0.07 },
  },
};

function CreationCard({ creation }: { creation: Creation }) {
  const method = METHOD_CONFIG[creation.method];
  const Icon = method.icon;

  return (
    <Link href={ROUTES.products} className="group block">
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800">
        {/* Artwork placeholder — gradient with decorative elements */}
        <div
          className="relative aspect-square overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${creation.colors.from}, ${creation.colors.to})`,
          }}
        >
          {/* Decorative pattern overlay */}
          <div className="absolute inset-0 opacity-20">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern
                  id={`pattern-${creation.id}`}
                  x="0"
                  y="0"
                  width="40"
                  height="40"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="20" cy="20" r="1.5" fill="white" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill={`url(#pattern-${creation.id})`} />
            </svg>
          </div>

          {/* Center design representation */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="flex h-20 w-20 items-center justify-center rounded-2xl border-2 border-white/30 bg-white/15 backdrop-blur-sm transition-transform group-hover:scale-110 sm:h-24 sm:w-24"
            >
              <Icon className="h-8 w-8 text-white sm:h-10 sm:w-10" strokeWidth={1.5} />
            </div>
          </div>

          {/* Method badge */}
          <div className="absolute left-3 top-3">
            <span
              className={clsx(
                "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium shadow-sm",
                method.badgeClass
              )}
            >
              <Icon className="h-3 w-3" />
              {method.label}
            </span>
          </div>

          {/* Gradient fade at bottom */}
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/20 to-transparent" />
        </div>

        {/* Info */}
        <div className="p-4">
          <h3 className="text-sm font-semibold text-gray-900 line-clamp-1 dark:text-gray-100">
            {creation.title}
          </h3>
          <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">on {creation.product}</p>
        </div>
      </div>
    </Link>
  );
}

export function FeaturedCreations() {
  return (
    <section className="border-t border-gray-100 bg-white py-16 sm:py-20 dark:border-gray-800 dark:bg-gray-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl dark:text-gray-100">
            Featured Creations
          </h2>
          <p className="mt-3 text-gray-500 dark:text-gray-400">
            See what others have made — get inspired and start your own
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={stagger}
        >
          {CREATIONS.map((creation) => (
            <motion.div
              key={creation.id}
              variants={fadeUp}
              transition={{ duration: 0.35 }}
            >
              <CreationCard creation={creation} />
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={fadeUp}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="mt-10 text-center"
        >
          <Link
            href={ROUTES.products}
            className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300"
          >
            <Sparkles className="h-4 w-4 transition-transform group-hover:rotate-12" />
            Start creating your own
            <span className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">
              &rarr;
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
