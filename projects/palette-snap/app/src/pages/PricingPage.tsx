import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Check } from "lucide-react";
import { Logo } from "@/components/Logo";

const TIERS = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "The core tool, always free.",
    features: [
      "Upload any image (PNG, JPG, WebP, SVG)",
      "Extract 5-color brand palette",
      "Font pairing suggestions",
      "Aesthetic style presets",
      "PNG brand card download",
      "Shareable kit link",
      "Images never leave your browser",
    ],
    cta: "Start for free",
    href: "/",
    primary: false,
  },
  {
    name: "One-time Kit",
    price: "$4.99",
    period: "one-time payment",
    description: "Pay once, download everything.",
    features: [
      "Everything in Free",
      "CSS variables snippet (Tailwind-ready)",
      "PDF brand card export",
      "Font names + Google Fonts import URLs",
      "Full ZIP download package",
      "No subscription required",
    ],
    cta: "Buy one kit",
    href: "/?buy=kit",
    primary: true,
    badge: "Most popular",
  },
  {
    name: "Pro",
    price: "$3.99",
    period: "per month",
    annualNote: "or $29/yr — save 39%",
    description: "For freelancers and repeat brand builders.",
    features: [
      "Everything in One-time Kit",
      "Save unlimited brand kits",
      "Name and organize kits by client",
      "Multiple card layout designs",
      "Priority font pairing updates",
      "Early access to new features",
    ],
    cta: "Start Pro",
    href: "/?buy=pro",
    primary: false,
  },
];

const FAQ = [
  {
    q: "Is my image uploaded to your server?",
    a: "No. Color extraction happens entirely in your browser using JavaScript. Your images are never sent to any server.",
  },
  {
    q: "Can I use the colors commercially?",
    a: "Yes. The colors are extracted from your own image, which you own. There are no licensing restrictions on using extracted colors commercially.",
  },
  {
    q: "What formats does the free PNG card support?",
    a: "The free plan downloads a 1200×900px PNG brand card — ready to share on social media, attach to emails, or reference in design tools.",
  },
  {
    q: "Do I need to create an account?",
    a: "No account needed to use PaletteSnap or download the free PNG. An account is only required to save kits for later access.",
  },
  {
    q: "Can I cancel my Pro subscription?",
    a: "Yes, cancel anytime from your account settings. You retain Pro access until the end of your billing period.",
  },
];

export function PricingPage() {
  return (
    <>
      <Helmet>
        <title>Pricing — PaletteSnap</title>
      </Helmet>

      <div className="min-h-screen bg-canvas">
        <nav className="border-b border-fog bg-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
            <Link to="/">
              <Logo className="text-lg h-7" />
            </Link>
            <Link
              to="/login"
              className="text-sm font-medium text-ash hover:text-obsidian transition-colors"
            >
              Sign in
            </Link>
          </div>
        </nav>

        <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="mb-12 text-center">
            <h1 className="font-serif text-4xl text-obsidian mb-4">Simple, honest pricing</h1>
            <p className="text-lg text-ash max-w-xl mx-auto">
              The core tool is free forever. Pay only for extras you actually need.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-3 max-w-4xl mx-auto mb-20">
            {TIERS.map((tier) => (
              <div
                key={tier.name}
                className={`relative rounded-2xl border p-6 flex flex-col ${
                  tier.primary
                    ? "border-plum-800 bg-plum-800 text-white shadow-[0_8px_32px_rgba(45,27,105,0.2)]"
                    : "border-fog bg-white"
                }`}
              >
                {tier.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="rounded-full bg-golden-500 px-3 py-1 text-xs font-bold text-obsidian">
                      {tier.badge}
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <p className={`text-sm font-bold uppercase tracking-wider mb-1 ${tier.primary ? "text-plum-200" : "text-ash"}`}>
                    {tier.name}
                  </p>
                  <div className="flex items-baseline gap-1">
                    <span className={`text-4xl font-serif ${tier.primary ? "text-white" : "text-obsidian"}`}>
                      {tier.price}
                    </span>
                    <span className={`text-sm ${tier.primary ? "text-plum-200" : "text-ash"}`}>
                      {tier.period}
                    </span>
                  </div>
                  {"annualNote" in tier && tier.annualNote && (
                    <p className={`mt-1 text-xs ${tier.primary ? "text-plum-200" : "text-ash"}`}>
                      {tier.annualNote}
                    </p>
                  )}
                  <p className={`mt-2 text-sm ${tier.primary ? "text-plum-100" : "text-ash"}`}>
                    {tier.description}
                  </p>
                </div>

                <ul className="space-y-2.5 mb-8 flex-1">
                  {tier.features.map((f) => (
                    <li key={f} className={`flex items-start gap-2.5 text-sm ${tier.primary ? "text-plum-100" : "text-ash"}`}>
                      <Check
                        size={14}
                        className={`mt-0.5 shrink-0 ${tier.primary ? "text-golden-400" : "text-coral-500"}`}
                        strokeWidth={2.5}
                      />
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  to={tier.href}
                  className={`block w-full rounded-xl py-3 text-center text-sm font-medium transition-colors ${
                    tier.primary
                      ? "bg-coral-500 text-white hover:bg-coral-400"
                      : "border border-fog bg-canvas text-obsidian hover:border-plum-200 hover:bg-plum-50"
                  }`}
                >
                  {tier.cta}
                </Link>
              </div>
            ))}
          </div>

          {/* FAQ */}
          <div className="max-w-2xl mx-auto">
            <h2 className="font-serif text-2xl text-obsidian mb-8 text-center">Frequently asked questions</h2>
            <div className="space-y-4">
              {FAQ.map((item) => (
                <div key={item.q} className="rounded-2xl border border-fog bg-white p-5">
                  <p className="font-medium text-obsidian mb-2">{item.q}</p>
                  <p className="text-sm text-ash leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </main>

        <footer className="border-t border-fog py-8 text-center">
          <p className="text-sm text-ash">
            Questions?{" "}
            <a href="mailto:hello@palettesnap.app" className="text-plum-700 hover:underline">
              hello@palettesnap.app
            </a>
          </p>
        </footer>
      </div>
    </>
  );
}
