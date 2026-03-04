import type { Metadata } from "next";
import PricingTable from "@/components/marketing/PricingTable";
import Footer from "@/components/layout/Footer";
import Logo from "@/components/icons/Logo";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "CodeRadar pricing plans. Start free, upgrade when you need more repos and weekly reports.",
};

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-surface-bg">
      <nav className="sticky top-0 z-50 border-b border-surface-border bg-surface-bg/80 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/">
            <Logo size="sm" />
          </Link>
        </div>
      </nav>
      <PricingTable />
      <Footer />
    </div>
  );
}
