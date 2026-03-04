import { Link } from "react-router-dom";
import {
  Users,
  Swords,
  Gem,
  ScrollText,
  Brain,
  BookOpen,
  ArrowRight,
  ChevronRight,
  Check,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ROUTES } from "@/lib/constants";
import { Button } from "@/components/ui/button";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

interface FeatureCard {
  icon: LucideIcon;
  title: string;
  description: string;
}

const FEATURES: FeatureCard[] = [
  {
    icon: Users,
    title: "NPC Generator",
    description:
      "Create rich NPCs with backstories, motivations, and stat blocks — ready for your table in seconds.",
  },
  {
    icon: Swords,
    title: "Encounter Builder",
    description:
      "Generate balanced encounters with monsters, terrain, and tactics tuned to your party's level.",
  },
  {
    icon: Brain,
    title: "Campaign Memory",
    description:
      "DraftTable remembers your world, NPCs, and story arcs so every generation fits your campaign context.",
  },
  {
    icon: ScrollText,
    title: "Session Recaps",
    description:
      "Paste your raw notes and get polished narrative recaps that auto-detect NPCs and locations.",
  },
];

interface Step {
  number: string;
  title: string;
  description: string;
}

const STEPS: Step[] = [
  {
    number: "1",
    title: "Create a Campaign",
    description:
      "Set your game system, tone, and world details. DraftTable uses this context for every generation.",
  },
  {
    number: "2",
    title: "Generate Content",
    description:
      "Pick a generator — NPCs, encounters, loot, or recaps — and get polished results in under 10 seconds.",
  },
  {
    number: "3",
    title: "Run Your Session",
    description:
      "Use your generated content at the table. Save, edit, and organise everything in your library.",
  },
];

interface PricingTier {
  name: string;
  price: string;
  period: string;
  highlight: boolean;
  features: string[];
}

const PRICING_TIERS: PricingTier[] = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    highlight: false,
    features: [
      "3 generations / day",
      "1 campaign",
      "All generator types",
      "Content library",
    ],
  },
  {
    name: "Pro",
    price: "$4.99",
    period: "/ month",
    highlight: true,
    features: [
      "Unlimited generations",
      "10 campaigns",
      "Priority AI models",
      "Advanced stat blocks",
      "Export to PDF",
    ],
  },
  {
    name: "Team",
    price: "$9.99",
    period: "/ month",
    highlight: false,
    features: [
      "Everything in Pro",
      "50 campaigns",
      "Shared campaign access",
      "Collaborative editing",
      "Dedicated support",
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Component — renders inside MarketingLayout (has header/footer)     */
/* ------------------------------------------------------------------ */

function LandingPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden px-4 py-20 sm:py-32">
        {/* Background decoration */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-40 -top-40 size-96 rounded-full bg-brand-100/40 blur-3xl" />
          <div className="absolute -bottom-20 -left-40 size-80 rounded-full bg-brand-50/60 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-sm font-medium text-brand-700">
            <Sparkles className="size-4" />
            AI-Powered DM Companion
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-surface-900 sm:text-5xl lg:text-6xl">
            Cut DM Prep from{" "}
            <span className="bg-gradient-to-r from-brand-600 to-brand-500 bg-clip-text text-transparent">
              Hours to Minutes
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-surface-500 sm:text-xl">
            Generate NPCs, encounters, loot tables, and session recaps that are
            aware of your campaign context. Spend less time prepping and more
            time playing.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link to={ROUTES.signup}>
              <Button size="lg">
                Try Free — No Credit Card
                <ArrowRight className="size-4" />
              </Button>
            </Link>
            <Link
              to="/pricing"
              className="inline-flex items-center gap-1 text-sm font-medium text-brand-600 transition-colors hover:text-brand-700"
            >
              See Pricing
              <ChevronRight className="size-4" />
            </Link>
          </div>

          <p className="mt-8 text-sm text-surface-400">
            Supports D&D 5e, Pathfinder 2e, and system-agnostic campaigns
          </p>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="border-t border-surface-200 bg-surface-50 px-4 py-16 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-surface-900 sm:text-4xl">
              Everything a DM needs, generated instantly
            </h2>
            <p className="mt-3 text-lg text-surface-500">
              Campaign-aware AI that understands your world, not just generic
              outputs.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-surface-200 bg-white p-6 transition-shadow hover:shadow-md"
              >
                <div className="flex size-11 items-center justify-center rounded-lg bg-brand-50">
                  <feature.icon className="size-5 text-brand-600" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-surface-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-surface-500">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-surface-500">
            <span className="flex items-center gap-1.5">
              <Gem className="size-4 text-brand-500" />
              Loot Tables
            </span>
            <span className="flex items-center gap-1.5">
              <BookOpen className="size-4 text-brand-500" />
              System-Aware
            </span>
            <span className="flex items-center gap-1.5">
              <Sparkles className="size-4 text-brand-500" />
              Instant Results
            </span>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-t border-surface-200 px-4 py-16 sm:py-24">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-surface-900 sm:text-4xl">
              How it works
            </h2>
            <p className="mt-3 text-lg text-surface-500">
              From campaign setup to game night in three simple steps.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {STEPS.map((step) => (
              <div key={step.number} className="text-center">
                <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-brand-600 text-xl font-bold text-white shadow-lg shadow-brand-600/25">
                  {step.number}
                </div>
                <h3 className="mt-5 text-lg font-semibold text-surface-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-surface-500">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="border-t border-surface-200 bg-surface-50 px-4 py-16 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-surface-900 sm:text-4xl">
              Pricing that respects your wallet
            </h2>
            <p className="mt-3 text-lg text-surface-500">
              Start free with 3 generations per day. Upgrade when you need more
              power.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-xl border p-6 ${
                  tier.highlight
                    ? "border-brand-300 bg-white shadow-lg shadow-brand-100"
                    : "border-surface-200 bg-white"
                }`}
              >
                {tier.highlight && (
                  <span className="mb-4 inline-block rounded-full bg-brand-100 px-3 py-0.5 text-xs font-semibold text-brand-700">
                    Most Popular
                  </span>
                )}
                <h3 className="text-lg font-semibold text-surface-900">
                  {tier.name}
                </h3>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold text-surface-900">
                    {tier.price}
                  </span>
                  <span className="text-sm text-surface-500">
                    {tier.period}
                  </span>
                </div>
                <ul className="mt-6 space-y-3">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-surface-600"
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-brand-600" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <Link to={ROUTES.signup}>
                    <Button
                      variant={tier.highlight ? "primary" : "secondary"}
                      fullWidth
                    >
                      {tier.price === "$0" ? "Get Started" : "Start Free Trial"}
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-sm text-surface-400">
            All plans include all generator types. Cancel anytime.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-surface-200 px-4 py-16 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-surface-900">
            Ready to run your best session ever?
          </h2>
          <p className="mt-4 text-lg text-surface-500">
            Join DraftTable and generate campaign-ready content in seconds.
          </p>
          <div className="mt-8">
            <Link to={ROUTES.signup}>
              <Button size="lg">
                Try Free — No Credit Card
                <ArrowRight className="size-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default LandingPage;
