import { motion } from "framer-motion";
import { Shield, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export function PrivacyPage() {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <Link to="/" className="mb-4 inline-flex items-center gap-1 text-sm text-text-secondary hover:text-primary-600">
        <ArrowLeft className="size-4" /> Back to Dashboard
      </Link>

      <div className="flex items-center gap-3">
        <Shield className="size-6 text-primary-600" />
        <h1 className="font-heading text-2xl font-bold text-text-primary">Privacy Policy</h1>
      </div>

      <div className="mt-6 space-y-6 rounded-[var(--radius-card)] bg-surface p-6 shadow-sm ring-1 ring-border">
        <section>
          <h2 className="font-heading text-lg font-semibold text-text-primary">Your Data, Your Device</h2>
          <p className="mt-2 text-sm leading-relaxed text-text-secondary">
            CashPulse is a privacy-first application. All your financial data is stored locally on your device
            using IndexedDB (your browser&apos;s built-in database). No data is ever transmitted to any server
            in the free tier.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-lg font-semibold text-text-primary">What We Store</h2>
          <ul className="mt-2 space-y-1 text-sm text-text-secondary">
            <li>Your transactions (amounts, categories, descriptions, dates)</li>
            <li>Your budget categories and limits</li>
            <li>Your app settings (currency, theme, onboarding state)</li>
            <li>Cookie consent preferences</li>
          </ul>
          <p className="mt-2 text-sm text-text-secondary">
            All of this is stored in your browser&apos;s local storage and IndexedDB. None of it leaves your device.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-lg font-semibold text-text-primary">Cookies</h2>
          <p className="mt-2 text-sm leading-relaxed text-text-secondary">
            CashPulse uses only essential localStorage for app functionality (settings persistence, theme
            preference). We do not use tracking cookies, analytics, or any third-party scripts in the free tier.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-lg font-semibold text-text-primary">Your Rights</h2>
          <ul className="mt-2 space-y-1 text-sm text-text-secondary">
            <li><strong>Export:</strong> You can export all your data as CSV or JSON at any time via Settings &gt; Data.</li>
            <li><strong>Delete:</strong> You can delete all your data at any time via Settings &gt; Danger Zone.</li>
            <li><strong>Portability:</strong> Your JSON export contains everything needed to restore your data.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-heading text-lg font-semibold text-text-primary">Pro Tier (Future)</h2>
          <p className="mt-2 text-sm leading-relaxed text-text-secondary">
            If you opt into cloud sync (Pro tier, coming soon), your data will be end-to-end encrypted before
            leaving your device. We will never have access to your financial data. Sync uses Supabase
            for encrypted storage with keys that only you hold.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-lg font-semibold text-text-primary">Contact</h2>
          <p className="mt-2 text-sm text-text-secondary">
            Questions about privacy? This is an open-source project. All data handling can be verified
            in the source code.
          </p>
        </section>

        <p className="text-xs text-text-muted">Last updated: February 2026</p>
      </div>
    </motion.div>
  );
}
