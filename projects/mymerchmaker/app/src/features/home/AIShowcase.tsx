"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Wand2,
  Paintbrush,
  Camera,
  Sparkles,
  ArrowRight,
  Palette,
  Droplets,
  Grid3X3,
  StickyNote,
  PenLine,
} from "lucide-react";
import clsx from "clsx";
import { ROUTES } from "@/lib/constants";

interface StyleOption {
  id: string;
  label: string;
  icon: React.ElementType;
  description: string;
  color: { bg: string; text: string; ring: string; darkBg: string; darkText: string };
  /** SVG filter / visual transform applied to the "after" illustration */
  svgStyle: React.CSSProperties;
}

const STYLES: StyleOption[] = [
  {
    id: "cartoon",
    label: "Cartoon",
    icon: PenLine,
    description: "Bold outlines, bright colors, playful feel",
    color: {
      bg: "bg-brand-50",
      text: "text-brand-700",
      ring: "ring-brand-200",
      darkBg: "dark:bg-brand-950",
      darkText: "dark:text-brand-300",
    },
    svgStyle: {},
  },
  {
    id: "pop-art",
    label: "Pop Art",
    icon: Palette,
    description: "Halftone dots, vivid contrasts, Warhol vibes",
    color: {
      bg: "bg-rose-50",
      text: "text-rose-700",
      ring: "ring-rose-200",
      darkBg: "dark:bg-rose-950",
      darkText: "dark:text-rose-300",
    },
    svgStyle: {},
  },
  {
    id: "watercolor",
    label: "Watercolor",
    icon: Droplets,
    description: "Soft washes, blended edges, painterly warmth",
    color: {
      bg: "bg-cyan-50",
      text: "text-cyan-700",
      ring: "ring-cyan-200",
      darkBg: "dark:bg-cyan-950",
      darkText: "dark:text-cyan-300",
    },
    svgStyle: {},
  },
  {
    id: "line-art",
    label: "Line Art",
    icon: PenLine,
    description: "Clean strokes, minimalist elegance",
    color: {
      bg: "bg-gray-50",
      text: "text-gray-700",
      ring: "ring-gray-200",
      darkBg: "dark:bg-gray-800",
      darkText: "dark:text-gray-300",
    },
    svgStyle: {},
  },
  {
    id: "pixel-art",
    label: "Pixel Art",
    icon: Grid3X3,
    description: "8-bit retro, chunky pixels, nostalgic charm",
    color: {
      bg: "bg-violet-50",
      text: "text-violet-700",
      ring: "ring-violet-200",
      darkBg: "dark:bg-violet-950",
      darkText: "dark:text-violet-300",
    },
    svgStyle: {},
  },
  {
    id: "sticker",
    label: "Sticker",
    icon: StickyNote,
    description: "White outline, die-cut look, sticker-ready",
    color: {
      bg: "bg-amber-50",
      text: "text-amber-700",
      ring: "ring-amber-200",
      darkBg: "dark:bg-amber-950",
      darkText: "dark:text-amber-300",
    },
    svgStyle: {},
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: {
    transition: { staggerChildren: 0.06 },
  },
};

/** SVG illustration of a "photo" (camera/landscape icon — the "before") */
function OriginalPhotoSVG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Background */}
      <rect x="16" y="28" width="168" height="144" rx="12" className="fill-gray-100 dark:fill-gray-800" />
      <rect x="16" y="28" width="168" height="144" rx="12" className="stroke-gray-300 dark:stroke-gray-600" strokeWidth="2" />
      {/* Sky gradient */}
      <rect x="22" y="34" width="156" height="80" rx="8" className="fill-sky-100 dark:fill-sky-900/40" />
      {/* Sun */}
      <circle cx="140" cy="62" r="18" className="fill-amber-300 dark:fill-amber-400" />
      <circle cx="140" cy="62" r="14" className="fill-amber-200 dark:fill-amber-300" />
      {/* Mountains */}
      <path d="M22 114 L60 64 L98 114Z" className="fill-emerald-400 dark:fill-emerald-600" />
      <path d="M70 114 L120 54 L170 114Z" className="fill-emerald-500 dark:fill-emerald-700" />
      <path d="M110 114 L145 80 L178 114Z" className="fill-emerald-600 dark:fill-emerald-800" />
      {/* Ground */}
      <rect x="22" y="114" width="156" height="52" rx="0" className="fill-emerald-300 dark:fill-emerald-700" />
      <rect x="22" y="158" width="156" height="8" rx="0 0 8 8" className="fill-emerald-200 dark:fill-emerald-600" />
      {/* Camera badge */}
      <circle cx="100" cy="172" r="12" className="fill-white dark:fill-gray-700" />
      <Camera className="text-gray-400" x="92" y="164" width="16" height="16" />
    </svg>
  );
}

