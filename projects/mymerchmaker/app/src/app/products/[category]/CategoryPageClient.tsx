"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight, Sparkles, ArrowRight, Lightbulb, Wand2, Palette } from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/types/product";
import { ProductGrid } from "@/features/products/ProductGrid";
import { CategoryIcon } from "@/components/CategoryIcon";
import { ROUTES } from "@/lib/constants";

interface CategoryPageClientProps {
  slug: string;
}

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

/** Category-specific accent colors for hero gradients */
const CATEGORY_ACCENTS: Record<string, { from: string; to: string; iconBg: string; iconText: string; darkFrom: string; darkTo: string }> = {
  mugs: {
    from: "from-amber-50/80",
    to: "to-brand-50/40",
    iconBg: "bg-amber-100 dark:bg-amber-900/50",
    iconText: "text-amber-600 dark:text-amber-400",
    darkFrom: "dark:from-amber-950/30",
    darkTo: "dark:to-brand-950/20",
  },
  "t-shirts": {
    from: "from-sky-50/80",
    to: "to-brand-50/40",
    iconBg: "bg-sky-100 dark:bg-sky-900/50",
    iconText: "text-sky-600 dark:text-sky-400",
    darkFrom: "dark:from-sky-950/30",
    darkTo: "dark:to-brand-950/20",
  },
  hoodies: {
    from: "from-violet-50/80",
    to: "to-brand-50/40",
    iconBg: "bg-violet-100 dark:bg-violet-900/50",
    iconText: "text-violet-600 dark:text-violet-400",
    darkFrom: "dark:from-violet-950/30",
    darkTo: "dark:to-brand-950/20",
  },
  "phone-cases": {
    from: "from-rose-50/80",
    to: "to-brand-50/40",
    iconBg: "bg-rose-100 dark:bg-rose-900/50",
    iconText: "text-rose-600 dark:text-rose-400",
    darkFrom: "dark:from-rose-950/30",
    darkTo: "dark:to-brand-950/20",
  },
  "tote-bags": {
    from: "from-emerald-50/80",
    to: "to-brand-50/40",
    iconBg: "bg-emerald-100 dark:bg-emerald-900/50",
    iconText: "text-emerald-600 dark:text-emerald-400",
    darkFrom: "dark:from-emerald-950/30",
    darkTo: "dark:to-brand-950/20",
  },
  stickers: {
    from: "from-pink-50/80",
    to: "to-brand-50/40",
    iconBg: "bg-pink-100 dark:bg-pink-900/50",
    iconText: "text-pink-600 dark:text-pink-400",
    darkFrom: "dark:from-pink-950/30",
    darkTo: "dark:to-brand-950/20",
  },
};

/** Category-specific taglines and design inspiration */
const CATEGORY_CONTENT: Record<string, { tagline: string; inspiration: string; promptExample: string }> = {
  mugs: {
    tagline: "Start every morning with your own creations",
    inspiration: "Upload a pet photo and turn it into a cartoon mug, or describe your dream design and let AI create it.",
    promptExample: "a cute cat astronaut floating in space",
  },
  "t-shirts": {
    tagline: "Wear your imagination — literally",
    inspiration: "Generate bold graphic designs from text, apply pop art effects to your photos, or use our design templates.",
    promptExample: "retro sunset with palm trees and waves",
  },
  hoodies: {
    tagline: "Cozy comfort meets custom creativity",
    inspiration: "AI style transfers look amazing on hoodies — try watercolor or line art effects on your favorite photos.",
    promptExample: "abstract geometric mountain landscape",
  },
  "phone-cases": {
    tagline: "Your phone, your art, your style",
    inspiration: "Phone cases are perfect for detailed designs — AI-generated patterns, photo uploads, or custom text layouts.",
    promptExample: "marble texture with gold geometric lines",
  },
  "tote-bags": {
    tagline: "Carry your creativity everywhere",
    inspiration: "Bold, simple designs work best on totes. Try a catchphrase, a minimal illustration, or a stylized photo.",
    promptExample: "minimalist line drawing of a coffee cup",
  },
  stickers: {
    tagline: "Express yourself, one sticker at a time",
    inspiration: "Sticker style transfer is made for stickers. Upload any image and get a die-cut-ready design instantly.",
    promptExample: "kawaii panda eating noodles",
  },
};

const DEFAULT_ACCENT = {
  from: "from-brand-50/60",
  to: "to-accent-50/40",
  iconBg: "bg-brand-100 dark:bg-brand-900/50",
  iconText: "text-brand-600 dark:text-brand-400",
  darkFrom: "dark:from-brand-950/30",
  darkTo: "dark:to-accent-950/20",
};

