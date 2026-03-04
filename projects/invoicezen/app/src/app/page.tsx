import Link from "next/link";
import { Logo } from "@/components/icons/Logo";
import { Footer } from "@/components/layout/Footer";
import {
  FileText,
  Users,
  Send,
  BarChart3,
  Clock,
  Shield,
  CheckCircle,
  ArrowRight,
  Zap,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#FAFBFC]">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/">
            <Logo size="md" />
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/pricing"
              className="hidden text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors sm:inline-block"
            >
              Pricing
            </Link>
            <Link
              href="/login"
              className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-all hover:bg-primary-700 active:bg-primary-800"
            >
              Start Free
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-primary-50/30" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:py-36">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-sm font-medium text-primary-700">
              <Zap className="h-4 w-4" />
              Free for up to 5 invoices/month
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Create a professional invoice in{" "}
              <span className="text-primary-600">60 seconds</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-gray-600 sm:text-xl">
              Stop fighting bloated accounting software. InvoiceZen does one thing
              perfectly: invoicing. Add a client, describe your work, hit send.
              Get paid.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/signup"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary-600 px-8 py-3.5 text-base font-semibold text-white shadow-md transition-all hover:bg-primary-700 hover:shadow-lg active:bg-primary-800 sm:w-auto"
              >
                Start Free — No Credit Card
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-8 py-3.5 text-base font-semibold text-gray-700 transition-all hover:bg-gray-50 sm:w-auto"
              >
                See Pricing
              </Link>
            </div>
            <p className="mt-4 text-sm text-gray-500">
              No credit card required. 5 invoices/month free forever.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-t border-gray-200 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">
              Invoicing in three steps
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              No tutorials, no setup wizards. Just the fastest path from work
              done to money received.
            </p>
          </div>
          <div className="mt-16 grid gap-8 sm:grid-cols-3">
            {[
              {
                step: "1",
                title: "Add your client",
                description:
                  "Type a name and email. Save it once, reuse it forever. No CRM complexity.",
                icon: Users,
              },
              {
                step: "2",
                title: "Describe the work",
                description:
                  "Add line items with quantities and rates. Totals calculate automatically.",
                icon: FileText,
              },
              {
                step: "3",
                title: "Send & get paid",
                description:
                  "Email the invoice directly or download the PDF. Track when it's viewed and paid.",
                icon: Send,
              },
            ].map((item) => (
              <div key={item.step} className="relative rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary-100 text-primary-700">
                  <item.icon className="h-5 w-5" />
                </div>
                <div className="mb-2 text-sm font-semibold text-primary-600">
                  Step {item.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="border-t border-gray-200 bg-[#FAFBFC] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">
              Everything you need. Nothing you don&apos;t.
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              We deliberately left out the bloat. No ledgers, no payroll, no
              inventory. Just invoicing, done right.
            </p>
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: FileText,
                title: "Professional Invoices",
                description:
                  "Clean, branded PDF invoices with your logo, colors, and payment terms. Looks like you hired a designer.",
              },
              {
                icon: Users,
                title: "Client Profiles",
                description:
                  "Save client details once. Auto-fill on every invoice. See each client's full invoice history at a glance.",
              },
              {
                icon: BarChart3,
                title: "Revenue Dashboard",
                description:
                  "See your total revenue, outstanding payments, and overdue invoices. No accounting degree needed.",
              },
              {
                icon: Send,
                title: "One-Click Sending",
                description:
                  "Email invoices directly from InvoiceZen. Clients get a professional email with a PDF and web link.",
              },
              {
                icon: Clock,
                title: "Payment Tracking",
                description:
                  "Know who's paid and who hasn't. Mark invoices as paid with one click. See overdue at a glance.",
              },
              {
                icon: Shield,
                title: "Privacy First",
                description:
                  "Your data stays yours. GDPR compliant. No tracking without consent. Delete your account anytime.",
              },
            ].map((feature) => (
              <div key={feature.title} className="rounded-xl border border-gray-200 bg-white p-6 transition-shadow hover:shadow-md">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
                  <feature.icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-gray-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="border-t border-gray-200 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">
              Simple, honest pricing
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Start free. Upgrade when you need more. No hidden fees, no
              surprises.
            </p>
          </div>
          <div className="mt-16 grid gap-8 lg:grid-cols-3">
            {/* Free Plan */}
            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900">Free</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-mono text-4xl font-bold text-gray-900">$0</span>
                <span className="text-sm text-gray-500">/month</span>
              </div>
              <p className="mt-4 text-sm text-gray-600">
                Perfect for getting started. No credit card needed.
              </p>
              <ul className="mt-8 space-y-3">
                {[
                  "5 invoices per month",
                  "Unlimited clients",
                  "Professional PDF invoices",
                  "Payment status tracking",
                  "Revenue dashboard",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary-600" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/signup"
                className="mt-8 flex w-full items-center justify-center rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50"
              >
                Get Started Free
              </Link>
            </div>

            {/* Pro Plan */}
            <div className="relative rounded-2xl border-2 border-primary-600 bg-white p-8 shadow-lg">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary-600 px-4 py-1 text-xs font-semibold text-white">
                Most Popular
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Pro</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-mono text-4xl font-bold text-gray-900">$3.99</span>
                <span className="text-sm text-gray-500">/month</span>
              </div>
              <p className="mt-4 text-sm text-gray-600">
                For active freelancers who invoice regularly.
              </p>
              <ul className="mt-8 space-y-3">
                {[
                  "Unlimited invoices",
                  "Everything in Free",
                  "Automated payment reminders",
                  "Recurring invoices",
                  "CSV & PDF bulk export",
                  "Remove InvoiceZen badge",
                  "Priority support",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary-600" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/signup"
                className="mt-8 flex w-full items-center justify-center rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-700"
              >
                Start Free Trial
              </Link>
            </div>

            {/* Lifetime Plan */}
            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900">Lifetime</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-mono text-4xl font-bold text-gray-900">$34.99</span>
                <span className="text-sm text-gray-500">one-time</span>
              </div>
              <p className="mt-4 text-sm text-gray-600">
                Pay once, own it forever. Best value for long-term use.
              </p>
              <ul className="mt-8 space-y-3">
                {[
                  "Everything in Pro",
                  "No recurring payments",
                  "Lifetime updates",
                  "Early access to new features",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary-600" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/signup"
                className="mt-8 flex w-full items-center justify-center rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50"
              >
                Buy Lifetime Access
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-gray-200 bg-primary-600 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight text-white">
            Ready to simplify your invoicing?
          </h2>
          <p className="mt-4 text-lg text-primary-100">
            Join thousands of freelancers who spend less time invoicing and more
            time doing the work they love.
          </p>
          <Link
            href="/signup"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-8 py-3.5 text-base font-semibold text-primary-700 shadow-md transition-all hover:bg-primary-50 hover:shadow-lg"
          >
            Create Your First Invoice
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