/** Cartoon style: bold outlines, bright flat colors */
function CartoonStyleSVG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <rect x="16" y="28" width="168" height="144" rx="12" fill="#FEF3C7" />
      <rect x="16" y="28" width="168" height="144" rx="12" stroke="#1F2937" strokeWidth="3" />
      <rect x="22" y="34" width="156" height="80" rx="8" fill="#BFDBFE" />
      <circle cx="140" cy="62" r="20" fill="#FBBF24" stroke="#1F2937" strokeWidth="3" />
      <circle cx="135" cy="58" r="3" fill="#1F2937" />
      <path d="M132 67 Q140 74 148 67" stroke="#1F2937" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M22 114 L60 60 L98 114Z" fill="#4ADE80" stroke="#1F2937" strokeWidth="3" strokeLinejoin="round" />
      <path d="M70 114 L120 50 L170 114Z" fill="#22C55E" stroke="#1F2937" strokeWidth="3" strokeLinejoin="round" />
      <path d="M110 114 L145 76 L178 114Z" fill="#16A34A" stroke="#1F2937" strokeWidth="3" strokeLinejoin="round" />
      <rect x="22" y="114" width="156" height="52" fill="#86EFAC" stroke="#1F2937" strokeWidth="0" />
      <circle cx="50" cy="136" r="6" fill="#FDE047" stroke="#1F2937" strokeWidth="2" />
      <circle cx="130" cy="142" r="5" fill="#FB923C" stroke="#1F2937" strokeWidth="2" />
      <circle cx="90" cy="148" r="4" fill="#F472B6" stroke="#1F2937" strokeWidth="2" />
    </svg>
  );
}

/** Pop Art style: halftone dots, vivid colors */
function PopArtStyleSVG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <pattern id="halftone" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="2" fill="#EC4899" opacity="0.3" />
        </pattern>
      </defs>
      <rect x="16" y="28" width="168" height="144" rx="12" fill="#FDF2F8" />
      <rect x="16" y="28" width="168" height="144" rx="12" fill="url(#halftone)" />
      <rect x="16" y="28" width="168" height="144" rx="12" stroke="#BE185D" strokeWidth="2" />
      <rect x="22" y="34" width="156" height="80" rx="8" fill="#FECDD3" />
      <circle cx="140" cy="62" r="20" fill="#F59E0B" />
      <circle cx="140" cy="62" r="14" fill="#FBBF24" />
      <path d="M22 114 L60 60 L98 114Z" fill="#A855F7" />
      <path d="M70 114 L120 50 L170 114Z" fill="#7C3AED" />
      <path d="M110 114 L145 76 L178 114Z" fill="#6D28D9" />
      <rect x="22" y="114" width="156" height="52" fill="#C084FC" />
      {/* Benday dots overlay */}
      {[40, 60, 80, 100, 120, 140, 160].map((x) =>
        [130, 145, 155].map((y) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="#EC4899" opacity="0.25" />
        ))
      )}
    </svg>
  );
}

/** Watercolor style: soft edges, blended washes */
function WatercolorStyleSVG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <filter id="watercolor-blur" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>
      <rect x="16" y="28" width="168" height="144" rx="12" fill="#F0FDFA" />
      <rect x="16" y="28" width="168" height="144" rx="12" stroke="#99F6E4" strokeWidth="1.5" />
      <g filter="url(#watercolor-blur)">
        <rect x="22" y="34" width="156" height="80" rx="8" fill="#CFFAFE" opacity="0.8" />
        <ellipse cx="140" cy="62" rx="22" ry="20" fill="#FDE68A" opacity="0.7" />
        <ellipse cx="138" cy="60" rx="16" ry="14" fill="#FEF3C7" opacity="0.6" />
        <path d="M20 116 L58 62 L100 116Z" fill="#86EFAC" opacity="0.7" />
        <path d="M68 116 L122 48 L172 116Z" fill="#4ADE80" opacity="0.6" />
        <path d="M108 116 L146 78 L180 116Z" fill="#22C55E" opacity="0.5" />
      </g>
      <rect x="22" y="114" width="156" height="52" fill="#BBF7D0" opacity="0.5" />
      {/* Watercolor splotches */}
      <circle cx="60" cy="140" r="12" fill="#99F6E4" opacity="0.3" />
      <circle cx="140" cy="130" r="10" fill="#A7F3D0" opacity="0.4" />
      <circle cx="100" cy="155" r="8" fill="#6EE7B7" opacity="0.3" />
    </svg>
  );
}

