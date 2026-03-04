import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { useUiStore } from "@/stores/ui-store";

interface Tier {
  name: string;
  price: string;
  period: string;
  description: string;
  badge?: string;
  features: { label: string; included: boolean }[];
  cta: string;
  highlight: boolean;
}

const TIERS: Tier[] = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Everything you need to start making beats",
    features: [
      { label: "16-step sequencer", included: true },
      { label: "5 sound kits", included: true },
      { label: "Public jam rooms (4 players)", included: true },
      { label: "Daily challenges", included: true },
      { label: "Community feed", included: true },
      { label: "3 local saves", included: true },
      { label: "MP3 export (watermarked)", included: true },
      { label: "Unlimited cloud saves", included: false },
      { label: "32/64-step patterns", included: false },
      { label: "Premium sound kits (20+)", included: false },
    ],
    cta: "Start Free",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$3.99",
    period: "/month",
    description: "Unlock the full beat-making experience",
    badge: "Most Popular",
    features: [
      { label: "Everything in Free", included: true },
      { label: "Unlimited cloud saves", included: true },
      { label: "32/64-step patterns", included: true },
      { label: "20+ premium sound kits", included: true },
      { label: "Private jam rooms", included: true },
      { label: "All visual themes", included: true },
      { label: "Clean MP3/video export", included: true },
      { label: "WAV/stems export", included: false },
      { label: "Sell sound packs", included: false },
      { label: "Creator badge", included: false },
    ],
    cta: "Upgrade to Pro",
    highlight: true,
  },
  {
    name: "Creator",
    price: "$7.99",
    period: "/month",
    description: "For serious beat makers and content creators",
    features: [
      { label: "Everything in Pro", included: true },
      { label: "WAV lossless export", included: true },
      { label: "Stems export (per-track)", included: true },
      { label: "Sell sound packs", included: true },
      { label: "Creator badge on profile", included: true },
      { label: "Analytics dashboard", included: true },
      { label: "Priority support", included: true },
      { label: "Early access to features", included: true },
    ],
    cta: "Go Creator",
    highlight: false,
  },
];

function PricingPage() {
  const { addToast } = useUiStore();

  return (
    <motion.div
      className="mx-auto max-w-5xl px-4 py-12 sm:py-16"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div className="text-center mb-12">
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-text-bright">
          Simple pricing, no surprises
        </h1>
        <p className="mt-3 text-text-muted">
          Start free, upgrade when you&apos;re ready
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TIERS.map((tier) => (
          <div
            key={tier.name}
            className={`relative flex flex-col p-6 rounded-[var(--radius-xl)] border ${
              tier.highlight
                ? "border-violet bg-bg-surface shadow-glow-violet"
                : "border-border bg-bg-surface"
            }`}
          >
            {tier.badge && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge variant="violet">{tier.badge}</Badge>
              </div>
            )}
            <h3 className="font-heading text-xl font-bold text-text-bright">
              {tier.name}
            </h3>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="font-heading text-3xl font-extrabold text-text-bright">
                {tier.price}
              </span>
              <span className="text-sm text-text-muted">{tier.period}</span>
            </div>
            <p className="mt-2 text-sm text-text-muted">{tier.description}</p>

            <ul className="mt-6 flex-1 space-y-2.5">
              {tier.features
                .filter((f) => f.label)
                .map((feat) => (
                  <li key={feat.label} className="flex items-center gap-2 text-sm">
                    {feat.included ? (
                      <Check className="size-4 text-success shrink-0" />
                    ) : (
                      <X className="size-4 text-text-muted/40 shrink-0" />
                    )}
                    <span className={feat.included ? "text-text-body" : "text-text-muted/60"}>
                      {feat.label}
                    </span>
                  </li>
                ))}
            </ul>

            <div className="mt-6">
              {tier.name === "Free" ? (
                <Link to="/make">
                  <Button variant="secondary" className="w-full">
                    {tier.cta}
                  </Button>
                </Link>
              ) : (
                <Button
                  variant={tier.highlight ? "primary" : "secondary"}
                  className="w-full"
                  onClick={() => addToast("Paid plans coming soon!", "info")}
                >
                  {tier.cta}
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default PricingPage;
