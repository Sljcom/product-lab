import { Link } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageTransition } from "@/components/layout/PageTransition";
import { Logo } from "@/components/icons/Logo";

export function PrivacyPage() {
  return (
    <AppLayout>
      <PageTransition>
        <div className="max-w-3xl mx-auto px-4 py-12">
          <Link to="/" className="inline-block mb-8">
            <Logo variant="full" size="sm" />
          </Link>
          <h1 className="font-pixel text-xl text-white mb-2">Privacy Policy</h1>
          <p className="text-fog text-sm font-sans mb-8">Last updated: February 2026</p>
          <div className="space-y-8 text-ash font-sans text-sm leading-relaxed">
            <section>
              <h2 className="font-semibold text-white text-base mb-3">1. What We Collect</h2>
              <p>We collect information you provide when you create an account (email, display name), and data generated through your use of PixelClash (pixel art, match history, votes, rank points, XP).</p>
              <p className="mt-2">We do not sell your personal data to third parties.</p>
            </section>
            <section>
              <h2 className="font-semibold text-white text-base mb-3">2. How We Use Your Data</h2>
              <ul className="list-disc list-inside space-y-1">
                <li>To provide and improve the PixelClash service</li>
                <li>To authenticate you and secure your account</li>
                <li>To display your profile, rank, and artwork to other players</li>
                <li>To send transactional emails (password reset, account updates)</li>
              </ul>
            </section>
            <section>
              <h2 className="font-semibold text-white text-base mb-3">3. Cookies</h2>
              <p>We use essential cookies for authentication. With your consent, we may use analytics cookies. You can control cookies via the consent banner.</p>
            </section>
            <section>
              <h2 className="font-semibold text-white text-base mb-3">4. Your Rights (GDPR)</h2>
              <p>EU/EEA users have the right to access, correct, delete, and export their data. Contact us at privacy@pixelclash.gg to exercise these rights.</p>
            </section>
            <section>
              <h2 className="font-semibold text-white text-base mb-3">5. Data Retention</h2>
              <p>Account data is retained while your account is active. On deletion, personal data is purged within 30 days.</p>
            </section>
            <section>
              <h2 className="font-semibold text-white text-base mb-3">6. Contact</h2>
              <p>Questions? Email <a href="mailto:privacy@pixelclash.gg" className="text-cyan hover:underline">privacy@pixelclash.gg</a></p>
            </section>
          </div>
        </div>
      </PageTransition>
    </AppLayout>
  );
}
