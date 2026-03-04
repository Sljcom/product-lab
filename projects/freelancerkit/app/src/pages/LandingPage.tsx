import { Link } from "react-router-dom";
import {
  FileText,
  Receipt,
  FolderKanban,
  Users,
  Shield,
  Zap,
} from "lucide-react";
import { APP_NAME } from "@/lib/constants";
import Button from "@/components/ui/Button";

function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-gray-100">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <span className="text-xl font-bold text-primary-600">{APP_NAME}</span>
          <div className="flex items-center gap-3">
            <Link to="/auth">
              <Button variant="ghost" size="sm">
                Sign In
              </Button>
            </Link>
            <Link to="/auth">
              <Button size="sm">Get Started Free</Button>
            </Link>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-24 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
          Stop paying $40/month
          <br />
          for 5 separate tools.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
          Proposals, contracts, invoicing, project tracking, and a client portal
          — all in one tool. Pay once, use forever.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link to="/auth">
            <Button size="lg">Get Started Free</Button>
          </Link>
          <a href="#pricing">
            <Button variant="secondary" size="lg">
              See Pricing
            </Button>
          </a>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-gray-50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-12 text-center text-3xl font-bold text-gray-900">
            Everything you need. Nothing you don&apos;t.
          </h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Users,
                title: "Client Management",
                desc: "Keep all client info in one place. No more scattered spreadsheets.",
              },
              {
                icon: FileText,
                title: "Proposals & Contracts",
                desc: "Create professional proposals, convert to contracts, get e-signatures.",
              },
              {
                icon: Receipt,
                title: "Invoicing & Payments",
                desc: "Send invoices with auto-reminders. Get paid faster.",
              },
              {
                icon: FolderKanban,
                title: "Project Tracking",
                desc: "Kanban boards with time tracking. Know exactly where things stand.",
              },
              {
                icon: Shield,
                title: "Client Portal",
                desc: "Each client gets a branded portal to view status and pay invoices.",
              },
              {
                icon: Zap,
                title: "One Tool, No Subscription",
                desc: "Pay once, use forever. No monthly fees eating into your profits.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-gray-200 bg-white p-6"
              >
                <feature.icon className="mb-4 h-8 w-8 text-primary-600" />
                <h3 className="mb-2 text-lg font-semibold text-gray-900">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-12 text-center text-3xl font-bold text-gray-900">
            Simple pricing. No surprises.
          </h2>
          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-3">
            {[
              {
                name: "Free",
                price: "$0",
                period: "forever",
                features: [
                  "Up to 3 clients",
                  "Unlimited invoices",
                  "Proposals & contracts",
                  "Project tracking",
                  "Client portal",
                ],
                cta: "Get Started",
                highlighted: false,
              },
              {
                name: "Pro",
                price: "$99",
                period: "one-time",
                features: [
                  "Unlimited clients",
                  "Priority support",
                  "Custom invoice branding",
                  "Recurring invoices",
                  "Data export",
                ],
                cta: "Go Pro",
                highlighted: true,
              },
              {
                name: "Pro+",
                price: "$149",
                period: "one-time",
                features: [
                  "Everything in Pro",
                  "Custom domain portal",
                  "White-label branding",
                  "Advanced analytics",
                  "Early access to features",
                ],
                cta: "Go Pro+",
                highlighted: false,
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`rounded-xl border-2 p-6 ${
                  plan.highlighted
                    ? "border-primary-500 bg-primary-50"
                    : "border-gray-200"
                }`}
              >
                <h3 className="text-lg font-semibold text-gray-900">
                  {plan.name}
                </h3>
                <div className="mt-2">
                  <span className="text-3xl font-bold text-gray-900">
                    {plan.price}
                  </span>
                  <span className="text-sm text-gray-500"> {plan.period}</span>
                </div>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 text-sm text-gray-600"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-primary-500" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to="/auth" className="mt-6 block">
                  <Button
                    variant={plan.highlighted ? "primary" : "secondary"}
                    className="w-full"
                  >
                    {plan.cta}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-200 py-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 text-sm text-gray-500">
          <span>&copy; {new Date().getFullYear()} {APP_NAME}</span>
          <div className="flex gap-4">
            <Link to="/privacy" className="hover:text-gray-700">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-gray-700">
              Terms
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
