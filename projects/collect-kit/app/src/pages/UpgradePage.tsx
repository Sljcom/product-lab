import { motion } from "framer-motion";
import { Crown, Check, Layers, TrendingUp, FileDown, Zap } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useState } from "react";

const FREE_FEATURES = [
  "Track up to 200 items",
  "5 collectible categories",
  "Public profile page",
  "Mark items for trade",
  "Wishlist tracking",
  "Data export (JSON)",
];

const PRO_FEATURES = [
  "Unlimited items",
  "Value history tracking",
  "Collection analytics charts",
  "CSV export",
  "Discogs bulk import",
  "Advanced filters & search",
  "Priority trade listings",
  "Early access to new features",
];

export function UpgradePage() {
  const [billing, setBilling] = useState<"monthly" | "annual">("annual");

  return (
    <motion.div
      className="mx-auto max-w-3xl"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="text-center mb-10">
        <Crown className="mx-auto h-10 w-10 text-amber mb-4" strokeWidth={1.5} />
        <h1 className="font-heading text-3xl font-bold text-ivory">
          Upgrade to <span className="text-amber">Pro</span>
        </h1>
        <p className="mt-2 text-ash">
          Unlimited items, value tracking, and collection analytics.
        </p>
      </div>

      {/* Billing toggle */}
      <div className="flex items-center justify-center gap-3 mb-8">
        <button
          onClick={() => setBilling("monthly")}
          className={`rounded-pill px-4 py-1.5 text-sm font-medium transition-all ${
            billing === "monthly"
              ? "bg-amber text-bg"
              : "border border-border text-ash hover:text-ivory"
          }`}
        >
          Monthly
        </button>
        <button
          onClick={() => setBilling("annual")}
          className={`rounded-pill px-4 py-1.5 text-sm font-medium transition-all ${
            billing === "annual"
              ? "bg-amber text-bg"
              : "border border-border text-ash hover:text-ivory"
          }`}
        >
          Annual
          <span className="ml-1.5 text-[10px] font-normal opacity-80">Save 30%</span>
        </button>
      </div>

      {/* Plan cards */}
      <div className="grid gap-4 sm:grid-cols-2">
        {/* Free */}
        <div className="rounded-card border border-border bg-surface p-6">
          <h2 className="font-heading text-lg font-semibold text-ivory">Free</h2>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="font-mono text-3xl font-bold text-ivory">$0</span>
            <span className="text-sm text-graphite">/forever</span>
          </div>
          <p className="mt-3 text-sm text-ash">Perfect for getting started.</p>

          <ul className="mt-6 space-y-3">
            {FREE_FEATURES.map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-ash">
                <Check className="h-4 w-4 text-mint shrink-0" />
                {f}
              </li>
            ))}
          </ul>

          <Button variant="secondary" disabled className="w-full mt-6">
            Current Plan
          </Button>
        </div>

        {/* Pro */}
        <div className="rounded-card border-2 border-amber bg-surface p-6 relative">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2">
            <span className="rounded-pill bg-amber px-3 py-0.5 text-xs font-semibold text-bg">
              Recommended
            </span>
          </div>

          <h2 className="font-heading text-lg font-semibold text-amber">Pro</h2>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="font-mono text-3xl font-bold text-ivory">
              {billing === "monthly" ? "$5.99" : "$49.99"}
            </span>
            <span className="text-sm text-graphite">
              /{billing === "monthly" ? "mo" : "yr"}
            </span>
          </div>
          {billing === "annual" && (
            <p className="mt-1 text-xs text-mint">$4.17/mo billed annually</p>
          )}
          <p className="mt-3 text-sm text-ash">For serious collectors.</p>

          <ul className="mt-6 space-y-3">
            {PRO_FEATURES.map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-ivory">
                <Zap className="h-4 w-4 text-amber shrink-0" />
                {f}
              </li>
            ))}
          </ul>

          <Button className="w-full mt-6" size="lg">
            <Crown className="h-4 w-4" />
            Upgrade Now
          </Button>
          <p className="mt-2 text-center text-xs text-graphite">
            Stripe checkout. Cancel anytime.
          </p>
        </div>
      </div>

      {/* Feature highlights */}
      <div className="mt-12 grid gap-6 sm:grid-cols-3">
        {[
          { icon: Layers, title: "Unlimited Items", desc: "No 200-item cap. Track your entire collection." },
          { icon: TrendingUp, title: "Value Tracking", desc: "See how your collection grows over time." },
          { icon: FileDown, title: "CSV Export", desc: "Export your data for insurance or spreadsheets." },
        ].map((feat) => (
          <div key={feat.title} className="text-center">
            <feat.icon className="mx-auto h-8 w-8 text-amber mb-3" strokeWidth={1.5} />
            <h3 className="font-heading text-sm font-semibold text-ivory">{feat.title}</h3>
            <p className="mt-1 text-xs text-ash">{feat.desc}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
