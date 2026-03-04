"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import clsx from "clsx";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  text: string;
  product: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Sarah M.",
    role: "Small business owner",
    avatar: "SM",
    rating: 5,
    text: "I used the AI style transfer to turn my dog's photo into a cartoon and put it on mugs for my whole family. Everyone loved them! The quality of the print was way better than I expected.",
    product: "Custom Mugs",
  },
  {
    id: 2,
    name: "Marcus T.",
    role: "Graphic designer",
    avatar: "MT",
    rating: 5,
    text: "As a designer, I was skeptical about AI-generated art. But the text-to-image feature is genuinely impressive for quick merch ideas. I use it to prototype designs before finalizing in my own tools.",
    product: "T-Shirts & Hoodies",
  },
  {
    id: 3,
    name: "Priya K.",
    role: "Event organizer",
    avatar: "PK",
    rating: 5,
    text: "Ordered 30 custom t-shirts for our company retreat. The design studio made it easy to position our logo perfectly. Shipping was fast and the print quality held up great after multiple washes.",
    product: "Custom T-Shirts",
  },
  {
    id: 4,
    name: "Alex R.",
    role: "Content creator",
    avatar: "AR",
    rating: 4,
    text: "I generated a design from a text prompt for my YouTube channel merch in under 2 minutes. The AI nailed the vibe I was going for. Would love more font options for text overlays though!",
    product: "Hoodies & Stickers",
  },
  {
    id: 5,
    name: "Jessica L.",
    role: "Gift enthusiast",
    avatar: "JL",
    rating: 5,
    text: "The gift checkout option is a lifesaver. I uploaded a family photo, applied the watercolor style, and sent it as a surprise birthday gift on a tote bag. My sister cried happy tears!",
    product: "Tote Bags",
  },
  {
    id: 6,
    name: "David C.",
    role: "Pet parent",
    avatar: "DC",
    rating: 5,
    text: "Turned my cat into pixel art and put it on a phone case. The drag-and-resize on the canvas made positioning super intuitive. Already ordered three more products with different styles.",
    product: "Phone Cases",
  },
];

const AVATAR_COLORS = [
  "bg-brand-100 text-brand-700 dark:bg-brand-900/50 dark:text-brand-300",
  "bg-accent-100 text-accent-700 dark:bg-accent-900/50 dark:text-accent-300",
  "bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300",
  "bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300",
  "bg-rose-100 text-rose-700 dark:bg-rose-900/50 dark:text-rose-300",
  "bg-sky-100 text-sky-700 dark:bg-sky-900/50 dark:text-sky-300",
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={clsx(
            "h-3.5 w-3.5",
            i < rating ? "fill-amber-400 text-amber-400" : "fill-gray-200 text-gray-200 dark:fill-gray-700 dark:text-gray-700"
          )}
        />
      ))}
    </div>
  );
}

function TestimonialCard({ testimonial, index }: { testimonial: Testimonial; index: number }) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-gray-700 dark:bg-gray-800">
      {/* Quote icon */}
      <Quote className="mb-3 h-5 w-5 text-brand-200 dark:text-brand-700" />

      {/* Review text */}
      <p className="flex-1 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{testimonial.text}</p>

      {/* Product tag */}
      <div className="mt-4 mb-4">
        <span className="inline-flex rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-700 dark:bg-brand-950 dark:text-brand-300">
          {testimonial.product}
        </span>
      </div>

      {/* Author + rating */}
      <div className="flex items-center gap-3 border-t border-gray-100 pt-4 dark:border-gray-700">
        <div
          className={clsx(
            "flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold",
            AVATAR_COLORS[index % AVATAR_COLORS.length]
          )}
        >
          {testimonial.avatar}
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{testimonial.name}</p>
          <p className="text-xs text-gray-400 dark:text-gray-500">{testimonial.role}</p>
        </div>
        <StarRating rating={testimonial.rating} />
      </div>
    </div>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const AUTO_ROTATE_INTERVAL = 6000;

const STATS = [
  { target: 10, suffix: "K+", label: "Products Created" },
  { target: 4.9, suffix: "/5", label: "Average Rating", decimals: 1 },
  { target: 50, suffix: "+", label: "Countries Shipped" },
  { target: 98, suffix: "%", label: "Satisfaction Rate" },
];

