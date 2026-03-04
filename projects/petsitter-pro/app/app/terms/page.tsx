import MarketingHeader from "@/components/layout/MarketingHeader";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <MarketingHeader />
      <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <h1 className="text-3xl font-bold text-warm-900 mb-2">Terms of Service</h1>
        <p className="text-warm-600 mb-8">Last updated: February 2026</p>
        <div className="space-y-8 text-warm-700">
          <section>
            <h2 className="text-xl font-bold text-warm-900 mb-2">1. Service</h2>
            <p>PetSitter Pro provides business management software for independent pet sitters and dog walkers. By using PetSitter Pro, you agree to these terms.</p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-warm-900 mb-2">2. Account</h2>
            <p>You are responsible for maintaining the security of your account and for all activities that occur under your account.</p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-warm-900 mb-2">3. Your Data</h2>
            <p>You own all data you enter into PetSitter Pro. We process it only to provide the service. See our Privacy Policy for details.</p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-warm-900 mb-2">4. Payments</h2>
            <p>Subscription payments are processed by Stripe. Client invoice payments are processed via Stripe Connect between you and your clients — PetSitter Pro does not hold funds.</p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-warm-900 mb-2">5. Acceptable Use</h2>
            <p>You may not use PetSitter Pro for illegal purposes, to harm others, or to violate any applicable laws.</p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-warm-900 mb-2">6. Liability</h2>
            <p>PetSitter Pro is provided &quot;as is&quot; without warranty. We are not liable for any business losses arising from use of the service.</p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-warm-900 mb-2">7. Contact</h2>
            <p>Questions? Email us at hello@petsitterpro.app</p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
