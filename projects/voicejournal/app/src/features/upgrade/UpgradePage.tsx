import { useState } from "react";
import { ArrowLeft, Check, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "@/components/ui/Button";
import { PREMIUM_PRICE_MONTHLY, PREMIUM_PRICE_YEARLY } from "@/lib/constants";

const FREE_FEATURES = [
  "3 voice entries per week",
  "Basic transcription",
  "Simple mood tag",
  "Last 7 days of entries",
];

const PREMIUM_FEATURES = [
  "Unlimited voice entries",
  "AI mood detection (auto)",
  "Weekly mood insights",
  "Full entry history",
  "Cloud sync across devices",
  "Custom tags",
  "Export to JSON/PDF",
  "Priority transcription",
];

function UpgradePage() {
  const navigate = useNavigate();
  const [plan, setPlan] = useState<"monthly" | "annual">("annual");
  const [loading, setLoading] = useState(false);

  async function handleSubscribe() {
    setLoading(true);
    // In production: create Stripe Checkout session via Edge Function
    // For now, simulate
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setLoading(false);
    alert(
      "Stripe Checkout would open here. Configure VITE_STRIPE_PUBLISHABLE_KEY to enable payments."
    );
  }

  const monthlyEquivalent =
    plan === "annual"
      ? (PREMIUM_PRICE_YEARLY / 12).toFixed(2)
      : PREMIUM_PRICE_MONTHLY.toFixed(2);

  return (
    <div>
      <button
        onClick={() => navigate(-1)}
        className="mb-6 flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700"
      >
        <ArrowLeft className="size-4" />
        Back
      </button>

      <div className="text-center">
        <Sparkles className="mx-auto mb-3 size-8 text-indigo-600" />
        <h1 className="text-2xl font-bold text-gray-900">
          Upgrade to Premium
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Unlock the full VoiceJournal experience
        </p>
      </div>

      <div className="mt-8 flex justify-center gap-2">
        <button
          onClick={() => setPlan("monthly")}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            plan === "monthly"
              ? "bg-indigo-100 text-indigo-700"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Monthly
        </button>
        <button
          onClick={() => setPlan("annual")}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            plan === "annual"
              ? "bg-indigo-100 text-indigo-700"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Annual{" "}
          <span className="text-xs text-green-600 font-semibold">
            Save 37%
          </span>
        </button>
      </div>

      <div className="mt-6 text-center">
        <p className="text-4xl font-bold text-gray-900">
          ${monthlyEquivalent}
          <span className="text-base font-normal text-gray-400">/mo</span>
        </p>
        {plan === "annual" && (
          <p className="mt-1 text-sm text-gray-400">
            Billed ${PREMIUM_PRICE_YEARLY}/year
          </p>
        )}
      </div>

      <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">
          Everything in Free, plus:
        </h3>
        <ul className="flex flex-col gap-3">
          {PREMIUM_FEATURES.map((feature) => (
            <li key={feature} className="flex items-center gap-3 text-sm">
              <Check className="size-4 shrink-0 text-green-500" />
              <span className="text-gray-700">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6">
        <Button
          fullWidth
          size="lg"
          onClick={() => void handleSubscribe()}
          loading={loading}
        >
          Subscribe to Premium
        </Button>
        <p className="mt-3 text-center text-xs text-gray-400">
          Cancel anytime. No commitments.
        </p>
      </div>

      <div className="mt-8 rounded-2xl border border-gray-100 bg-gray-50 p-6">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">
          Free Plan
        </h3>
        <ul className="flex flex-col gap-2">
          {FREE_FEATURES.map((feature) => (
            <li key={feature} className="flex items-center gap-3 text-sm">
              <Check className="size-4 shrink-0 text-gray-400" />
              <span className="text-gray-500">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default UpgradePage;
