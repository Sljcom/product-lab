import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/landing/Hero";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Features } from "@/components/landing/Features";
import { DemoChangelog } from "@/components/landing/DemoChangelog";
import { PricingTable } from "@/components/landing/PricingTable";
import { CTASection } from "@/components/landing/CTASection";

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <DemoChangelog />
        <PricingTable />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
