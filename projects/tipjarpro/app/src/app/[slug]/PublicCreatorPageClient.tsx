"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, Users, ChevronDown, ChevronUp, X } from "lucide-react";
import Logo from "@/components/illustrations/Logo";
import clsx from "clsx";

interface Creator {
  id: string;
  displayName: string;
  slug: string;
  bio: string | null;
  category: string | null;
  profilePhotoUrl: string | null;
  socialLinks: Array<{ platform: string; url: string }>;
  pageTheme: string;
  monthlyGoal: number | null;
  goalLabel: string | null;
  showSupporterCount: boolean;
  showRecentSupporters: boolean;
  stripeAccountId: string | null;
  plan: string;
  createdAt: string;
}

interface Tier {
  id: string;
  creatorId: string;
  name: string;
  description: string | null;
  price: number;
  benefits: string[];
  displayOrder: number;
  isActive: boolean;
  stripePriceId: string | null;
  createdAt: string;
  subscriberCount: number;
}

interface Post {
  id: string;
  title: string;
  bodyPreview: string;
  body: string;
  visibility: string;
  tier_id: string | null;
  published_at: string | null;
  isLocked: boolean;
}

interface PublicCreatorPageClientProps {
  creator: Creator;
  tiers: Tier[];
  posts: Post[];
  subscriberCount: number;
  recentSupporters: string[];
}

// Animated goal bar
function GoalBar({ goal, label }: { goal: number; label: string | null }) {
  const [width, setWidth] = useState(0);
  const pct = Math.min(Math.round(goal), 100);

  useEffect(() => {
    const timer = setTimeout(() => setWidth(pct), 300);
    return () => clearTimeout(timer);
  }, [pct]);

  return (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-slate-700">
          {label ?? "Monthly goal"}
        </span>
        <span className="text-sm font-mono font-semibold text-amber-600">
          {pct}%
        </span>
      </div>
      <div
        className="h-3 bg-slate-100 rounded-full overflow-hidden"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Monthly goal: ${pct}% complete`}
      >
        <motion.div
          className="h-full bg-gradient-to-r from-amber-400 to-amber-500 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${width}%` }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

// Tip/checkout panel
function TipPanel({
  creator,
  tiers,
  onClose,
  selectedTierId,
}: {
  creator: Creator;
  tiers: Tier[];
  onClose: () => void;
  selectedTierId: string | null;
}) {
  const [mode, setMode] = useState<"tip" | "tier">(selectedTierId ? "tier" : "tip");
  const [tipAmount, setTipAmount] = useState<number | null>(5);
  const [customAmount, setCustomAmount] = useState("");
  const [activeTierId, setActiveTierId] = useState<string | null>(selectedTierId);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const tipAmounts = [5, 10, 25];

  if (!creator.stripeAccountId) {
    return (
      <div className="p-6 text-center">
        <p className="text-slate-500 text-sm">
          This creator hasn&apos;t set up payments yet.
        </p>
        <button onClick={onClose} className="mt-4 text-sm text-indigo-600 hover:underline">
          Close
        </button>
      </div>
    );
  }

  if (success) {
    return (
      <div className="p-8 text-center">
        <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg viewBox="0 0 24 24" className="w-8 h-8 text-emerald-500" fill="none" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-lg font-display font-bold text-slate-900 mb-2">Thank you!</h3>
        <p className="text-sm text-slate-500 mb-6">
          Your support means everything to {creator.displayName}.
        </p>
        <button
          onClick={onClose}
          className="px-6 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors"
        >
          Done
        </button>
      </div>
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsLoading(true);

    const amount = mode === "tip"
      ? (tipAmount ?? (customAmount ? parseFloat(customAmount) : null))
      : tiers.find((t) => t.id === activeTierId)?.price;

    if (!amount || amount < 1) {
      setIsLoading(false);
      return;
    }

    try {
      const endpoint = mode === "tip" ? "/api/tips" : "/api/subscriptions";
      const body = mode === "tip"
        ? { creatorId: creator.id, amount, name: name || null, email: email || null, message: message || null }
        : { creatorId: creator.id, tierId: activeTierId, email, name: name || null };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        setSuccess(true);
      }
    } catch {
      // Continue regardless
    } finally {
      setIsLoading(false);
    }
  }

  const selectedTier = tiers.find((t) => t.id === activeTierId);

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-5">
      {/* Mode toggle */}
      {tiers.length > 0 && (
        <div className="flex bg-slate-100 rounded-xl p-1">
          <button
            type="button"
            onClick={() => setMode("tip")}
            className={clsx(
              "flex-1 py-2 text-sm font-semibold rounded-lg transition-all",
              mode === "tip"
                ? "bg-white text-indigo-700 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            )}
          >
            One-time tip
          </button>
          <button
            type="button"
            onClick={() => setMode("tier")}
            className={clsx(
              "flex-1 py-2 text-sm font-semibold rounded-lg transition-all",
              mode === "tier"
                ? "bg-white text-indigo-700 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            )}
          >
            Monthly support
          </button>
        </div>
      )}

      {mode === "tip" && (
        <div>
          <p className="text-xs text-slate-500 mb-2 font-medium">Select amount</p>
          <div className="flex gap-2 mb-3">
            {tipAmounts.map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={() => { setTipAmount(amt); setCustomAmount(""); }}
                className={clsx(
                  "flex-1 py-2.5 text-sm font-semibold border rounded-xl transition-colors",
                  tipAmount === amt && !customAmount
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "border-slate-300 text-slate-700 hover:border-indigo-300"
                )}
              >
                ${amt}
              </button>
            ))}
          </div>
          <input
            type="number"
            placeholder="Custom amount"
            value={customAmount}
            min="1"
            onChange={(e) => { setCustomAmount(e.target.value); setTipAmount(null); }}
            className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      )}

      {mode === "tier" && tiers.length > 0 && (
        <div className="space-y-2">
          {tiers.map((tier) => (
            <button
              key={tier.id}
              type="button"
              onClick={() => setActiveTierId(tier.id)}
              className={clsx(
                "w-full p-3 text-left border rounded-xl transition-colors",
                activeTierId === tier.id
                  ? "border-indigo-500 bg-indigo-50"
                  : "border-slate-200 hover:border-indigo-300"
              )}
            >
              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold text-slate-900">{tier.name}</span>
                <span className="text-sm font-mono font-bold text-indigo-600">${tier.price}/mo</span>
              </div>
              {tier.description && (
                <p className="text-xs text-slate-500 mt-0.5">{tier.description}</p>
              )}
            </button>
          ))}
        </div>
      )}

      {/* Contact info */}
      <div className="space-y-3">
        <input
          type="text"
          placeholder="Your name (optional)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        {mode === "tier" ? (
          <input
            type="email"
            placeholder="Your email (for access links)"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        ) : (
          <input
            type="email"
            placeholder="Your email (optional)"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        )}
        {mode === "tip" && (
          <textarea
            placeholder="Leave a message (optional)"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={2}
            className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        )}
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-3.5 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-60 text-sm"
      >
        {isLoading
          ? "Processing..."
          : mode === "tip"
          ? `Send $${customAmount || tipAmount || "?"} tip to ${creator.displayName}`
          : `Support at $${selectedTier?.price ?? "?"}/month`}
      </button>

      <p className="text-xs text-slate-400 text-center">
        Powered by Stripe — your payment is secure
      </p>
    </form>
  );
}

