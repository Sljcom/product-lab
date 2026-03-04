import Link from "next/link";
import {
  Shield,
  ShieldCheck,
  ShieldAlert,
  Code,
  FileText,
  Zap,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  AlertTriangle,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { GradeRing } from "@/components/GradeRing";

function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 400 300"
      className="w-full max-w-md"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Code blocks flowing through shield */}
      <rect x="40" y="60" width="120" height="16" rx="4" fill="#E2E8F0" />
      <rect x="40" y="84" width="90" height="16" rx="4" fill="#E2E8F0" />
      <rect x="40" y="108" width="140" height="16" rx="4" fill="#FEF2F2" />
      <rect x="40" y="132" width="80" height="16" rx="4" fill="#E2E8F0" />
      <rect x="40" y="156" width="110" height="16" rx="4" fill="#FFFBEB" />
      <rect x="40" y="180" width="100" height="16" rx="4" fill="#E2E8F0" />
      {/* Arrow */}
      <path
        d="M180 140 L210 140"
        stroke="#94A3B8"
        strokeWidth="2"
        strokeDasharray="4 4"
      />
      {/* Shield */}
      <path
        d="M280 80L230 105v50c0 40 20 75 50 85 30-10 50-45 50-85v-50L280 80z"
        fill="#4F46E5"
        opacity="0.1"
      />
      <path
        d="M280 80L230 105v50c0 40 20 75 50 85 30-10 50-45 50-85v-50L280 80z"
        stroke="#4F46E5"
        strokeWidth="2.5"
        fill="none"
      />
      <path
        d="M260 145l13 13 27-27"
        stroke="#4F46E5"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Result indicators */}
      <circle cx="350" cy="100" r="8" fill="#DC2626" opacity="0.15" />
      <circle cx="350" cy="100" r="4" fill="#DC2626" />
      <rect x="365" y="94" width="25" height="12" rx="3" fill="#FEF2F2" />
      <circle cx="350" cy="135" r="8" fill="#D97706" opacity="0.15" />
      <circle cx="350" cy="135" r="4" fill="#D97706" />
      <rect x="365" y="129" width="25" height="12" rx="3" fill="#FFFBEB" />
      <circle cx="350" cy="170" r="8" fill="#059669" opacity="0.15" />
      <circle cx="350" cy="170" r="4" fill="#059669" />
      <rect x="365" y="164" width="25" height="12" rx="3" fill="#ECFDF5" />
    </svg>
  );
}