function useCountUp(target: number, inView: boolean, duration = 1.6, decimals = 0): string {
  const [value, setValue] = useState(0);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!inView || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    const startTime = performance.now();
    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / (duration * 1000), 1);
      // Ease-out cubic for a satisfying deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(eased * target);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target, duration, decimals]);

  return value.toFixed(decimals);
}

function AnimatedStat({ target, suffix, label, decimals = 0 }: {
  target: number;
  suffix: string;
  label: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const display = useCountUp(target, inView, 1.6, decimals);

  return (
    <div
      ref={ref}
      className="rounded-xl border border-gray-200 bg-white p-4 text-center shadow-sm dark:border-gray-700 dark:bg-gray-800"
    >
      <p className="text-xl font-bold text-brand-600 sm:text-2xl">
        {display}{suffix}
      </p>
      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{label}</p>
    </div>
  );
}

export function Testimonials() {
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const perPage = 3;
  const totalPages = Math.ceil(TESTIMONIALS.length / perPage);
  const visibleTestimonials = TESTIMONIALS.slice(
    page * perPage,
    page * perPage + perPage
  );

  const advance = useCallback(() => {
    setPage((p) => (p + 1) % totalPages);
  }, [totalPages]);

  useEffect(() => {
    if (paused) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      intervalRef.current = null;
      return;
    }
    intervalRef.current = setInterval(advance, AUTO_ROTATE_INTERVAL);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [paused, advance]);

  const handleManualNav = (newPage: number) => {
    setPage(newPage);
    // Reset the timer on manual interaction so it doesn't jump immediately
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (!paused) {
      intervalRef.current = setInterval(advance, AUTO_ROTATE_INTERVAL);
    }
  };

  return (
    <section className="border-t border-gray-100 bg-gray-50 py-16 sm:py-20 dark:border-gray-800 dark:bg-gray-900/50">
      <div
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={(e) => {
          // Only unpause if focus left the container entirely
          if (!e.currentTarget.contains(e.relatedTarget)) {
            setPaused(false);
          }
        }}
      >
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
            What Creators Are Saying
          </h2>
          <p className="mt-3 text-gray-500 dark:text-gray-400">
            Real reviews from people who turned their ideas into custom products
          </p>

          {/* Aggregate rating */}
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 shadow-sm dark:border-gray-700 dark:bg-gray-800">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">4.9</span>
            <span className="text-sm text-gray-400 dark:text-gray-500">from 200+ reviews</span>
          </div>
        </motion.div>

        {/* Testimonial cards */}
        <div className="relative mt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={page}
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -10 }}
              variants={stagger}
            >
              {visibleTestimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.id}
                  variants={fadeUp}
                  transition={{ duration: 0.35 }}
                >
                  <TestimonialCard
                    testimonial={testimonial}
                    index={page * perPage + index}
                  />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-3">
              <button
                onClick={() => handleManualNav(Math.max(0, page - 1))}
                disabled={page === 0}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 transition-all hover:border-gray-300 hover:shadow-sm disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-gray-600"
                aria-label="Previous reviews"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex gap-1.5">
                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i}
                    onClick={() => handleManualNav(i)}
                    className={clsx(
                      "h-2 rounded-full transition-all",
                      i === page
                        ? "w-6 bg-brand-600"
                        : "w-2 bg-gray-300 hover:bg-gray-400 dark:bg-gray-600 dark:hover:bg-gray-500"
                    )}
                    aria-label={`Page ${i + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={() => handleManualNav((page + 1) % totalPages)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 transition-all hover:border-gray-300 hover:shadow-sm dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-gray-600"
                aria-label="Next reviews"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Auto-rotation progress bar */}
          {totalPages > 1 && (
            <div className="mx-auto mt-3 h-0.5 w-24 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
              <motion.div
                key={`progress-${page}-${paused}`}
                className="h-full rounded-full bg-brand-500"
                initial={{ width: "0%" }}
                animate={{ width: paused ? undefined : "100%" }}
                transition={paused ? { duration: 0 } : { duration: AUTO_ROTATE_INTERVAL / 1000, ease: "linear" }}
              />
            </div>
          )}
        </div>

        {/* Stats bar — animated counters */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={fadeUp}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {STATS.map((stat) => (
            <AnimatedStat
              key={stat.label}
              target={stat.target}
              suffix={stat.suffix}
              label={stat.label}
              decimals={stat.decimals}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
