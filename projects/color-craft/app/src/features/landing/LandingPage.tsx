import { Link } from "react-router-dom";
import { Palette, Eye, Download, Sparkles, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { generateDailyPalette } from "@/lib/daily";
import { nearestColorName } from "@/lib/color-names";
import { usePalettes } from "../community/usePalettes";
import PaletteCard from "../community/PaletteCard";

function HeroSwatches() {
  const palettes = [
    ["#8B5CF6", "#F43F5E", "#F59E0B", "#10B981", "#3B82F6"],
    ["#EC4899", "#A855F7", "#6366F1", "#06B6D4", "#14B8A6"],
    ["#F97316", "#EF4444", "#8B5CF6", "#6366F1", "#3B82F6"],
  ];

  return (
    <div className="relative mx-auto h-48 w-full max-w-lg sm:h-64">
      {palettes.map((colors, pIdx) => (
        <motion.div
          key={pIdx}
          initial={{ opacity: 0, y: 20, rotate: -5 + pIdx * 5 }}
          animate={{ opacity: 1, y: 0, rotate: -8 + pIdx * 8 }}
          transition={{ delay: 0.2 + pIdx * 0.15, duration: 0.6 }}
          className="absolute inset-x-0 mx-auto flex w-64 overflow-hidden rounded-xl shadow-lg sm:w-80"
          style={{
            top: `${pIdx * 28}px`,
            left: `${50 + (pIdx - 1) * 40}px`,
            zIndex: pIdx,
          }}
        >
          {colors.map((hex, i) => (
            <div
              key={i}
              className="h-16 flex-1 sm:h-20"
              style={{ backgroundColor: hex }}
            />
          ))}
        </motion.div>
      ))}
    </div>
  );
}

const FEATURES = [
  {
    icon: Palette,
    title: "Smart Generation",
    description:
      "Create palettes from color theory, photo extraction, or mood keywords. Lock colors and regenerate the rest.",
  },
  {
    icon: Eye,
    title: "Accessibility First",
    description:
      "Built-in WCAG contrast checker shows which color pairs pass AA and AAA standards.",
  },
  {
    icon: Download,
    title: "Developer Export",
    description:
      "One-click export to CSS variables, Tailwind config, SCSS variables, or JSON.",
  },
  {
    icon: Sparkles,
    title: "Daily Inspiration",
    description:
      "A fresh curated palette every day. Browse past palettes and remix your favorites.",
  },
] as const;

function LandingPage() {
  const { palettes } = usePalettes("trending", null);
  const trendingPalettes = palettes.slice(0, 3);
  const todayColors = generateDailyPalette(new Date());

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-b from-accent-light to-transparent px-4 pb-20 pt-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl font-bold leading-tight tracking-tight text-text-primary sm:text-5xl">
                Beautiful Color Palettes.{" "}
                <span className="text-accent">Made Together.</span>
              </h1>
              <p className="mt-4 max-w-lg text-lg text-text-secondary">
                Generate, discover, and export color palettes with built-in
                accessibility checking and developer-ready export.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/generate"
                  className="flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-accent-hover hover:shadow-md active:scale-[0.98]"
                >
                  Create a Palette
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
                <Link
                  to="/explore"
                  className="rounded-lg border border-border bg-surface px-6 py-3 text-sm font-semibold text-text-primary shadow-sm transition-all hover:bg-surface-elevated hover:shadow-md"
                >
                  Explore Palettes
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <HeroSwatches />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="text-2xl font-bold text-text-primary sm:text-3xl">
              How it works
            </h2>
            <p className="mt-2 text-text-secondary">
              From idea to code in seconds
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="rounded-xl border border-border bg-surface p-6 text-center shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-light text-accent">
                  <feature.icon className="h-6 w-6" strokeWidth={1.5} />
                </div>
                <h3 className="text-base font-semibold text-text-primary">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-text-secondary">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-surface-elevated/50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold text-text-primary">
              Today's Palette
            </h2>
            <Link
              to="/daily"
              className="flex items-center gap-1 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
            >
              View all
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>
          <div className="flex overflow-hidden rounded-xl shadow-sm">
            {todayColors.map((hex, i) => (
              <div
                key={i}
                className="flex h-20 flex-1 items-end justify-center pb-2 sm:h-28"
                style={{ backgroundColor: hex }}
              >
                <span className="font-mono text-xs text-white/80 drop-shadow">
                  {hex.toUpperCase()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold text-text-primary">
              Trending Palettes
            </h2>
            <Link
              to="/explore"
              className="flex items-center gap-1 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
            >
              See all
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {trendingPalettes.map((palette, i) => (
              <PaletteCard key={palette.id} palette={palette} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-accent-light/30 px-4 py-16 text-center sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl">
          <h2 className="text-2xl font-bold text-text-primary">
            Start creating beautiful palettes
          </h2>
          <p className="mt-2 text-text-secondary">
            No account needed. Generate your first palette in seconds.
          </p>
          <Link
            to="/generate"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-accent px-8 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-accent-hover hover:shadow-md"
          >
            Get Started
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default LandingPage;
