"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import {
  Star,
  ThumbsUp,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  MessageSquare,
} from "lucide-react";

/* ---------- Types ---------- */

interface Review {
  id: string;
  name: string;
  rating: number;
  date: string;
  title: string;
  body: string;
  verified: boolean;
  helpfulCount: number;
  productType: string;
}

interface ProductReviewsProps {
  productId: string;
}

/* ---------- Deterministic Seed ---------- */

/** Simple hash of a string to a number (for deterministic "randomness" per product). */
function hashCode(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return Math.abs(hash);
}

/** Seeded pseudo-random number generator (LCG). */
function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0x7fffffff;
    return s / 0x7fffffff;
  };
}

/* ---------- Mock Data Pool ---------- */

const REVIEWER_NAMES = [
  "Sarah M.", "James R.", "Emily T.", "Marcus K.", "Jessica L.",
  "David W.", "Priya S.", "Alex C.", "Olivia J.", "Noah B.",
  "Ava H.", "Lucas G.", "Mia D.", "Ethan P.", "Sofia V.",
  "Liam F.", "Charlotte N.", "Benjamin A.", "Amelia Z.", "Henry Q.",
];

const REVIEW_TITLES_5 = [
  "Absolutely love it!",
  "Better than expected",
  "Perfect gift idea",
  "Amazing quality!",
  "My new favorite",
  "Exceeded expectations",
  "Stunning design",
  "Will order again",
  "Worth every penny",
  "So impressive!",
];

const REVIEW_TITLES_4 = [
  "Really great product",
  "Very happy with this",
  "Good quality overall",
  "Nice design, love it",
  "Pleasantly surprised",
];

const REVIEW_TITLES_3 = [
  "Decent, not bad",
  "Good but not great",
  "Okay for the price",
];

const REVIEW_BODIES_5 = [
  "The print quality is outstanding — the colors are vibrant and the detail is incredibly sharp. I used the AI design generator and the result turned out even better than I imagined. Already thinking about what to order next!",
  "Ordered this as a gift and the recipient absolutely loved it. The material feels premium and the design came out perfectly. The whole process from upload to delivery was smooth and easy.",
  "I've ordered custom products from several sites before and this is by far the best quality I've received. The AI style transfer turned my dog's photo into the most adorable cartoon. 10/10 would recommend.",
  "This exceeded my expectations in every way. The design looks exactly like the preview, the material is high quality, and it arrived faster than expected. Already ordered two more for friends.",
  "I was skeptical about AI-generated designs but wow — the results are incredible. I described what I wanted and got four amazing options. The final product matches the preview perfectly.",
  "Such a fun and easy way to create unique products! I uploaded a family photo, applied the watercolor style, and the result was beautiful. The print quality does it justice.",
  "Ordered matching products for my whole team using the AI generator. Everyone was blown away by how good they turned out. The bulk ordering was smooth and everything arrived on time.",
  "The pop art style transfer is seriously impressive. Turned a simple photo into artwork that looks like it belongs in a gallery. Printed perfectly on the product with vivid colors.",
];

const REVIEW_BODIES_4 = [
  "Great product overall. The print quality is good and the colors are accurate. Only minor complaint is the shipping took a bit longer than expected, but the result was worth the wait.",
  "Really pleased with how the design came out. The AI generator did a great job with my description. The product itself feels durable and well-made. Would order again.",
  "Nice quality and the design looks good. The style transfer feature is really cool — turned my photo into a nice cartoon version. Slightly smaller than I expected but still looks great.",
  "Good purchase! The customization process was intuitive and the preview was accurate. The product quality is solid. Would have given 5 stars if shipping was a bit faster.",
];

const REVIEW_BODIES_3 = [
  "Product quality is fine for the price. The design came out okay but the colors are slightly less vibrant than the preview showed. Not bad but I had higher expectations.",
  "Decent product. The AI-generated design was cool but the print could be a bit sharper. Still, it's a unique item and I like having something custom.",
];

const PRODUCT_TYPES = [
  "Mug", "T-Shirt", "Hoodie", "Phone Case", "Tote Bag", "Sticker",
];

/* ---------- Review Generator ---------- */