const DEFAULT_CONTENT = {
  tagline: "Design your perfect custom product",
  inspiration: "Upload a photo, generate designs with AI, or browse our templates to get started.",
  promptExample: "galaxy cat wizard with a magic wand",
};

export function CategoryPageClient({ slug }: CategoryPageClientProps) {
  const cat = PRODUCT_CATEGORIES.find((c) => c.slug === slug);
  const accent = CATEGORY_ACCENTS[slug] ?? DEFAULT_ACCENT;
  const content = CATEGORY_CONTENT[slug] ?? DEFAULT_CONTENT;

  return (
    <div>
      {/* Category hero */}
      <section className={`relative overflow-hidden border-b border-gray-100 bg-gradient-to-br ${accent.from} ${accent.to} ${accent.darkFrom} ${accent.darkTo} dark:border-gray-800`}>
        {/* Decorative background elements */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <svg
            className="absolute -right-8 -top-8 h-48 w-48 text-brand-200/20 dark:text-brand-800/10"
            viewBox="0 0 200 200"
            fill="none"
          >
            <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="100" cy="100" r="50" stroke="currentColor" strokeWidth="1" />
          </svg>
          <svg
            className="absolute -bottom-6 -left-6 h-32 w-32 text-accent-200/20 dark:text-accent-800/10"
            viewBox="0 0 128 128"
            fill="none"
          >
            <rect x="16" y="16" width="96" height="96" rx="24" stroke="currentColor" strokeWidth="1.5" transform="rotate(12 64 64)" />
          </svg>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            {/* Breadcrumb */}
            <motion.nav
              variants={fadeUp}
              transition={{ duration: 0.3 }}
              className="mb-6 flex items-center gap-1.5 text-sm text-gray-400 dark:text-gray-500"
              aria-label="Breadcrumb"
            >
              <Link
                href={ROUTES.products}
                className="transition-colors hover:text-gray-600 dark:hover:text-gray-300"
              >
                Products
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="font-medium text-gray-700 dark:text-gray-300">{cat?.name ?? slug}</span>
            </motion.nav>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_auto]">
              {/* Left: Category info */}
              <div>
                <motion.div
                  variants={fadeUp}
                  transition={{ duration: 0.4 }}
                  className="flex items-center gap-4"
                >
                  {cat && (
                    <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${accent.iconBg}`}>
                      <CategoryIcon icon={cat.icon} className={`h-7 w-7 ${accent.iconText}`} />
                    </div>
                  )}
                  <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100 sm:text-3xl">
                      Custom {cat?.name ?? slug}
                    </h1>
                    <p className="mt-1 text-gray-500 dark:text-gray-400">
                      {content.tagline}
                    </p>
                  </div>
                </motion.div>

                {/* Design inspiration tip */}
                <motion.div
                  variants={fadeUp}
                  transition={{ duration: 0.4 }}
                  className="mt-6 flex items-start gap-3 rounded-xl border border-gray-200/60 bg-white/60 p-4 backdrop-blur-sm dark:border-gray-700/50 dark:bg-gray-800/40"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-600 dark:bg-amber-900/50 dark:text-amber-400">
                    <Lightbulb className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Design tip</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                      {content.inspiration}
                    </p>
                    <div className="mt-2 inline-flex items-center gap-2 rounded-lg border border-dashed border-gray-300 bg-gray-50/80 px-3 py-1.5 text-xs text-gray-500 dark:border-gray-600 dark:bg-gray-800/50 dark:text-gray-400">
                      <Wand2 className="h-3 w-3 text-brand-500" />
                      <span className="italic">&ldquo;{content.promptExample}&rdquo;</span>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Right: Quick actions */}
              <motion.div
                variants={fadeUp}
                transition={{ duration: 0.4 }}
                className="flex flex-col gap-3 lg:justify-end lg:text-right"
              >
                <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white/80 px-3 py-1 text-xs font-medium text-gray-600 dark:border-gray-700 dark:bg-gray-800/80 dark:text-gray-400">
                    <Sparkles className="h-3 w-3 text-brand-500" />
                    AI designs
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white/80 px-3 py-1 text-xs font-medium text-gray-600 dark:border-gray-700 dark:bg-gray-800/80 dark:text-gray-400">
                    <Palette className="h-3 w-3 text-accent-500" />
                    6 style transfers
                  </span>
                </div>
                <Link
                  href={ROUTES.products}
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-brand-600 transition-colors hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300 lg:justify-end"
                >
                  Browse all categories
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Products */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <ProductGrid category={slug} showSearch />
        </motion.div>
      </div>
    </div>
  );
}
