import Link from "next/link";
import { CheckCircle, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    cta: "Get started",
    href: "/signup",
    badge: null,
    features: [
      { text: "50 RSS feeds", included: true },
      { text: "500 bookmarks", included: true },
      { text: "3 collections", included: true },
      { text: "Read later queue", included: true },
      { text: "Basic search", included: true },
      { text: "OPML import & export", included: true },
      { text: "Pocket import", included: true },
      { text: "Data export (JSON)", included: true },
      { text: "Full-text search", included: false },
      { text: "Tags", included: false },
      { text: "Highlights", included: false },
      { text: "API access", included: false },
    ],
  },
  {
    name: "Plus",
    price: "$3",
    period: "per month",
    cta: "Upgrade to Plus",
    href: "/signup?plan=plus",
    badge: "Most Popular",
    features: [
      { text: "Unlimited RSS feeds", included: true },
      { text: "Unlimited bookmarks", included: true },
      { text: "Unlimited collections", included: true },
      { text: "Read later queue", included: true },
      { text: "Full-text search", included: true },
      { text: "Tags", included: true },
      { text: "Highlights & notes", included: true },
      { text: "Offline reading", included: true },
      { text: "Newsletter-to-feed", included: true },
      { text: "API access", included: true },
      { text: "Priority support", included: false },
      { text: "Advanced filter rules", included: false },
    ],
  },
  {
    name: "Pro",
    price: "$5",
    period: "per month",
    cta: "Upgrade to Pro",
    href: "/signup?plan=pro",
    badge: null,
    features: [
      { text: "Everything in Plus", included: true },
      { text: "Advanced filter rules", included: true },
      { text: "Reading stats", included: true },
      { text: "Priority support", included: true },
      { text: "Early access to features", included: true },
    ],
  },
];

const faqs = [
  { q: "Do you sell my data?", a: "No. We will never sell, rent, or share your personal data with third parties for marketing purposes. Your data is yours." },
  { q: "Can I import from Pocket?", a: "Yes. Pocket shut down in 2025. Upload your Pocket HTML export file and we'll import all your saved links." },
  { q: "Can I export my data?", a: "Yes, anytime. Export your bookmarks and articles as JSON and your feeds as OPML." },
  { q: "Is there a free trial for paid plans?", a: "No trial needed — the free tier has no time limit and includes real core features. Upgrade when you need more." },
];

export default function PricingPage() {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Simple, honest pricing</h1>
          <p className="text-lg text-gray-600">No tricks. Cancel anytime. Your data is always exportable.</p>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 mb-20">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border p-6 ${plan.badge ? "border-indigo-400 ring-2 ring-indigo-100" : "border-gray-200"}`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge variant="primary">{plan.badge}</Badge>
                </div>
              )}
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-900">{plan.name}</h2>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                  <span className="text-sm text-gray-500">/{plan.period}</span>
                </div>
              </div>
              <Link href={plan.href}>
                <Button variant={plan.badge ? "primary" : "secondary"} className="w-full mb-6">
                  {plan.cta}
                </Button>
              </Link>
              <ul className="space-y-2.5">
                {plan.features.map(({ text, included }) => (
                  <li key={text} className="flex items-start gap-2 text-sm">
                    {included ? (
                      <CheckCircle className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                    ) : (
                      <X className="h-4 w-4 text-gray-300 mt-0.5 shrink-0" />
                    )}
                    <span className={included ? "text-gray-700" : "text-gray-400"}>{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Frequently asked questions</h2>
          <div className="space-y-6">
            {faqs.map(({ q, a }) => (
              <div key={q}>
                <h3 className="font-medium text-gray-900 mb-1">{q}</h3>
                <p className="text-sm text-gray-600">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
