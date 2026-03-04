import type { Metadata } from "next";
import { Check, Zap } from "lucide-react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: "Pricing",
  description: "PrintParty is free to use. Upgrade to Teacher Pro for unlimited printables, no watermarks, and saved word lists.",
};

const freeFeatures = [
  "5 bingo cards per month",
  "5 word searches per month",
  "13+ themes available",
  "Print directly or save as PDF",
  "No account required",
];

const proFeatures = [
  "Unlimited generations",
  "No watermark on printables",
  "Unlimited saved word lists",
  "Priority support",
  "All future themes included",
];

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main className="py-20">
        <Container>
          <div className="text-center mb-14">
            <h1 className="font-heading font-bold text-4xl text-brand-charcoal mb-4">
              Simple, honest pricing
            </h1>
            <p className="text-stone-600 font-sans text-lg">
              Start free. Upgrade when you need more.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Free tier */}
            <Card padding="lg">
              <div className="mb-6">
                <Badge variant="free">Free Forever</Badge>
                <div className="mt-4">
                  <span className="font-heading font-bold text-4xl text-brand-charcoal">$0</span>
                  <span className="text-stone-500 font-sans ml-2">/ month</span>
                </div>
                <p className="text-stone-600 font-sans text-sm mt-2">
                  Perfect for occasional use. No credit card needed.
                </p>
              </div>
              <ul className="space-y-3 mb-8">
                {freeFeatures.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm font-sans text-stone-700">
                    <Check size={16} className="text-brand-sage flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link href="/create">
                <Button variant="outline" className="w-full">Start for Free</Button>
              </Link>
            </Card>

            {/* Pro tier */}
            <Card padding="lg" className="ring-2 ring-brand-coral relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge variant="pro" className="shadow-sm">Most Popular</Badge>
              </div>
              <div className="mb-6">
                <Badge variant="pro">Teacher Pro</Badge>
                <div className="mt-4">
                  <span className="font-heading font-bold text-4xl text-brand-charcoal">$4.99</span>
                  <span className="text-stone-500 font-sans ml-2">/ month</span>
                </div>
                <p className="text-stone-400 font-sans text-xs mt-1">
                  or $39.99/year (save 33%)
                </p>
                <p className="text-stone-600 font-sans text-sm mt-2">
                  For teachers and frequent creators who need more.
                </p>
              </div>
              <ul className="space-y-3 mb-8">
                {proFeatures.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm font-sans text-stone-700">
                    <Zap size={16} className="text-brand-coral flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link href="/signup?plan=pro">
                <Button className="w-full">Get Teacher Pro</Button>
              </Link>
            </Card>
          </div>

          <p className="text-center text-sm text-stone-400 font-sans mt-8">
            Cancel anytime · Secure payments via Stripe · GDPR compliant
          </p>
        </Container>
      </main>
      <Footer />
    </>
  );
}
