import type { Metadata } from "next";
import Link from "next/link";
import { TrendingUp, Calculator, Car, Receipt, FileText, Bell, CheckCircle, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "GigLedger — Your income, clearly.",
  description: "Track gig income, estimate quarterly taxes, log mileage — all in one clean app for gig workers.",
};

const FEATURES = [
  {
    icon: TrendingUp,
    title: "Multi-source income",
    description: "Track earnings from DoorDash, Uber, Etsy, Upwork, and any other platform — all in one place.",
  },
  {
    icon: Calculator,
    title: "Quarterly tax estimates",
    description: "Real-time calculation of SE tax + federal income tax owed. Never be surprised at tax time again.",
  },
  {
    icon: Car,
    title: "Mileage log",
    description: "Log business miles with the IRS standard rate automatically applied to calculate your deduction.",
  },
  {
    icon: Receipt,
    title: "Expense tracking",
    description: "Categorize gig-worker expenses — vehicle, phone, supplies, equipment — with running yearly totals.",
  },
  {
    icon: FileText,
    title: "Schedule C reports",
    description: "Export your annual income and expense summary as a PDF formatted for Schedule C reference.",
  },
  {
    icon: Bell,
    title: "Quarterly reminders",
    description: "Email reminders 14 days, 7 days, and 1 day before IRS quarterly deadlines so you never miss a payment.",
  },
];

const FREE_FEATURES = [
  "Up to 2 income sources",
  "Income & expense tracking",
  "Quarterly tax estimates",
  "Mileage log",
  "CSV export",
];

const PRO_FEATURES = [
  "Unlimited income sources",
  "Everything in Free",
  "PDF Schedule C reports",
  "Quarterly payment reminders",
  "Data export (GDPR)",
  "Priority email support",
];

export default function LandingPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-white px-4 py-20 md:py-32">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-sage-50 text-sage-dark text-sm font-medium px-3 py-1 rounded-full mb-6">
            <TrendingUp size={14} />
            Built for gig workers, by gig workers
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-5 text-balance">
            Stop guessing what you<br />
            <span className="text-sage">owe the IRS</span>
          </h1>
          <p className="text-lg text-gray-500 mb-8 max-w-xl mx-auto text-balance">
            GigLedger tracks your income from every platform, estimates your quarterly taxes in real time,
            and reminds you before deadlines. Simpler than QuickBooks. Smarter than a spreadsheet.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 bg-sage text-white font-semibold px-6 py-3 rounded-xl hover:bg-sage-dark transition-colors shadow-sm text-base"
            >
              Start free — no credit card
              <ArrowRight size={18} />
            </Link>
            <Link
              href="#features"
              className="inline-flex items-center gap-2 text-gray-700 font-medium px-6 py-3 rounded-xl hover:bg-gray-100 transition-colors text-base"
            >
              See how it works
            </Link>
          </div>
          <p className="text-sm text-gray-400 mt-4">Free forever — upgrade when you&apos;re ready</p>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4 bg-gray-100">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Everything a gig worker needs</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              No accounting degree required. GigLedger does the math so you can focus on earning.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="bg-white rounded-xl p-5 shadow-card">
                  <div className="w-10 h-10 rounded-lg bg-sage-50 flex items-center justify-center mb-4">
                    <Icon size={20} className="text-sage" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Simple, honest pricing</h2>
            <p className="text-gray-500">Start free. Upgrade when quarterly reports matter.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {/* Free */}
            <div className="border border-gray-200 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">Free</h3>
              <p className="text-gray-500 text-sm mb-4">For gig workers getting started</p>
              <div className="mb-6">
                <span className="text-4xl font-bold text-gray-900 font-mono">$0</span>
                <span className="text-gray-400 ml-1">/forever</span>
              </div>
              <ul className="space-y-2.5 mb-6">
                {FREE_FEATURES.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-700">
                    <CheckCircle size={16} className="text-sage shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/signup"
                className="block text-center border border-gray-200 text-gray-700 font-medium py-2.5 rounded-lg hover:bg-gray-100 transition-colors"
              >
                Get started free
              </Link>
            </div>
            {/* Pro */}
            <div className="border-2 border-sage rounded-2xl p-6 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="bg-sage text-white text-xs font-semibold px-3 py-1 rounded-full">Most popular</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">Pro</h3>
              <p className="text-gray-500 text-sm mb-4">For serious gig income earners</p>
              <div className="mb-6">
                <span className="text-4xl font-bold text-gray-900 font-mono">$5</span>
                <span className="text-gray-400 ml-1">/month</span>
              </div>
              <ul className="space-y-2.5 mb-6">
                {PRO_FEATURES.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-700">
                    <CheckCircle size={16} className="text-sage shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/signup"
                className="block text-center bg-sage text-white font-medium py-2.5 rounded-lg hover:bg-sage-dark transition-colors"
              >
                Start Pro free for 14 days
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-sage-dark">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Your income, clearly.</h2>
          <p className="text-sage-light mb-8 text-lg">
            Join thousands of gig workers who track their taxes with GigLedger.
          </p>
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 bg-white text-sage-dark font-semibold px-8 py-3 rounded-xl hover:bg-sage-50 transition-colors shadow-sm"
          >
            Get started free
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
