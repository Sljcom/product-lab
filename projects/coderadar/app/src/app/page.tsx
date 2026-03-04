import Hero from "@/components/marketing/Hero";
import HowItWorks from "@/components/marketing/HowItWorks";
import PricingTable from "@/components/marketing/PricingTable";
import FAQ from "@/components/marketing/FAQ";
import Footer from "@/components/layout/Footer";
import Logo from "@/components/icons/Logo";
import Link from "next/link";
import Button from "@/components/ui/Button";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-surface-bg">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-surface-border bg-surface-bg/80 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Logo size="sm" />
          <div className="flex items-center gap-4">
            <Link
              href="/pricing"
              className="hidden text-sm text-text-secondary transition-colors hover:text-text-primary sm:inline"
            >
              Pricing
            </Link>
            <Link href="/auth">
              <Button size="sm">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      <Hero />
      <HowItWorks />
      <PricingTable />
      <FAQ />

      {/* CTA Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            Ready to know your code health?
          </h2>
          <p className="mt-4 text-base text-text-secondary">
            Join 500+ founders who scan their codebases with confidence.
          </p>
          <div className="mt-8">
            <Link href="/auth">
              <Button size="lg">Scan My Code Free</Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