function generateReviews(productId: string): Review[] {
  const seed = hashCode(productId);
  const rand = seededRandom(seed);

  // 6-12 reviews per product
  const count = 6 + Math.floor(rand() * 7);
  const reviews: Review[] = [];

  // Determine the product type from the hash
  const productType = PRODUCT_TYPES[seed % PRODUCT_TYPES.length] ?? "Product";

  for (let i = 0; i < count; i++) {
    // Weight ratings toward 4-5 stars (realistic for a good product)
    const ratingRoll = rand();
    const rating = ratingRoll < 0.45 ? 5 : ratingRoll < 0.80 ? 4 : ratingRoll < 0.95 ? 3 : 2;

    const nameIndex = Math.floor(rand() * REVIEWER_NAMES.length);
    const name = REVIEWER_NAMES[nameIndex] ?? "User";

    let title: string;
    let body: string;

    if (rating === 5) {
      title = REVIEW_TITLES_5[Math.floor(rand() * REVIEW_TITLES_5.length)] ?? "Great!";
      body = REVIEW_BODIES_5[Math.floor(rand() * REVIEW_BODIES_5.length)] ?? "";
    } else if (rating === 4) {
      title = REVIEW_TITLES_4[Math.floor(rand() * REVIEW_TITLES_4.length)] ?? "Good product";
      body = REVIEW_BODIES_4[Math.floor(rand() * REVIEW_BODIES_4.length)] ?? "";
    } else {
      title = REVIEW_TITLES_3[Math.floor(rand() * REVIEW_TITLES_3.length)] ?? "Decent";
      body = REVIEW_BODIES_3[Math.floor(rand() * REVIEW_BODIES_3.length)] ?? "";
    }

    // Generate a date in the last 6 months
    const daysAgo = Math.floor(rand() * 180);
    const date = new Date(Date.now() - daysAgo * 86400000);
    const dateStr = date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

    reviews.push({
      id: `${productId}-review-${i}`,
      name,
      rating,
      date: dateStr,
      title,
      body,
      verified: rand() > 0.15, // 85% verified
      helpfulCount: Math.floor(rand() * 24),
      productType,
    });
  }

  // Sort by date (most recent first) — deterministic via stable seed
  return reviews.sort((a, b) => b.helpfulCount - a.helpfulCount);
}

/* ---------- Helpers ---------- */

function computeStats(reviews: Review[]) {
  const total = reviews.length;
  const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
  const average = total > 0 ? sum / total : 0;

  const breakdown: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  for (const r of reviews) {
    breakdown[r.rating] = (breakdown[r.rating] ?? 0) + 1;
  }

  return { total, average, breakdown };
}

/* ---------- Sub-components ---------- */

function StarRating({ rating, size = "sm" }: { rating: number; size?: "sm" | "md" | "lg" }) {
  const sizeClass = size === "lg" ? "h-5 w-5" : size === "md" ? "h-4 w-4" : "h-3.5 w-3.5";

  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={clsx(
            sizeClass,
            star <= rating
              ? "fill-amber-400 text-amber-400"
              : "fill-gray-200 text-gray-200 dark:fill-gray-700 dark:text-gray-700"
          )}
        />
      ))}
    </div>
  );
}

interface RatingBarProps {
  stars: number;
  count: number;
  total: number;
}

function RatingBar({ stars, count, total }: RatingBarProps) {
  const pct = total > 0 ? (count / total) * 100 : 0;

  return (
    <div className="flex items-center gap-2">
      <span className="w-7 text-right text-xs font-medium text-gray-500 dark:text-gray-400">
        {stars}
      </span>
      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
        <motion.div
          className="h-full rounded-full bg-amber-400"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.6, delay: (5 - stars) * 0.08, ease: "easeOut" }}
        />
      </div>
      <span className="w-7 text-left text-xs text-gray-400 dark:text-gray-500">
        {count}
      </span>
    </div>
  );
}

interface ReviewCardProps {
  review: Review;
  index: number;
}