/** Line Art style: black strokes only, no fills */
function LineArtStyleSVG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <rect x="16" y="28" width="168" height="144" rx="12" className="fill-white dark:fill-gray-900" stroke="currentColor" strokeWidth="1.5" />
      <rect x="22" y="34" width="156" height="80" rx="8" stroke="currentColor" strokeWidth="1" className="text-gray-400 dark:text-gray-500" />
      <circle cx="140" cy="62" r="18" stroke="currentColor" strokeWidth="1.5" className="text-gray-600 dark:text-gray-400" />
      <path d="M128 56 L140 42 L152 56" stroke="currentColor" strokeWidth="1" className="text-gray-400 dark:text-gray-500" />
      <path d="M22 114 L60 64 L98 114" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" className="text-gray-600 dark:text-gray-400" />
      <path d="M70 114 L120 54 L170 114" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" className="text-gray-600 dark:text-gray-400" />
      <path d="M110 114 L145 80 L178 114" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" className="text-gray-600 dark:text-gray-400" />
      <line x1="22" y1="114" x2="178" y2="114" stroke="currentColor" strokeWidth="1" className="text-gray-400 dark:text-gray-500" />
      {/* Cross-hatching on ground */}
      {[30, 50, 70, 90, 110, 130, 150, 170].map((x) => (
        <line key={x} x1={x} y1="118" x2={x - 6} y2="130" stroke="currentColor" strokeWidth="0.5" className="text-gray-300 dark:text-gray-600" />
      ))}
    </svg>
  );
}

/** Pixel Art style: chunky grid squares */
function PixelArtStyleSVG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <rect x="16" y="28" width="168" height="144" rx="4" fill="#2E1065" />
      <rect x="16" y="28" width="168" height="144" rx="4" stroke="#7C3AED" strokeWidth="2" />
      {/* Sky pixels */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((col) =>
        [0, 1, 2, 3, 4, 5].map((row) => (
          <rect
            key={`sky-${col}-${row}`}
            x={24 + col * 12}
            y={32 + row * 12}
            width="11"
            height="11"
            fill={row < 2 ? "#4C1D95" : row < 4 ? "#5B21B6" : "#6D28D9"}
          />
        ))
      )}
      {/* Sun pixels */}
      {[9, 10].map((col) =>
        [1, 2].map((row) => (
          <rect key={`sun-${col}-${row}`} x={24 + col * 12} y={32 + row * 12} width="11" height="11" fill="#FBBF24" />
        ))
      )}
      {/* Mountain pixels */}
      <rect x={24 + 3 * 12} y={32 + 5 * 12} width="11" height="11" fill="#059669" />
      <rect x={24 + 2 * 12} y={32 + 6 * 12} width="11" height="11" fill="#059669" />
      <rect x={24 + 3 * 12} y={32 + 6 * 12} width="11" height="11" fill="#059669" />
      <rect x={24 + 4 * 12} y={32 + 6 * 12} width="11" height="11" fill="#059669" />
      <rect x={24 + 7 * 12} y={32 + 4 * 12} width="11" height="11" fill="#047857" />
      <rect x={24 + 6 * 12} y={32 + 5 * 12} width="11" height="11" fill="#047857" />
      <rect x={24 + 7 * 12} y={32 + 5 * 12} width="11" height="11" fill="#047857" />
      <rect x={24 + 8 * 12} y={32 + 5 * 12} width="11" height="11" fill="#047857" />
      <rect x={24 + 5 * 12} y={32 + 6 * 12} width="11" height="11" fill="#047857" />
      <rect x={24 + 6 * 12} y={32 + 6 * 12} width="11" height="11" fill="#047857" />
      <rect x={24 + 7 * 12} y={32 + 6 * 12} width="11" height="11" fill="#047857" />
      <rect x={24 + 8 * 12} y={32 + 6 * 12} width="11" height="11" fill="#047857" />
      <rect x={24 + 9 * 12} y={32 + 6 * 12} width="11" height="11" fill="#047857" />
      {/* Ground pixels */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((col) =>
        [7, 8, 9, 10].map((row) => (
          <rect
            key={`gnd-${col}-${row}`}
            x={24 + col * 12}
            y={32 + row * 12}
            width="11"
            height="11"
            fill={row < 9 ? "#10B981" : "#059669"}
          />
        ))
      )}
    </svg>
  );
}

