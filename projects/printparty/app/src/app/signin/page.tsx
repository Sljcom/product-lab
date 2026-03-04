import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { PrintPartyLogo } from "@/components/illustrations/Logo";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to PrintParty to access your saved word lists and Teacher Pro features.",
};

export default function SignInPage() {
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
                Welcome back
              </h1>
              <p className="text-stone-500 font-sans text-sm mt-1">
                Sign in to access your saved lists and settings
              </p>
            </div>

            <Card padding="lg">
              <form className="space-y-5">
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
                  placeholder="••••••••"
                  autoComplete="current-password"
                />
                <Button type="submit" className="w-full" size="md">
                  Sign In
                </Button>
              </form>

              <div className="mt-6 pt-5 border-t border-stone-100 text-center">
                <p className="text-sm text-stone-500 font-sans">
                  Don&apos;t have an account?{" "}
                  <Link href="/signup" className="text-brand-coral hover:underline font-medium">
                    Sign up free
                  </Link>
                </p>
              </div>
            </Card>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
