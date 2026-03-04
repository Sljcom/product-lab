import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { PrintPartyLogo } from "@/components/illustrations/Logo";
import { Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Sign Up",
  description: "Create a free PrintParty account to save your word lists and access Teacher Pro.",
};

const freePerks = [
  "5 printables per month",
  "Save up to 5 word lists",
  "No credit card required",
];

export default function SignUpPage() {
  return (
    <>
      <Navbar />
      <main className="py-20">
        <Container size="sm">
          <div className="max-w-md mx-auto">
            <div className="text-center mb-8">
              <div className="flex justify-center mb-4">
                <PrintPartyLogo size="lg" />
              </div>
              <h1 className="font-heading font-bold text-2xl text-brand-charcoal">
                Create your account
              </h1>
              <p className="text-stone-500 font-sans text-sm mt-1">
                Free forever — no credit card needed
              </p>
            </div>

            <Card padding="lg">
              {/* Free perks */}
              <div className="mb-6 flex flex-wrap gap-2 justify-center">
                {freePerks.map((perk) => (
                  <span key={perk} className="flex items-center gap-1.5 text-xs font-sans text-stone-600">
                    <Check size={12} className="text-brand-sage" />
                    {perk}
                  </span>
                ))}
              </div>

              <form className="space-y-4">
                <Input
                  id="email"
                  type="email"
                  label="Email address"
                  placeholder="you@example.com"
                  autoComplete="email"
                />
                <Input
                  id="password"
                  type="password"
                  label="Password"
                  placeholder="At least 8 characters"
                  autoComplete="new-password"
                  hint="Minimum 8 characters"
                />
                <Button type="submit" className="w-full" size="md">
                  Create Free Account
                </Button>
              </form>

              <p className="text-xs text-stone-400 font-sans text-center mt-4">
                By creating an account, you agree to our{" "}
                <Link href="/privacy" className="text-brand-coral hover:underline">
                  Privacy Policy
                </Link>
              </p>

              <div className="mt-5 pt-5 border-t border-stone-100 text-center">
                <p className="text-sm text-stone-500 font-sans">
                  Already have an account?{" "}
                  <Link href="/signin" className="text-brand-coral hover:underline font-medium">
                    Sign in
                  </Link>
                </p>
              </div>
            </Card>

            {/* Teacher Pro upsell */}
            <div className="mt-6 p-4 rounded-2xl bg-brand-peach border border-brand-pink/30 text-center">
              <Badge variant="pro" className="mb-2">Teacher Pro</Badge>
              <p className="text-sm font-sans text-stone-700">
                Need unlimited generations?{" "}
                <Link href="/pricing" className="text-brand-coral hover:underline font-medium">
                  Upgrade to Teacher Pro — $4.99/month
                </Link>
              </p>
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
