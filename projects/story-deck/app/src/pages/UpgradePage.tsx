import { CheckCircle, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/stores/useAuthStore";
import Button from "@/components/ui/Button";

const FREE_FEATURES = [
  "Up to 3 stories",
  "Up to 10 scenes per story",
  "1 watermarked PDF export per month",
  "Public share links",
];

const PRO_FEATURES = [
  "Unlimited stories",
  "Unlimited scenes per story",
  "Unlimited watermark-free PDF exports",
  "High-resolution A5 PDF layout",
  "Public share links",
  "Priority support",
];

function UpgradePage() {
  const navigate = useNavigate();
  const { profile } = useAuthStore();

  const isAlreadyPro = profile?.subscription_tier === "pro";

  const handleUpgrade = () => {
    // In a real implementation, this would redirect to Stripe Checkout
    // For now, show that it's available
    alert(
      "Stripe Checkout would open here. Set VITE_STRIPE_PUBLISHABLE_KEY in your .env to enable payments."
    );
  };

  return (
    <div className="min-h-screen bg-parchment py-16 px-4">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-muted px-4 py-1.5 mb-6">
            <Sparkles className="h-3.5 w-3.5 text-amber-story" />
            <span className="text-xs font-medium text-amber-deep font-sans">
              Family Plan
            </span>
          </div>
          <h1
            className="text-4xl font-bold text-inkwell mb-4"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Upgrade to Pro
          </h1>
          <p className="text-lg text-sepia font-sans max-w-xl mx-auto">
            Unlimited stories, unlimited scenes, and beautiful watermark-free PDF
            books to print and keep forever.
          </p>
        </motion.div>

        {/* Pricing cards */}
        <div className="grid gap-6 md:grid-cols-2 max-w-2xl mx-auto">
          {/* Free tier */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="rounded-2xl border border-aged bg-cream p-6 shadow-card"
          >
            <h2
              className="text-xl font-bold text-inkwell mb-1"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Free
            </h2>
            <p className="text-3xl font-bold text-inkwell mb-1">
              $0
              <span className="text-base font-normal text-sepia font-sans">
                /forever
              </span>
            </p>
            <p className="text-sm text-sepia font-sans mb-6">
              Perfect for trying StoryDeck
            </p>

            <ul className="space-y-3 mb-6">
              {FREE_FEATURES.map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-2 text-sm text-sepia font-sans"
                >
                  <CheckCircle className="h-4 w-4 text-aged shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>

            <Button
              variant="secondary"
              size="md"
              className="w-full justify-center"
              onClick={() => navigate("/stories")}
            >
              {profile ? "My Stories" : "Get Started Free"}
            </Button>
          </motion.div>

          {/* Pro tier */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="rounded-2xl border-2 border-amber-story bg-cream p-6 shadow-elevated relative"
          >
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
              <span className="inline-flex items-center rounded-full bg-amber-story px-4 py-1 text-xs font-bold text-white font-sans">
                MOST POPULAR
              </span>
            </div>

            <h2
              className="text-xl font-bold text-inkwell mb-1"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Family Plan
            </h2>
            <p className="text-3xl font-bold text-inkwell mb-1">
              $4.99
              <span className="text-base font-normal text-sepia font-sans">
                /month
              </span>
            </p>
            <p className="text-sm text-sepia font-sans mb-6">
              Everything a storytelling family needs
            </p>

            <ul className="space-y-3 mb-6">
              {PRO_FEATURES.map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-2 text-sm text-inkwell font-sans"
                >
                  <CheckCircle className="h-4 w-4 text-amber-story shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>

            {isAlreadyPro ? (
              <div className="rounded-xl bg-forest/10 border border-forest/20 px-4 py-3 text-center">
                <p className="text-sm text-forest font-sans font-medium">
                  You&apos;re already on Pro!
                </p>
              </div>
            ) : (
              <Button
                variant="primary"
                size="md"
                className="w-full justify-center"
                onClick={handleUpgrade}
              >
                <Sparkles className="h-4 w-4" />
                Upgrade Now
              </Button>
            )}
          </motion.div>
        </div>

        {/* FAQ */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="mt-14 max-w-xl mx-auto"
        >
          <h2
            className="text-xl font-bold text-inkwell mb-6 text-center"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Questions?
          </h2>
          <div className="space-y-4">
            {[
              {
                q: "Can I cancel anytime?",
                a: "Yes — cancel anytime from your account settings. You keep Pro access until the end of your billing period.",
              },
              {
                q: "What happens to my stories if I downgrade?",
                a: "All your stories are safe. You just won't be able to create new ones beyond the free limit.",
              },
              {
                q: "Is this really just for families?",
                a: "Not at all! Teachers, grandparents, writers, and anyone who loves branching stories will find it useful.",
              },
            ].map(({ q, a }) => (
              <div
                key={q}
                className="rounded-xl border border-aged bg-cream p-5"
              >
                <p
                  className="font-semibold text-inkwell mb-1.5"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {q}
                </p>
                <p className="text-sm text-sepia font-sans">{a}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default UpgradePage;
