"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ShoppingBag,
  Sparkles,
  Truck,
  ArrowRight,
  Star,
} from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/types/product";
import { CategoryIcon } from "@/components/CategoryIcon";
import { HeroIllustration } from "@/components/HeroIllustration";
import { AIShowcase } from "@/features/home/AIShowcase";
import { FeaturedCreations } from "@/features/home/FeaturedCreations";
import { CreationMarquee } from "@/features/home/CreationMarquee";
import { Testimonials } from "@/features/home/Testimonials";
import { FAQ } from "@/features/home/FAQ";
import { PricingShowcase } from "@/features/home/PricingShowcase";
import { ROUTES } from "@/lib/constants";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

function HeroDecoration() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Gradient orbs */}
      <div className="absolute -top-24 right-0 h-[500px] w-[500px] rounded-full bg-brand-400/10 blur-3xl" />
      <div className="absolute -bottom-32 -left-20 h-[400px] w-[400px] rounded-full bg-accent-400/10 blur-3xl" />
      {/* Floating shapes */}
      <svg
        className="absolute right-[10%] top-[15%] h-16 w-16 text-brand-300/40"
        viewBox="0 0 64 64"
        fill="none"
      >
        <rect
          x="8"
          y="8"
          width="48"
          height="48"
          rx="12"
          stroke="currentColor"
          strokeWidth="2"
          transform="rotate(15 32 32)"
        />
      </svg>
      <svg
        className="absolute bottom-[20%] left-[8%] h-12 w-12 text-accent-300/40"
        viewBox="0 0 48 48"
        fill="none"
      >
        <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="2" />
      </svg>
      <svg
        className="absolute right-[25%] top-[60%] h-10 w-10 text-brand-200/50"
        viewBox="0 0 40 40"
        fill="none"
      >
        <path
          d="M20 4l4.9 10.5L36 16l-8 8 1.8 11.5L20 30.5 10.2 35.5 12 24 4 16l11.1-1.5z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-white to-accent-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
        <HeroDecoration />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <motion.div
              className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left"
              initial="hidden"
              animate="visible"
              variants={stagger}
            >
              <motion.div
                variants={fadeUp}
                transition={{ duration: 0.5 }}
                className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-sm font-medium text-brand-700 dark:border-brand-800 dark:bg-brand-950 dark:text-brand-300 lg:mx-0"
              >
                <Sparkles className="h-3.5 w-3.5" />
                AI-powered custom merch
              </motion.div>
              <motion.h1
                variants={fadeUp}
                transition={{ duration: 0.5 }}
                className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100 sm:text-5xl lg:text-6xl"
              >
                Turn your ideas into{" "}
                <span className="bg-gradient-to-r from-brand-600 to-accent-600 bg-clip-text text-transparent">
                  custom products
                </span>{" "}
                with AI
              </motion.h1>
              <motion.p
                variants={fadeUp}
                transition={{ duration: 0.5 }}
                className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-400"
              >
                Upload a photo, describe a design, or pick a style — our AI creates it, and we print
                it on mugs, t-shirts, hoodies, phone cases, and more. Delivered to your door.
              </motion.p>
              <motion.div
                variants={fadeUp}
                transition={{ duration: 0.5 }}
                className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start"
              >
                <Link
                  href={ROUTES.products}
                  className="group inline-flex items-center gap-2 rounded-lg bg-brand-600 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-brand-600/25 transition-all hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-600/30"
                >
                  <Sparkles className="h-5 w-5 transition-transform group-hover:rotate-12" />
                  Start Creating
                </Link>
                <Link
                  href={ROUTES.products}
                  className="group inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-6 py-3 text-base font-semibold text-gray-700 shadow-sm transition-all hover:border-gray-400 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 dark:hover:border-gray-500 dark:hover:bg-gray-700"
                >
                  Browse Products
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </motion.div>

              {/* Social proof */}
              <motion.div
                variants={fadeUp}
                transition={{ duration: 0.5 }}
                className="mt-10 flex items-center justify-center gap-1 text-sm text-gray-400 lg:justify-start"
              >
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="ml-2">Loved by creators everywhere</span>
              </motion.div>
            </motion.div>

            {/* Hero illustration — hidden on small mobile, visible from sm up */}
            <div className="relative hidden sm:block">
              <HeroIllustration className="relative mx-auto max-w-sm lg:max-w-md" />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-t border-gray-100 bg-white py-16 dark:border-gray-800 dark:bg-gray-950 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 sm:text-3xl">How It Works</h2>
            <p className="mt-3 text-gray-500 dark:text-gray-400">Three simple steps to your custom product</p>
          </motion.div>

          <motion.div
            className="relative mt-14 grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
          >
            {/* Connecting line (desktop only) */}
            <div
              className="pointer-events-none absolute left-[calc(16.67%+28px)] right-[calc(16.67%+28px)] top-7 hidden h-px sm:block"
              aria-hidden="true"
            >
              <div className="h-full w-full bg-gradient-to-r from-brand-200 via-accent-200 to-emerald-200 dark:from-brand-800 dark:via-accent-800 dark:to-emerald-800" />
            </div>

            {[
              {
                step: 1,
                icon: ShoppingBag,
                color: "brand",
                title: "Choose Your Product",
                desc: "Pick from mugs, t-shirts, hoodies, phone cases, tote bags, stickers, and more.",
              },
              {
                step: 2,
                icon: Sparkles,
                color: "accent",
                title: "Design with AI",
                desc: "Upload a photo and apply AI styles, or describe what you want and let AI create it for you.",
              },
              {
                step: 3,
                icon: Truck,
                color: "green",
                title: "Order & Receive",
                desc: "We print and ship your custom product directly to you (or as a gift). No minimums.",
              },
            ].map((item) => (
              <motion.div
                key={item.step}
                variants={fadeUp}
                transition={{ duration: 0.4 }}
                className="relative text-center"
              >
                <div className="relative mx-auto flex h-14 w-14 items-center justify-center">
                  {/* Step number badge */}
                  <div
                    className={`absolute -right-1 -top-1 z-10 flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold text-white ${
                      item.color === "brand"
                        ? "bg-brand-600"
                        : item.color === "accent"
                          ? "bg-accent-600"
                          : "bg-emerald-600"
                    }`}
                  >
                    {item.step}
                  </div>
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-full ${
                      item.color === "brand"
                        ? "bg-brand-100 text-brand-600 dark:bg-brand-900/50 dark:text-brand-400"
                        : item.color === "accent"
                          ? "bg-accent-100 text-accent-600 dark:bg-accent-900/50 dark:text-accent-400"
                          : "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/50 dark:text-emerald-400"
                    }`}
                  >
                    <item.icon className="h-6 w-6" />
                  </div>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-gray-900 dark:text-gray-100">{item.title}</h3>
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="border-t border-gray-100 bg-gray-50 py-16 dark:border-gray-800 dark:bg-gray-900 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 sm:text-3xl">
              What Will You Create?
            </h2>
            <p className="mt-3 text-gray-500 dark:text-gray-400">Browse our product catalog and start designing</p>
          </motion.div>

          <motion.div
            className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
          >
            {PRODUCT_CATEGORIES.map((cat) => (
              <motion.div key={cat.id} variants={fadeUp} transition={{ duration: 0.35 }}>
                <Link
                  href={ROUTES.category(cat.slug)}
                  className="group flex flex-col items-center gap-3 rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-brand-200 hover:shadow-md dark:border-gray-700 dark:bg-gray-800 dark:hover:border-brand-700"
                >
                  <CategoryIcon
                    icon={cat.icon}
                    className="h-8 w-8 text-brand-500 transition-transform group-hover:scale-110"
                  />
                  <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">{cat.name}</span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* AI Features Showcase — interactive style transfer demo */}
      <AIShowcase />

      {/* Featured Creations */}
      <FeaturedCreations />

      {/* Creation Marquee — auto-scrolling prompt showcase */}
      <CreationMarquee />

      {/* Testimonials */}
      <Testimonials />

      {/* FAQ */}
      <FAQ />

      {/* Pricing */}
      <PricingShowcase />

      {/* CTA */}
      <section className="border-t border-gray-100 bg-gradient-to-r from-brand-600 to-accent-600 py-16 dark:border-gray-800 sm:py-20">
        <motion.div
          className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          <motion.h2
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="text-2xl font-bold text-white sm:text-3xl"
          >
            Ready to make something awesome?
          </motion.h2>
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="mt-4 text-lg text-white/80"
          >
            No design skills needed. No minimum orders. Just your imagination and our AI.
          </motion.p>
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
            <Link
              href={ROUTES.products}
              className="group mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-base font-semibold text-brand-700 shadow-lg transition-all hover:bg-gray-50 hover:shadow-xl"
            >
              <Sparkles className="h-5 w-5 transition-transform group-hover:rotate-12" />
              Start Creating Now
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
