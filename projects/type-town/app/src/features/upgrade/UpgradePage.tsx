import { motion } from "framer-motion";
import { Check, Lock, Zap } from "lucide-react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

const FREE_FEATURES = [
  "Unlimited public races",
  "Daily challenge",
  "Speed card sharing",
  "Basic stats dashboard",
  "Global leaderboard",
];

const PRO_FEATURES = [
  "Everything in Free",
  "Private rooms with invite links",
  "Custom text upload",
  "Full race history (unlimited)",
  "Advanced stats & trends",
  "Priority matchmaking",
  "Pro badge on profile",
];

function UpgradePage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-3xl px-4 py-12"
    >
      <div className="mb-12 text-center">
        <h1 className="font-heading text-3xl font-bold text-brand-text sm:text-4xl">
          Upgrade to{" "}
          <span className="bg-gradient-to-r from-brand-accent to-brand-accent-hover bg-clip-text text-transparent">
            TypeTown Pro
          </span>
        </h1>
        <p className="mt-3 text-lg text-brand-text-secondary">
          Take your typing game to the next level
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {/* Free tier */}
        <Card>
          <h2 className="font-heading text-xl font-bold text-brand-text">Free</h2>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="font-heading text-4xl font-bold text-brand-text">$0</span>
            <span className="text-brand-text-muted">/forever</span>
          </div>
          <p className="mt-2 text-sm text-brand-text-secondary">
            Everything you need to race and improve
          </p>
          <ul className="mt-6 space-y-3">
            {FREE_FEATURES.map((feature) => (
              <li key={feature} className="flex items-center gap-2 text-sm text-brand-text-secondary">
                <Check className="size-4 shrink-0 text-brand-success" />
                {feature}
              </li>
            ))}
          </ul>
          <Button variant="secondary" className="mt-8 w-full" disabled>
            Current Plan
          </Button>
        </Card>

        {/* Pro tier */}
        <Card className="relative border-brand-accent">
          <Badge variant="pro" className="absolute -top-2 right-4">
            <Zap className="size-3" />
            POPULAR
          </Badge>
          <h2 className="font-heading text-xl font-bold text-brand-text">Pro</h2>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="font-heading text-4xl font-bold text-brand-accent">$4.99</span>
            <span className="text-brand-text-muted">/month</span>
          </div>
          <p className="mt-1 text-sm text-brand-text-secondary">
            or $39/year (save 35%)
          </p>
          <ul className="mt-6 space-y-3">
            {PRO_FEATURES.map((feature) => (
              <li key={feature} className="flex items-center gap-2 text-sm text-brand-text-secondary">
                <Check className="size-4 shrink-0 text-brand-accent" />
                {feature}
              </li>
            ))}
          </ul>
          <Button variant="primary" className="mt-8 w-full" onClick={() => alert("Stripe checkout requires Stripe test keys.")}>
            <Lock className="size-4" />
            Upgrade to Pro
          </Button>
        </Card>
      </div>
    </motion.div>
  );
}

export default UpgradePage;