export default function LandingPage() {
  return (
    <div>
      {/* Hero */}
      <section className="overflow-hidden bg-gradient-to-b from-indigo-subtle/50 to-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <Badge variant="indigo" size="md">
                Free to use — no signup required
              </Badge>
              <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-navy sm:text-5xl">
                Is your vibe-coded app{" "}
                <span className="text-indigo">safe to ship?</span>
              </h1>
              <p className="mt-4 text-lg text-gray-600">
                Paste your code, get a plain-English security report in seconds.
                No developer jargon — just clear explanations and one-click
                fixes.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/scan">
                  <Button size="lg">
                    <Shield className="size-5" />
                    Scan Your Code Free
                    <ArrowRight className="size-4" />
                  </Button>
                </Link>
                <Link href="/pricing">
                  <Button variant="secondary" size="lg">
                    View Plans
                  </Button>
                </Link>
              </div>
              <div className="mt-6 flex items-center gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <CheckCircle className="size-4 text-safe" />
                  No signup needed
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle className="size-4 text-safe" />
                  Code never stored
                </span>
              </div>
            </div>
            <div className="flex justify-center lg:justify-end">
              <HeroIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-navy">
              Security in 3 simple steps
            </h2>
            <p className="mt-2 text-gray-600">
              No setup, no configuration, no developer knowledge needed.
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {[
              {
                step: "1",
                Icon: Code,
                title: "Paste your code",
                description:
                  "Copy your code from Cursor, Lovable, Bolt, or Replit and paste it into our scanner.",
              },
              {
                step: "2",
                Icon: Shield,
                title: "We scan for issues",
                description:
                  "Our engine checks for exposed secrets, injection attacks, missing auth, and more.",
              },
              {
                step: "3",
                Icon: FileText,
                title: "Get your report card",
                description:
                  "See exactly what to fix, in plain English, with copy-paste solutions.",
              },
            ].map(({ step, Icon, title, description }) => (
              <Card key={step} hover>
                <div className="flex size-10 items-center justify-center rounded-xl bg-indigo-subtle text-indigo">
                  <Icon className="size-5" />
                </div>
                <div className="mt-1 text-xs font-semibold text-indigo">
                  Step {step}
                </div>
                <h3 className="mt-2 text-lg font-semibold text-navy">
                  {title}
                </h3>
                <p className="mt-1 text-sm text-gray-600">{description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Example report preview */}
      <section className="bg-gray-50 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-navy">
              Reports you actually understand
            </h2>
            <p className="mt-2 text-gray-600">
              No CVE scores or OWASP jargon. Just plain English.
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-2xl">
            <Card>
              <div className="flex items-center justify-between border-b border-gray-200 pb-4">
                <div>
                  <h3 className="text-lg font-semibold text-navy">
                    Example Report
                  </h3>
                  <p className="text-sm text-gray-500">
                    my-vibe-app &middot; 3 files scanned
                  </p>
                </div>
                <GradeRing grade="C+" score={65} size="sm" animate={false} />
              </div>

              <div className="mt-4 space-y-3">
                <div className="flex items-start gap-3 rounded-lg border-l-4 border-l-critical bg-critical-bg/50 p-3">
                  <AlertCircle className="mt-0.5 size-4 shrink-0 text-critical" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      Your Stripe secret key is visible to everyone
                    </p>
                    <p className="mt-0.5 text-xs text-gray-500">
                      Move it to an environment variable
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-lg border-l-4 border-l-warning bg-warning-bg/50 p-3">
                  <AlertTriangle className="mt-0.5 size-4 shrink-0 text-warning" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      Your login form doesn&apos;t check who&apos;s submitting
                      it
                    </p>
                    <p className="mt-0.5 text-xs text-gray-500">
                      Add authentication to your API route
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-lg border-l-4 border-l-safe bg-safe-bg/50 p-3">
                  <CheckCircle className="mt-0.5 size-4 shrink-0 text-safe" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      No SQL injection patterns detected
                    </p>
                    <p className="mt-0.5 text-xs text-gray-500">
                      Your database queries look safe
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 text-center">
                <Link href="/scan">
                  <Button variant="ghost" size="sm">
                    Scan your own code
                    <ArrowRight className="size-4" />
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-navy">
              Built for vibe coders
            </h2>
            <p className="mt-2 text-gray-600">
              If you build with AI tools, ShipSafe is for you.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { tool: "Cursor", desc: "AI pair programming" },
              { tool: "Lovable", desc: "Full-stack app builder" },
              { tool: "Bolt", desc: "AI web dev platform" },
              { tool: "Replit", desc: "Cloud IDE with AI" },
            ].map(({ tool, desc }) => (
              <div
                key={tool}
                className="flex items-center gap-3 rounded-xl border border-gray-200 p-4 transition-shadow hover:shadow-card-hover"
              >
                <div className="flex size-10 items-center justify-center rounded-lg bg-indigo-subtle">
                  <Zap className="size-5 text-indigo" />
                </div>
                <div>
                  <p className="font-semibold text-navy">{tool}</p>
                  <p className="text-xs text-gray-500">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust signals */}
      <section className="bg-gray-50 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 sm:grid-cols-3">
            {[
              {
                Icon: ShieldCheck,
                stat: "16+",
                label: "Security rules",
                desc: "Covering the most common vibe-coding vulnerabilities",
              },
              {
                Icon: ShieldAlert,
                stat: "45%",
                label: "of AI code has issues",
                desc: "Studies show nearly half of AI-generated code contains security flaws",
              },
              {
                Icon: Star,
                stat: "60s",
                label: "to your first fix",
                desc: "Paste, scan, and start fixing in under a minute",
              },
            ].map(({ Icon, stat, label, desc }) => (
              <div key={label} className="text-center">
                <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-indigo-subtle">
                  <Icon className="size-6 text-indigo" />
                </div>
                <p className="mt-3 text-3xl font-bold text-navy">{stat}</p>
                <p className="text-sm font-medium text-gray-700">{label}</p>
                <p className="mt-1 text-xs text-gray-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-bold text-navy">
            Don&apos;t ship blind. Ship safe.
          </h2>
          <p className="mt-2 text-gray-600">
            Your first scan is free. No signup required. Know if your code is
            safe in 60 seconds.
          </p>
          <div className="mt-8">
            <Link href="/scan">
              <Button size="lg">
                <Shield className="size-5" />
                Scan Your Code Now
                <ArrowRight className="size-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
