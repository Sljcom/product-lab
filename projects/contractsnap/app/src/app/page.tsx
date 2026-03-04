import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  ShieldCheck,
  FileText,
  ListChecks,
  Briefcase,
  FileSignature,
  PenTool,
  Clock,
  Zap,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-50 via-white to-amber-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-700 text-sm font-medium mb-6">
              <Zap className="h-4 w-4" />
              Create a contract in 60 seconds
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight tracking-tight">
              Dead-simple contracts
              <br />
              <span className="text-teal-600">for freelancers</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Pick a template, fill in the blanks, send for e-signature.
              No lawyer, no jargon. Just professional contracts that protect your work.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/signup"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-teal-600 text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-teal-700 transition-all shadow-md hover:shadow-lg text-base"
              >
                Start Free — No Credit Card
                <ArrowRight className="h-5 w-5" />
              </Link>
              <a
                href="#templates"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-slate-700 font-medium px-8 py-3.5 rounded-lg border border-slate-300 hover:bg-white transition-colors text-base"
              >
                View Templates
              </a>
            </div>
            <p className="mt-4 text-sm text-slate-500">
              3 free contracts per month. No credit card required.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">How it works</h2>
            <p className="mt-3 text-lg text-slate-500">
              Three steps. Sixty seconds. Done.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {[
              {
                step: "1",
                icon: FileText,
                title: "Pick a Template",
                description:
                  "Choose from NDA, Service Agreement, Scope of Work, Consulting, or General Contract. Each template is written in plain English.",
              },
              {
                step: "2",
                icon: PenTool,
                title: "Fill in the Blanks",
                description:
                  "Our guided builder asks simple questions. No legal jargon. Your business info is auto-filled from your profile.",
              },
              {
                step: "3",
                icon: CheckCircle2,
                title: "Send & Sign",
                description:
                  "Send the contract via email. Your client signs with a finger or mouse. Both parties get a signed PDF copy.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-teal-50 text-teal-600 mb-5">
                  <item.icon className="h-7 w-7" />
                </div>
                <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-teal-600 text-white text-sm font-bold mb-3 ml-2">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-slate-500 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Templates */}
      <section id="templates" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">
              5 Professional Templates
            </h2>
            <p className="mt-3 text-lg text-slate-500">
              Built for freelancers by freelancers. Legally binding under the
              ESIGN Act.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: ShieldCheck,
                name: "Non-Disclosure Agreement",
                description:
                  "Protect confidential information with mutual or one-way NDAs.",
                color: "text-violet-600 bg-violet-50",
              },
              {
                icon: FileText,
                name: "Freelance Service Agreement",
                description:
                  "Define scope, deliverables, payment terms, and timelines.",
                color: "text-teal-600 bg-teal-50",
              },
              {
                icon: ListChecks,
                name: "Scope of Work",
                description:
                  "Detail project milestones, deliverables, and acceptance criteria.",
                color: "text-blue-600 bg-blue-50",
              },
              {
                icon: Briefcase,
                name: "Consulting Agreement",
                description:
                  "Set retainer or project-based consulting terms and rates.",
                color: "text-amber-600 bg-amber-50",
              },
              {
                icon: FileSignature,
                name: "General Service Contract",
                description:
                  "Simple, flexible agreement for any service provider.",
                color: "text-emerald-600 bg-emerald-50",
              },
            ].map((template) => (
              <div
                key={template.name}
                className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-md hover:border-teal-200 transition-all group"
              >
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-lg ${template.color} mb-4`}
                >
                  <template.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 group-hover:text-teal-700 transition-colors">
                  {template.name}
                </h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                  {template.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">
              Everything you need to get paid
            </h2>
            <p className="mt-3 text-lg text-slate-500">
              No bloat. No enterprise features you&apos;ll never use.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: PenTool,
                title: "E-Signature",
                desc: "Canvas-based signatures that work on any device. Legally binding.",
              },
              {
                icon: Clock,
                title: "Status Tracking",
                desc: "Know when contracts are sent, viewed, and signed in real-time.",
              },
              {
                icon: ShieldCheck,
                title: "Audit Trail",
                desc: "IP addresses, timestamps, and full signing history for every contract.",
              },
              {
                icon: FileText,
                title: "PDF Export",
                desc: "Download professional PDFs of any contract, signed or unsigned.",
              },
              {
                icon: Zap,
                title: "Auto-Fill",
                desc: "Save your business profile once. Auto-populate every contract.",
              },
              {
                icon: CheckCircle2,
                title: "Client Management",
                desc: "Save client profiles for quick reuse across all your contracts.",
              },
            ].map((feature) => (
              <div key={feature.title} className="flex gap-4">
                <div className="shrink-0">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-teal-50 text-teal-600">
                    <feature.icon className="h-5 w-5" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">
                    {feature.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500 leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">
              Simple pricing
            </h2>
            <p className="mt-3 text-lg text-slate-500">
              Start free. Upgrade when you need more.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <div className="bg-white rounded-xl border border-slate-200 p-8">
              <h3 className="text-lg font-semibold text-slate-900">Free</h3>
              <div className="mt-4">
                <span className="text-4xl font-bold text-slate-900">$0</span>
                <span className="text-slate-500 ml-1">/month</span>
              </div>
              <ul className="mt-8 space-y-3">
                {[
                  "3 contracts per month",
                  "All 5 templates",
                  "E-signature",
                  "PDF export",
                  "Client management",
                  "Audit trail",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-slate-600"
                  >
                    <CheckCircle2 className="h-5 w-5 text-teal-500 shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/signup"
                className="mt-8 w-full inline-flex items-center justify-center rounded-lg border border-teal-600 text-teal-700 font-medium px-4 py-2.5 hover:bg-teal-50 transition-colors"
              >
                Get Started
              </Link>
            </div>

            <div className="bg-white rounded-xl border-2 border-teal-600 p-8 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="bg-teal-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                  MOST POPULAR
                </span>
              </div>
              <h3 className="text-lg font-semibold text-slate-900">Pro</h3>
              <div className="mt-4">
                <span className="text-4xl font-bold text-slate-900">
                  $4.99
                </span>
                <span className="text-slate-500 ml-1">/month</span>
              </div>
              <ul className="mt-8 space-y-3">
                {[
                  "Unlimited contracts",
                  "All 5 templates",
                  "E-signature",
                  "PDF export",
                  "Client management",
                  "Audit trail",
                  "Remove ContractSnap branding",
                  "Custom terms field",
                  "Priority support",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-slate-600"
                  >
                    <CheckCircle2 className="h-5 w-5 text-teal-500 shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/signup?plan=pro"
                className="mt-8 w-full inline-flex items-center justify-center rounded-lg bg-teal-600 text-white font-medium px-4 py-2.5 hover:bg-teal-700 transition-colors shadow-sm"
              >
                Start Free Trial
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-teal-600">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white">
            Ready to get paid on time?
          </h2>
          <p className="mt-4 text-lg text-teal-100">
            Join thousands of freelancers who protect their work with
            professional contracts.
          </p>
          <Link
            href="/signup"
            className="mt-8 inline-flex items-center gap-2 bg-white text-teal-700 font-semibold px-8 py-3.5 rounded-lg hover:bg-teal-50 transition-colors shadow-md text-base"
          >
            Create Your First Contract
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
