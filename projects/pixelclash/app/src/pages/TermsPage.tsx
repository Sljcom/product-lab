import { Link } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageTransition } from "@/components/layout/PageTransition";
import { Logo } from "@/components/icons/Logo";

export function TermsPage() {
  return (
    <AppLayout>
      <PageTransition>
        <div className="max-w-3xl mx-auto px-4 py-12">
          <Link to="/" className="inline-block mb-8">
            <Logo variant="full" size="sm" />
          </Link>
          <h1 className="font-pixel text-xl text-white mb-2">Terms of Service</h1>
          <p className="text-fog text-sm font-sans mb-8">Last updated: February 2026</p>
          <div className="space-y-8 text-ash font-sans text-sm leading-relaxed">
            <section>
              <h2 className="font-semibold text-white text-base mb-3">1. Acceptance</h2>
              <p>By using PixelClash, you agree to these terms. If you do not agree, do not use the service.</p>
            </section>
            <section>
              <h2 className="font-semibold text-white text-base mb-3">2. Eligibility</h2>
              <p>You must be at least 13 years old to use PixelClash. If you are under 18, you must have parental consent.</p>
            </section>
            <section>
              <h2 className="font-semibold text-white text-base mb-3">3. User Conduct</h2>
              <ul className="list-disc list-inside space-y-1">
                <li>Do not create offensive or inappropriate pixel art</li>
                <li>Do not attempt to cheat, exploit bugs, or manipulate the ranking system</li>
                <li>Do not harass other players</li>
                <li>Do not create multiple accounts to circumvent bans</li>
              </ul>
            </section>
            <section>
              <h2 className="font-semibold text-white text-base mb-3">4. Content</h2>
              <p>You retain ownership of the pixel art you create. By submitting art to PixelClash, you grant us a license to display it on the platform.</p>
            </section>
            <section>
              <h2 className="font-semibold text-white text-base mb-3">5. Virtual Items</h2>
              <p>Purchased cosmetics, battle pass tiers, and other virtual items have no real-world monetary value and are non-refundable except where required by law.</p>
            </section>
            <section>
              <h2 className="font-semibold text-white text-base mb-3">6. Termination</h2>
              <p>We may suspend or terminate accounts that violate these terms. You may delete your account at any time via account settings.</p>
            </section>
            <section>
              <h2 className="font-semibold text-white text-base mb-3">7. Contact</h2>
              <p>Questions? Email <a href="mailto:support@pixelclash.gg" className="text-cyan hover:underline">support@pixelclash.gg</a></p>
            </section>
          </div>
        </div>
      </PageTransition>
    </AppLayout>
  );
}
