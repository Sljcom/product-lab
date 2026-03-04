"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Sparkles,
  Paintbrush,
  Camera,
  Type,
  Coffee,
  Shirt,
  Smartphone,
  ShoppingBag,
  Sticker,
} from "lucide-react";
import clsx from "clsx";
import type { LucideIcon } from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

interface CreationItem {
  id: number;
  prompt: string;
  method: "ai" | "style" | "upload" | "text";
  product: string;
  productIcon: LucideIcon;
  gradient: { from: string; via: string; to: string };
}

const METHOD_LABELS: Record<CreationItem["method"], { label: string; icon: LucideIcon }> = {
  ai: { label: "AI Generated", icon: Sparkles },
  style: { label: "Style Transfer", icon: Paintbrush },
  upload: { label: "Photo Upload", icon: Camera },
  text: { label: "Text Design", icon: Type },
};

/**
 * 16 example creation cards — each with a realistic prompt/description,
 * the method used, which product it was printed on, and a unique gradient.
 * Two rows of 8 scroll in opposite directions.
 */
const ROW_1: CreationItem[] = [
  {
    id: 1,
    prompt: "A galaxy cat wizard wearing a glowing cloak",
    method: "ai",
    product: "T-Shirt",
    productIcon: Shirt,
    gradient: { from: "#6366f1", via: "#8b5cf6", to: "#a78bfa" },
  },
  {
    id: 2,
    prompt: "Pet portrait in pop art style — bold colors",
    method: "style",
    product: "Mug",
    productIcon: Coffee,
    gradient: { from: "#ec4899", via: "#f43f5e", to: "#fb923c" },
  },
  {
    id: 3,
    prompt: "Retro sunset with palm trees and ocean waves",
    method: "ai",
    product: "Hoodie",
    productIcon: Shirt,
    gradient: { from: "#f97316", via: "#ef4444", to: "#dc2626" },
  },
  {
    id: 4,
    prompt: "Best Dog Dad Ever — hand-lettered",
    method: "text",
    product: "Tote Bag",
    productIcon: ShoppingBag,
    gradient: { from: "#059669", via: "#10b981", to: "#34d399" },
  },
  {
    id: 5,
    prompt: "Uploaded family vacation photo — Maui 2025",
    method: "upload",
    product: "Phone Case",
    productIcon: Smartphone,
    gradient: { from: "#0891b2", via: "#06b6d4", to: "#22d3ee" },
  },
  {
    id: 6,
    prompt: "Minimalist line art portrait of my cat",
    method: "style",
    product: "Sticker",
    productIcon: Sticker,
    gradient: { from: "#6366f1", via: "#818cf8", to: "#a5b4fc" },
  },
  {
    id: 7,
    prompt: "Cyberpunk cityscape with neon lights at night",
    method: "ai",
    product: "T-Shirt",
    productIcon: Shirt,
    gradient: { from: "#7c3aed", via: "#6d28d9", to: "#4f46e5" },
  },
  {
    id: 8,
    prompt: "World's Okayest Programmer — monospace font",
    method: "text",
    product: "Mug",
    productIcon: Coffee,
    gradient: { from: "#1d4ed8", via: "#2563eb", to: "#3b82f6" },
  },
];

const ROW_2: CreationItem[] = [
  {
    id: 9,
    prompt: "Watercolor painting of a golden retriever",
    method: "style",
    product: "Tote Bag",
    productIcon: ShoppingBag,
    gradient: { from: "#0d9488", via: "#14b8a6", to: "#2dd4bf" },
  },
  {
    id: 10,
    prompt: "Abstract geometric mountains at sunrise",
    method: "ai",
    product: "Phone Case",
    productIcon: Smartphone,
    gradient: { from: "#e11d48", via: "#f43f5e", to: "#fb7185" },
  },
  {
    id: 11,
    prompt: "Wedding date with floral border — Sep 14, 2025",
    method: "text",
    product: "Sticker",
    productIcon: Sticker,
    gradient: { from: "#db2777", via: "#ec4899", to: "#f472b6" },
  },
  {
    id: 12,
    prompt: "Uploaded logo for our startup team merch",
    method: "upload",
    product: "Hoodie",
    productIcon: Shirt,
    gradient: { from: "#4338ca", via: "#6366f1", to: "#818cf8" },
  },
  {
    id: 13,
    prompt: "Pixel art dragon with treasure chest",
    method: "ai",
    product: "T-Shirt",
    productIcon: Shirt,
    gradient: { from: "#b91c1c", via: "#dc2626", to: "#ef4444" },
  },
  {
    id: 14,
    prompt: "Cartoon style portrait — birthday gift for Mom",
    method: "style",
    product: "Mug",
    productIcon: Coffee,
    gradient: { from: "#9333ea", via: "#a855f7", to: "#c084fc" },
  },
  {
    id: 15,
    prompt: "Hiking adventure landscape — Yosemite vibes",
    method: "upload",
    product: "Tote Bag",
    productIcon: ShoppingBag,
    gradient: { from: "#166534", via: "#15803d", to: "#22c55e" },
  },
  {
    id: 16,
    prompt: "Plant Mom — botanical illustration style",
    method: "text",
    product: "Sticker",
    productIcon: Sticker,
    gradient: { from: "#0e7490", via: "#0891b2", to: "#06b6d4" },
  },
];

