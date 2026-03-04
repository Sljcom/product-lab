import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";

function PrivacyPage() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy — SoundShelf</title>
      </Helmet>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mx-auto max-w-2xl px-4 py-12"
      >
        <h1 className="font-display text-3xl font-bold text-white mb-2">Privacy Policy</h1>
        <p className="text-sm text-slate-500 mb-10">Last updated: February 2026</p>

        <div className="prose prose-invert prose-slate max-w-none space-y-8 text-slate-300">
          <section>
            <h2 className="font-display text-xl font-semibold text-white mb-3">What we collect</h2>
            <ul className="space-y-1.5 text-sm text-slate-400 list-disc list-inside">
              <li><strong className="text-slate-300">Account data:</strong> email address and chosen username when you sign up.</li>
              <li><strong className="text-slate-300">Shelf data:</strong> the mixes you save (sound IDs and volume levels), shelf names, and visibility settings.</li>
              <li><strong className="text-slate-300">Usage data:</strong> play counts on public shelves (anonymous aggregate, not tied to user identity).</li>
              <li><strong className="text-slate-300">Payment data:</strong> handled entirely by Stripe. We never see or store your card details.</li>
            </ul>
            <p className="text-sm text-slate-500 mt-3">
              We do not collect browsing behavior, IP addresses, device fingerprints, or any data beyond what is strictly needed to run the service.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-white mb-3">Cookies and local storage</h2>
            <p className="text-sm text-slate-400">
              SoundShelf uses one essential cookie for authentication (Supabase session token). This is strictly necessary for logging in and cannot be disabled without breaking the login feature.
            </p>
            <p className="text-sm text-slate-400 mt-2">
              We do not use analytics cookies, advertising cookies, or tracking pixels. We do not use any third-party analytics services (Google Analytics, Mixpanel, etc.).
            </p>
            <p className="text-sm text-slate-400 mt-2">
              Your cookie consent preference is stored in localStorage so we remember your choice.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-white mb-3">How we use your data</h2>
            <ul className="space-y-1.5 text-sm text-slate-400 list-disc list-inside">
              <li>To authenticate you and keep you logged in.</li>
              <li>To save and retrieve your shelves.</li>
              <li>To process subscription payments via Stripe.</li>
              <li>To display your display name on public shelves you choose to share.</li>
            </ul>
            <p className="text-sm text-slate-500 mt-3">
              We never sell your data, share it with advertisers, or use it for any purpose beyond running SoundShelf.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-white mb-3">Your rights (GDPR)</h2>
            <p className="text-sm text-slate-400 mb-2">You have the right to:</p>
            <ul className="space-y-1.5 text-sm text-slate-400 list-disc list-inside">
              <li><strong className="text-slate-300">Access:</strong> request a copy of all data we hold on you.</li>
              <li><strong className="text-slate-300">Export:</strong> download your shelves and account data as JSON from your dashboard.</li>
              <li><strong className="text-slate-300">Delete:</strong> permanently delete your account and all associated data from your account settings. Data is purged within 30 days.</li>
              <li><strong className="text-slate-300">Correct:</strong> update your display name or email in account settings.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-white mb-3">Data retention</h2>
            <p className="text-sm text-slate-400">
              We retain your account data for as long as your account is active. If you delete your account, all personal data (email, shelves, profiles) is permanently deleted within 30 days. Anonymous aggregate data (total play counts) may be retained indefinitely as it cannot be linked to you.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-white mb-3">Third-party services</h2>
            <ul className="space-y-1.5 text-sm text-slate-400 list-disc list-inside">
              <li><strong className="text-slate-300">Supabase:</strong> database and authentication (EU/US data centers).</li>
              <li><strong className="text-slate-300">Stripe:</strong> payment processing (PCI DSS Level 1 compliant).</li>
              <li><strong className="text-slate-300">Vercel / Cloudflare:</strong> hosting and CDN.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-white mb-3">Contact</h2>
            <p className="text-sm text-slate-400">
              Questions about this policy or data requests: contact us at privacy@soundshelf.app
            </p>
          </section>
        </div>
      </motion.div>
    </>
  );
}

export default PrivacyPage;