/** Sticker style: white outline, die-cut look */
function StickerStyleSVG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <rect x="16" y="28" width="168" height="144" rx="12" fill="#FFFBEB" />
      <rect x="16" y="28" width="168" height="144" rx="12" stroke="#FCD34D" strokeWidth="1.5" />
      {/* Die-cut white border effect */}
      <g>
        {/* White "sticker" border (thick) */}
        <path
          d="M56 114 C56 62, 80 44, 100 44 C120 44, 170 56, 170 100 C170 110, 165 114, 165 114 L56 114Z"
          fill="white"
          stroke="white"
          strokeWidth="8"
          strokeLinejoin="round"
        />
        {/* Mountain scene inside sticker */}
        <rect x="60" y="50" width="106" height="62" rx="6" fill="#E0F2FE" />
        <circle cx="136" cy="68" r="12" fill="#FCD34D" />
        <path d="M60 112 L84 72 L108 112Z" fill="#4ADE80" />
        <path d="M88 112 L118 66 L148 112Z" fill="#22C55E" />
        <path d="M120 112 L140 86 L166 112Z" fill="#16A34A" />
        <rect x="60" y="104" width="106" height="8" fill="#86EFAC" />
      </g>
      {/* Fold / peel effect */}
      <path d="M156 160 Q168 148 168 136" stroke="#D97706" strokeWidth="1" opacity="0.4" />
      <path d="M158 162 L168 162 L168 152Z" fill="#FEF3C7" stroke="#FCD34D" strokeWidth="0.5" />
    </svg>
  );
}

const STYLE_SVGS: Record<string, React.ComponentType<{ className?: string }>> = {
  cartoon: CartoonStyleSVG,
  "pop-art": PopArtStyleSVG,
  watercolor: WatercolorStyleSVG,
  "line-art": LineArtStyleSVG,
  "pixel-art": PixelArtStyleSVG,
  sticker: StickerStyleSVG,
};

