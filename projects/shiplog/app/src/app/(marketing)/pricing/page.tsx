import type { Metadata } from "next";
import { MarketingNav } from "@/components/layout/MarketingNav";
import { Footer } from "@/components/layout/Footer";
import { PricingCards } from "@/components/landing/PricingCards";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple, transparent pricing. Start free forever. Upgrade to Pro for unlimited projects and custom domains.",
};

export default function PricingPage() {
  return (
    <>
      <MarketingNav />
      <main className="pt-8">
        <PricingCards />
      </main>
      <Footer />
    </>
  );
}