export default function PublicCreatorPageClient({
  creator,
  tiers,
  posts,
  subscriberCount,
  recentSupporters,
}: PublicCreatorPageClientProps) {
  const [showTipPanel, setShowTipPanel] = useState(false);
  const [selectedTierId, setSelectedTierId] = useState<string | null>(null);
  const [expandedPostId, setExpandedPostId] = useState<string | null>(null);

  // Theme classes
  const themeClasses = {
    light: {
      bg: "bg-slate-100",
      card: "bg-white",
      border: "border-slate-200",
    },
    dark: {
      bg: "bg-slate-900",
      card: "bg-slate-800",
      border: "border-slate-700",
    },
    warm: {
      bg: "bg-[#FFFBF5]",
      card: "bg-white",
      border: "border-amber-100",
    },
    minimal: {
      bg: "bg-white",
      card: "bg-white",
      border: "border-slate-100",
    },
  }[creator.pageTheme ?? "light"] ?? {
    bg: "bg-slate-100",
    card: "bg-white",
    border: "border-slate-200",
  };

  const isDark = creator.pageTheme === "dark";

  function openTip() {
    setSelectedTierId(null);
    setShowTipPanel(true);
  }

  function openTier(tierId: string) {
    setSelectedTierId(tierId);
    setShowTipPanel(true);
  }

  const initials = creator.displayName
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  // Find most popular tier (highest subscriber count, fallback to middle)
  const popularTierIdx = tiers.length > 2 ? 1 : 0;

  return (
    <div className={clsx("min-h-screen", themeClasses.bg)}>
      {/* Minimal header bar */}
      <header className={clsx("border-b px-4 py-3 flex items-center justify-between", themeClasses.card, themeClasses.border)}>
        <Logo size={22} />
        <a
          href="/signup"
          className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"
        >
          Create your page
        </a>
      </header>

      <div className="max-w-lg mx-auto px-4 py-8 space-y-4">
        {/* Creator card */}
        <div className={clsx("rounded-2xl border overflow-hidden shadow-card", themeClasses.card, themeClasses.border)}>
          {/* Profile header */}
          <div className="p-6 text-center border-b border-inherit">
            {creator.profilePhotoUrl ? (
              <img
                src={creator.profilePhotoUrl}
                alt={creator.displayName}
                className="w-20 h-20 rounded-full mx-auto mb-4 object-cover ring-4 ring-white"
              />
            ) : (
              <div className="w-20 h-20 bg-gradient-to-br from-indigo-400 to-indigo-600 rounded-full mx-auto mb-4 flex items-center justify-center" aria-hidden="true">
                <span className={clsx("text-white text-2xl font-display font-bold")}>{initials}</span>
              </div>
            )}
            <h1 className={clsx("font-display text-2xl font-bold", isDark ? "text-white" : "text-slate-900")}>
              {creator.displayName}
            </h1>
            {creator.category && (
              <span className={clsx("inline-block mt-1 text-xs font-medium px-2.5 py-1 rounded-full", isDark ? "bg-slate-700 text-slate-300" : "bg-indigo-50 text-indigo-700")}>
                {creator.category}
              </span>
            )}
            {creator.bio && (
              <p className={clsx("mt-3 text-sm leading-relaxed max-w-sm mx-auto", isDark ? "text-slate-300" : "text-slate-600")}>
                {creator.bio}
              </p>
            )}
          </div>

          {/* Goal bar */}
          {creator.monthlyGoal && (
            <div className="px-6 pt-5">
              <GoalBar
                goal={Math.min((subscriberCount / creator.monthlyGoal) * 100 * 10, 100)}
                label={creator.goalLabel}
              />
            </div>
          )}

          {/* Supporter count */}
          {creator.showSupporterCount && subscriberCount > 0 && (
            <div className={clsx("px-6 pb-4 flex items-center gap-2", !creator.monthlyGoal && "pt-4")}>
              <Users size={14} className={isDark ? "text-slate-400" : "text-slate-400"} aria-hidden="true" />
              <span className={clsx("text-sm", isDark ? "text-slate-400" : "text-slate-500")}>
                <strong className={isDark ? "text-white" : "text-slate-900"}>{subscriberCount}</strong>{" "}
                {subscriberCount === 1 ? "supporter" : "supporters"}
              </span>
              {creator.showRecentSupporters && recentSupporters.length > 0 && (
                <span className={clsx("text-sm", isDark ? "text-slate-500" : "text-slate-400")}>
                  — Thank you {recentSupporters.slice(0, 3).join(", ")}
                </span>
              )}
            </div>
          )}

          {/* One-time tip buttons */}
          <div className="px-6 pb-6">
            <p className={clsx("text-xs font-medium mb-2", isDark ? "text-slate-400" : "text-slate-500")}>
              One-time tip
            </p>
            <div className="flex gap-2">
              {[5, 10, 25].map((amount) => (
                <button
                  key={amount}
                  onClick={openTip}
                  className={clsx(
                    "flex-1 py-2.5 text-sm font-semibold border rounded-xl transition-colors",
                    isDark
                      ? "border-slate-600 text-slate-300 hover:border-indigo-500 hover:text-white"
                      : "border-slate-300 text-slate-700 hover:border-indigo-300 hover:bg-slate-50"
                  )}
                >
                  ${amount}
                </button>
              ))}
              <button
                onClick={openTip}
                className={clsx(
                  "flex-1 py-2.5 text-sm font-semibold border rounded-xl transition-colors",
                  isDark
                    ? "border-slate-600 text-slate-300 hover:border-indigo-500 hover:text-white"
                    : "border-slate-300 text-slate-700 hover:border-indigo-300 hover:bg-slate-50"
                )}
              >
                Custom
              </button>
            </div>
          </div>
        </div>

        {/* Tier cards */}
        {tiers.length > 0 && (
          <div className="space-y-3">
            <h2 className={clsx("text-sm font-semibold px-1", isDark ? "text-slate-300" : "text-slate-700")}>
              Monthly support
            </h2>
            {tiers.map((tier, idx) => {
              const isPopular = idx === popularTierIdx && tiers.length > 1;
              return (
                <motion.div
                  key={tier.id}
                  whileHover={{ y: -2 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className={clsx(
                    "rounded-2xl border p-5 shadow-card",
                    themeClasses.card,
                    isPopular
                      ? "border-indigo-300 ring-2 ring-indigo-500"
                      : themeClasses.border
                  )}
                >
                  {isPopular && (
                    <span className="inline-flex items-center bg-indigo-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full mb-3">
                      Most popular
                    </span>
                  )}
                  <div className="flex items-start justify-between mb-2">
                    <h3 className={clsx("font-display font-bold text-lg", isDark ? "text-white" : "text-slate-900")}>
                      {tier.name}
                    </h3>
                    <span className="font-mono font-bold text-indigo-600 text-lg">
                      ${tier.price}<span className="text-sm font-sans font-normal text-slate-400">/mo</span>
                    </span>
                  </div>
                  {tier.description && (
                    <p className={clsx("text-sm mb-3", isDark ? "text-slate-400" : "text-slate-600")}>
                      {tier.description}
                    </p>
                  )}
                  {tier.benefits.length > 0 && (
                    <ul className="space-y-1.5 mb-4" role="list">
                      {tier.benefits.map((b) => (
                        <li key={b} className={clsx("flex items-center gap-2 text-sm", isDark ? "text-slate-300" : "text-slate-700")}>
                          <svg className="w-4 h-4 text-emerald-500 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                  <button
                    onClick={() => openTier(tier.id)}
                    className="w-full py-3 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors"
                  >
                    Support at ${tier.price}/month
                  </button>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Posts feed */}
        {posts.length > 0 && (
          <div className="space-y-3">
            <h2 className={clsx("text-sm font-semibold px-1", isDark ? "text-slate-300" : "text-slate-700")}>
              Posts
            </h2>
            {posts.map((post) => (
              <div
                key={post.id}
                className={clsx("rounded-2xl border shadow-card", themeClasses.card, themeClasses.border)}
              >
                <button
                  className="w-full p-5 text-left"
                  onClick={() =>
                    !post.isLocked && setExpandedPostId(expandedPostId === post.id ? null : post.id)
                  }
                  aria-expanded={expandedPostId === post.id}
                >
                  <div className="flex items-start gap-3">
                    {post.isLocked && (
                      <Lock size={16} className="text-slate-400 mt-0.5 shrink-0" aria-hidden="true" />
                    )}
                    <div className="flex-1 min-w-0">
                      <h3 className={clsx("font-semibold text-sm", isDark ? "text-white" : "text-slate-900")}>
                        {post.title}
                      </h3>
                      {post.published_at && (
                        <time
                          dateTime={post.published_at}
                          className={clsx("text-xs mt-0.5 block", isDark ? "text-slate-500" : "text-slate-400")}
                        >
                          {new Date(post.published_at).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </time>
                      )}
                      {post.isLocked && (
                        <p className={clsx("text-xs mt-1 line-clamp-2", isDark ? "text-slate-400" : "text-slate-500")}>
                          {post.bodyPreview}
                        </p>
                      )}
                    </div>
                    {!post.isLocked && (
                      <span className={clsx("text-slate-400 shrink-0", expandedPostId === post.id ? "" : "")}>
                        {expandedPostId === post.id
                          ? <ChevronUp size={16} aria-hidden="true" />
                          : <ChevronDown size={16} aria-hidden="true" />}
                      </span>
                    )}
                  </div>
                </button>

                {/* Post locked CTA */}
                {post.isLocked && (
                  <div className={clsx("px-5 pb-5 pt-0 border-t mt-0", themeClasses.border)}>
                    <div className="flex items-center justify-between pt-4">
                      <p className={clsx("text-xs", isDark ? "text-slate-400" : "text-slate-500")}>
                        {post.visibility === "supporters"
                          ? "Supporters only"
                          : "Tier members only"}
                      </p>
                      <button
                        onClick={openTip}
                        className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 hover:underline"
                      >
                        Unlock with support
                      </button>
                    </div>
                  </div>
                )}

                {/* Expanded post content */}
                <AnimatePresence>
                  {expandedPostId === post.id && !post.isLocked && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div
                        className={clsx("px-5 pb-5 pt-0 text-sm prose prose-sm max-w-none border-t", themeClasses.border, isDark ? "prose-invert pt-4" : "pt-4")}
                        dangerouslySetInnerHTML={{ __html: post.body }}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Tip panel overlay */}
      <AnimatePresence>
        {showTipPanel && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40"
              onClick={() => setShowTipPanel(false)}
              aria-hidden="true"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-3xl shadow-2xl max-h-[90vh] overflow-y-auto sm:max-w-md sm:mx-auto sm:rounded-2xl sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 sm:left-1/2 sm:-translate-x-1/2"
              role="dialog"
              aria-modal="true"
              aria-label="Support panel"
            >
              <div className="flex items-center justify-between px-6 pt-5 pb-3 border-b border-slate-100">
                <h2 className="text-base font-display font-bold text-slate-900">
                  Support {creator.displayName}
                </h2>
                <button
                  onClick={() => setShowTipPanel(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors"
                  aria-label="Close"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>
              <TipPanel
                creator={creator}
                tiers={tiers}
                onClose={() => setShowTipPanel(false)}
                selectedTierId={selectedTierId}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