function ReviewCard({ review, index }: ReviewCardProps) {
  const [helpful, setHelpful] = useState(false);
  const [helpfulCount, setHelpfulCount] = useState(review.helpfulCount);

  const handleHelpful = () => {
    if (helpful) {
      setHelpful(false);
      setHelpfulCount((c) => c - 1);
    } else {
      setHelpful(true);
      setHelpfulCount((c) => c + 1);
    }
  };

  // Generate initials for avatar
  const initials = review.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  // Deterministic avatar color from name
  const colors = [
    "bg-brand-100 text-brand-700 dark:bg-brand-900/50 dark:text-brand-400",
    "bg-accent-100 text-accent-700 dark:bg-accent-900/50 dark:text-accent-400",
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-400",
    "bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-400",
    "bg-sky-100 text-sky-700 dark:bg-sky-900/50 dark:text-sky-400",
    "bg-rose-100 text-rose-700 dark:bg-rose-900/50 dark:text-rose-400",
    "bg-violet-100 text-violet-700 dark:bg-violet-900/50 dark:text-violet-400",
  ];
  const avatarColor = colors[hashCode(review.name) % colors.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.06 }}
      className="rounded-xl border border-gray-200 bg-white p-5 transition-shadow hover:shadow-sm dark:border-gray-700 dark:bg-gray-800"
    >
      {/* Header: Avatar + Name + Date */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className={clsx(
              "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold",
              avatarColor
            )}
          >
            {initials}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                {review.name}
              </span>
              {review.verified && (
                <span className="inline-flex items-center gap-0.5 rounded-full bg-green-50 px-2 py-0.5 text-[10px] font-semibold text-green-700 dark:bg-green-950/50 dark:text-green-400">
                  <CheckCircle className="h-2.5 w-2.5" />
                  Verified
                </span>
              )}
            </div>
            <p className="text-xs text-gray-400 dark:text-gray-500">{review.date}</p>
          </div>
        </div>
        <StarRating rating={review.rating} />
      </div>

      {/* Review content */}
      <h4 className="mt-3 text-sm font-semibold text-gray-900 dark:text-gray-100">
        {review.title}
      </h4>
      <p className="mt-1.5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
        {review.body}
      </p>

      {/* Helpful button */}
      <div className="mt-4 flex items-center gap-4">
        <button
          onClick={handleHelpful}
          className={clsx(
            "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors",
            helpful
              ? "bg-brand-50 text-brand-600 dark:bg-brand-950/50 dark:text-brand-400"
              : "text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:text-gray-500 dark:hover:bg-gray-700 dark:hover:text-gray-300"
          )}
        >
          <ThumbsUp className={clsx("h-3.5 w-3.5", helpful && "fill-current")} />
          Helpful{helpfulCount > 0 ? ` (${helpfulCount})` : ""}
        </button>
      </div>
    </motion.div>
  );
}

/* ---------- Main Component ---------- */

const INITIAL_SHOW = 3;

export function ProductReviews({ productId }: ProductReviewsProps) {
  const reviews = useMemo(() => generateReviews(productId), [productId]);
  const stats = useMemo(() => computeStats(reviews), [reviews]);
  const [showAll, setShowAll] = useState(false);

  const displayedReviews = showAll ? reviews : reviews.slice(0, INITIAL_SHOW);
  const hasMore = reviews.length > INITIAL_SHOW;

  return (
    <div>
      <div className="mb-6 flex items-center gap-2">
        <MessageSquare className="h-5 w-5 text-gray-400 dark:text-gray-500" />
        <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">
          Customer Reviews
        </h2>
      </div>

      {/* Summary bar */}
      <div className="mb-8 grid grid-cols-1 gap-6 rounded-xl border border-gray-200 bg-gray-50/50 p-6 sm:grid-cols-[auto_1fr] dark:border-gray-700 dark:bg-gray-800/50">
        {/* Left: Average rating */}
        <div className="flex flex-col items-center justify-center gap-1.5 sm:min-w-[140px] sm:border-r sm:border-gray-200 sm:pr-6 sm:dark:border-gray-700">
          <span className="text-4xl font-bold text-gray-900 dark:text-gray-100">
            {stats.average.toFixed(1)}
          </span>
          <StarRating rating={Math.round(stats.average)} size="md" />
          <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">
            {stats.total} review{stats.total !== 1 ? "s" : ""}
          </p>
        </div>

        {/* Right: Rating breakdown */}
        <div className="flex flex-col justify-center gap-1.5">
          {[5, 4, 3, 2, 1].map((stars) => (
            <RatingBar
              key={stars}
              stars={stars}
              count={stats.breakdown[stars] ?? 0}
              total={stats.total}
            />
          ))}
        </div>
      </div>

      {/* Review cards */}
      <div className="flex flex-col gap-4">
        {displayedReviews.map((review, i) => (
          <ReviewCard key={review.id} review={review} index={i} />
        ))}
      </div>

      {/* Show more / less */}
      {hasMore && (
        <div className="mt-6 text-center">
          <button
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:border-gray-600"
          >
            {showAll ? (
              <>
                Show Less
                <ChevronUp className="h-4 w-4" />
              </>
            ) : (
              <>
                Show All {reviews.length} Reviews
                <ChevronDown className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