export function AIShowcase() {
  const [activeStyle, setActiveStyle] = useState("cartoon");
  const [autoplay, setAutoplay] = useState(true);

  // Auto-rotate styles every 3.5 seconds
  useEffect(() => {
    if (!autoplay) return;
    const interval = setInterval(() => {
      setActiveStyle((current) => {
        const idx = STYLES.findIndex((s) => s.id === current);
        const next = STYLES[(idx + 1) % STYLES.length];
        return next ? next.id : STYLES[0]?.id ?? "cartoon";
      });
    }, 3500);
    return () => clearInterval(interval);
  }, [autoplay]);

  // STYLES is a non-empty const array, so fallback is always safe
  const active: StyleOption = STYLES.find((s) => s.id === activeStyle) ?? STYLES[0] as StyleOption;
  const StyleSVG = STYLE_SVGS[activeStyle] ?? CartoonStyleSVG;

  return (
    <section className="border-t border-gray-100 bg-white py-16 dark:border-gray-800 dark:bg-gray-950 sm:py-20">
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
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 sm:text-3xl">
            AI-Powered Design Tools
          </h2>
          <p className="mt-3 text-gray-500 dark:text-gray-400">
            Upload any photo and transform it with 6 AI styles — no design skills needed
          </p>
        </motion.div>

        {/* Interactive showcase */}
        <motion.div
          className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={stagger}
        >
          {/* Left: Visual transformation */}
          <motion.div variants={fadeUp} transition={{ duration: 0.4 }}>
            <div className="relative mx-auto max-w-md">
              {/* Before / After split container */}
              <div className="grid grid-cols-2 gap-3">
                {/* Before */}
                <div className="relative">
                  <div className="overflow-hidden rounded-xl border border-gray-200 bg-gray-50 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                    <OriginalPhotoSVG className="w-full" />
                  </div>
                  <div className="mt-2 flex items-center justify-center gap-1.5 text-xs font-medium text-gray-500 dark:text-gray-400">
                    <Camera className="h-3 w-3" />
                    Original Photo
                  </div>
                </div>

                {/* Animated arrow */}
                <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-[calc(50%+12px)]">
                  <motion.div
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-white shadow-lg shadow-brand-600/30"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <Sparkles className="h-4 w-4" />
                  </motion.div>
                </div>

                {/* After */}
                <div className="relative">
                  <div className="overflow-hidden rounded-xl border-2 border-brand-200 bg-gray-50 shadow-md shadow-brand-100 dark:border-brand-800 dark:bg-gray-800 dark:shadow-brand-950/40">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeStyle}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.02 }}
                        transition={{ duration: 0.35, ease: "easeOut" }}
                      >
                        <StyleSVG className="w-full" />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeStyle}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2 }}
                      className="mt-2 flex items-center justify-center gap-1.5 text-xs font-semibold text-brand-600 dark:text-brand-400"
                    >
                      <Paintbrush className="h-3 w-3" />
                      {active.label} Style
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* "AI Processing" indicator */}
              <motion.div
                className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-400 dark:text-gray-500"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <Wand2 className="h-3 w-3" />
                AI transforms your photo instantly
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Style selector + info */}
          <motion.div variants={fadeUp} transition={{ duration: 0.4 }}>
            {/* Style tabs */}
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-3 lg:grid-cols-2">
              {STYLES.map((style) => {
                const isActive = style.id === activeStyle;
                const Icon = style.icon;
                return (
                  <button
                    key={style.id}
                    onClick={() => {
                      setActiveStyle(style.id);
                      setAutoplay(false);
                    }}
                    className={clsx(
                      "group relative flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all",
                      isActive
                        ? [
                            "border-brand-200 bg-brand-50 shadow-sm ring-1",
                            style.color.ring,
                            "dark:border-brand-800 dark:bg-brand-950/50",
                          ]
                        : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-gray-600 dark:hover:bg-gray-750"
                    )}
                    aria-pressed={isActive}
                  >
                    <div
                      className={clsx(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors",
                        isActive
                          ? [style.color.bg, style.color.text, style.color.darkBg, style.color.darkText]
                          : "bg-gray-100 text-gray-500 group-hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-400 dark:group-hover:bg-gray-600"
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p
                        className={clsx(
                          "text-sm font-semibold",
                          isActive
                            ? "text-gray-900 dark:text-gray-100"
                            : "text-gray-700 dark:text-gray-300"
                        )}
                      >
                        {style.label}
                      </p>
                      <p className="hidden text-[11px] leading-tight text-gray-500 dark:text-gray-400 lg:block">
                        {style.description}
                      </p>
                    </div>
                    {isActive && (
                      <motion.div
                        layoutId="active-style-indicator"
                        className="absolute -right-px -top-px h-3 w-3 rounded-bl-md rounded-tr-xl bg-brand-600"
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active style description (mobile) */}
            <AnimatePresence mode="wait">
              <motion.p
                key={activeStyle}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="mt-3 text-center text-xs text-gray-500 dark:text-gray-400 lg:hidden"
              >
                {active.description}
              </motion.p>
            </AnimatePresence>

            {/* Feature pills */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 dark:border-brand-800 dark:bg-brand-950 dark:text-brand-300">
                <Wand2 className="h-3 w-3" />
                Text-to-image generation
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-200 bg-accent-50 px-3 py-1 text-xs font-medium text-accent-700 dark:border-accent-800 dark:bg-accent-950 dark:text-accent-300">
                <Paintbrush className="h-3 w-3" />
                6 style transfers
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium text-gray-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300">
                <Camera className="h-3 w-3" />
                Background removal
              </span>
            </div>

            {/* CTA */}
            <Link
              href={ROUTES.products}
              className="group mt-6 inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-600/20 transition-all hover:bg-brand-700 hover:shadow-lg hover:shadow-brand-600/30"
            >
              <Sparkles className="h-4 w-4 transition-transform group-hover:rotate-12" />
              Try It Yourself
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
