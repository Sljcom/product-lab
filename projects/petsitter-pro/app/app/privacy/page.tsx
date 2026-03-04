import MarketingHeader from "@/components/layout/MarketingHeader";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <MarketingHeader />
      <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <h1 className="text-3xl font-bold text-warm-900 mb-2">Privacy Policy</h1>
        <p className="text-warm-600 mb-8">Last updated: February 2026</p>

        <div className="prose prose-sm max-w-none space-y-8 text-warm-700">
          <section>
            <h2 className="text-xl font-bold text-warm-900 mb-3">What we collect</h2>
            <p>We collect only what&apos;s needed to run PetSitter Pro:</p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>Account information (name, email, password hash via Supabase Auth)</li>
              <li>Business information you enter (business name, phone, booking slug)</li>
              <li>Client and pet data you create (names, contact info, pet details)</li>
              <li>Booking and invoice records</li>
              <li>Visit report photos you upload to Supabase Storage</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-warm-900 mb-3">What we do NOT collect</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Payment card data (handled entirely by Stripe)</li>
              <li>Analytics or behavioral tracking without your consent</li>
              <li>Data from third parties</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-warm-900 mb-3">How we use your data</h2>
            <p>Your data is used solely to provide the PetSitter Pro service. We never sell your data or use it for advertising.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-warm-900 mb-3">Cookies</h2>
            <p>We use essential cookies for authentication. With your consent, we may use analytics cookies to improve the app. You can accept or decline cookies via the consent banner shown on first visit.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-warm-900 mb-3">Your rights (GDPR)</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Access:</strong> Export all your data at any time from Settings → Privacy.</li>
              <li><strong>Deletion:</strong> Delete your account and all data from Settings → Privacy.</li>
              <li><strong>Portability:</strong> Download your data as JSON.</li>
              <li><strong>Rectification:</strong> Edit any of your data directly in the app.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-warm-900 mb-3">Data retention</h2>
            <p>We retain your data for as long as your account is active. When you delete your account, all data is permanently removed within 30 days.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-warm-900 mb-3">Contact</h2>
            <p>Questions about this policy? Email us at privacy@petsitterpro.app</p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
