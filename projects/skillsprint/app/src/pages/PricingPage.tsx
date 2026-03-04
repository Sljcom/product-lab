import { Link } from "react-router-dom";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PRO_PRICE_MONTHLY, PRO_PRICE_YEARLY } from "@/types/user";

const FEATURES = [
  { name: "Active sprints", free: "3", pro: "Unlimited" },
  { name: "All categories", free: true, pro: true },
  { name: "Spaced repetition", free: true, pro: true },
  { name: "XP & streaks", free: true, pro: true },
  { name: "Progress tracking", free: true, pro: true },
  { name: "Ad-free experience", free: false, pro: true },
  { name: "Weekly streak freeze", free: false, pro: true },
  { name: "Priority support", free: false, pro: true },
];

export function PricingPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <div className="mb-12 text-center">
        <h1 className="text-3xl font-bold text-gray-900">Simple Pricing</h1>
        <p className="mt-2 text-gray-500">
          Start free. Upgrade when you&apos;re ready for more.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {/* Free */}
        <Card padding="lg">
          <h2 className="mb-1 text-xl font-bold text-gray-900">Free</h2>
          <p className="mb-4 text-sm text-gray-500">
            Perfect for getting started
          </p>
          <p className="mb-6 text-4xl font-bold text-gray-900">
            $0 <span className="text-base font-normal text-gray-400">/forever</span>
          </p>
          <Link to="/signup">
            <Button variant="secondary" className="mb-6 w-full">
              Get Started
            </Button>
          </Link>
          <ul className="flex flex-col gap-3">
            {FEATURES.map((f) => (
              <li key={f.name} className="flex items-center gap-2 text-sm">
                {f.free ? (
                  <Check className="size-4 text-green-500" />
                ) : (
                  <X className="size-4 text-gray-300" />
                )}
                <span className={f.free ? "text-gray-700" : "text-gray-400"}>
                  {f.name}
                  {typeof f.free === "string" ? ` (${f.free})` : ""}
                </span>
              </li>
            ))}
          </ul>
        </Card>

        {/* Pro */}
        <Card padding="lg" className="border-2 border-primary-500 relative">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary-600 px-3 py-0.5 text-xs font-bold text-white">
            Best Value
          </div>
          <h2 className="mb-1 text-xl font-bold text-gray-900">Pro</h2>
          <p className="mb-4 text-sm text-gray-500">
            For serious learners
          </p>
          <p className="mb-1 text-4xl font-bold text-primary-600">
            ${PRO_PRICE_MONTHLY}{" "}
            <span className="text-base font-normal text-gray-400">/month</span>
          </p>
          <p className="mb-6 text-sm text-gray-400">
            or ${PRO_PRICE_YEARLY}/year (save 37%)
          </p>
          <Link to="/signup">
            <Button className="mb-6 w-full">Upgrade to Pro</Button>
          </Link>
          <ul className="flex flex-col gap-3">
            {FEATURES.map((f) => (
              <li key={f.name} className="flex items-center gap-2 text-sm">
                <Check className="size-4 text-green-500" />
                <span className="text-gray-700">
                  {f.name}
                  {typeof f.pro === "string" ? ` (${f.pro})` : ""}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