/* ------------------------------------------------------------------ */
/*  Card                                                               */
/* ------------------------------------------------------------------ */

function MarqueeCard({ item }: { item: CreationItem }) {
  const method = METHOD_LABELS[item.method];
  const MethodIcon = method.icon;
  const ProductIcon = item.productIcon;

  return (
    <div className="w-72 shrink-0 select-none sm:w-80">
      <div className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm dark:border-gray-700/80 dark:bg-gray-800">
        {/* Gradient artwork area */}
        <div
          className="relative h-36 overflow-hidden sm:h-40"
          style={{
            background: `linear-gradient(135deg, ${item.gradient.from}, ${item.gradient.via}, ${item.gradient.to})`,
          }}
        >
          {/* Decorative circle pattern */}
          <div className="absolute inset-0 opacity-[0.12]" aria-hidden="true">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern
                  id={`marquee-dots-${item.id}`}
                  x="0"
                  y="0"
                  width="24"
                  height="24"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="12" cy="12" r="1" fill="white" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill={`url(#marquee-dots-${item.id})`} />
            </svg>
          </div>

          {/* Center icon */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/15 backdrop-blur-sm">
              <MethodIcon className="h-7 w-7 text-white" strokeWidth={1.5} />
            </div>
          </div>

          {/* Product badge — top-right */}
          <div className="absolute right-2.5 top-2.5 flex items-center gap-1 rounded-full bg-black/30 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm">
            <ProductIcon className="h-2.5 w-2.5" />
            {item.product}
          </div>
        </div>

        {/* Prompt text */}
        <div className="px-4 py-3">
          <div className="flex items-start gap-2">
            <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded bg-gray-100 dark:bg-gray-700">
              <MethodIcon className="h-3 w-3 text-gray-500 dark:text-gray-400" />
            </div>
            <p className="line-clamp-2 text-xs leading-relaxed text-gray-600 dark:text-gray-300">
              &ldquo;{item.prompt}&rdquo;
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Marquee Row — infinite CSS scroll (duplicated children)            */
/* ------------------------------------------------------------------ */

interface MarqueeRowProps {
  items: CreationItem[];
  direction?: "left" | "right";
  speed?: number; // seconds for one full loop
}

function MarqueeRow({ items, direction = "left", speed = 40 }: MarqueeRowProps) {
  // Duplicate items for seamless infinite loop
  const doubled = [...items, ...items];

  return (
    <div className="group relative overflow-hidden">
      {/* Fade edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-gray-50 to-transparent dark:from-gray-900/50 sm:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-gray-50 to-transparent dark:from-gray-900/50 sm:w-24" />

      <div
        className={clsx(
          "flex gap-4 will-change-transform",
          direction === "left" ? "marquee-scroll-left" : "marquee-scroll-right"
        )}
        style={
          {
            "--marquee-speed": `${speed}s`,
          } as React.CSSProperties
        }
      >
        {doubled.map((item, i) => (
          <MarqueeCard key={`${item.id}-${i}`} item={item} />
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Export                                                        */
/* ------------------------------------------------------------------ */

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export function CreationMarquee() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [visible, setVisible] = useState(false);

  // Delay render slightly so the section fades in before marquee starts
  useEffect(() => {
    if (!isInView) return;
    const t = setTimeout(() => setVisible(true), 200);
    return () => clearTimeout(t);
  }, [isInView]);

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden border-t border-gray-100 bg-gray-50 py-14 dark:border-gray-800 dark:bg-gray-900/50 sm:py-16"
    >
      {/* Header */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={fadeUp}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8"
      >
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 sm:text-3xl">
          What People Are Creating
        </h2>
        <p className="mt-3 text-gray-500 dark:text-gray-400">
          Real prompts, real products — see the designs coming out of our AI tools
        </p>
      </motion.div>

      {/* Marquee rows */}
      <div
        className={clsx(
          "mt-10 flex flex-col gap-4 transition-opacity duration-700",
          visible ? "opacity-100" : "opacity-0"
        )}
      >
        <MarqueeRow items={ROW_1} direction="left" speed={50} />
        <MarqueeRow items={ROW_2} direction="right" speed={55} />
      </div>
    </section>
  );
}
