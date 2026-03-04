import { motion } from "framer-motion";
import { Shield } from "lucide-react";
import { Link } from "react-router-dom";

export function PrivacyPage() {
  return (
    <motion.div
      className="mx-auto max-w-2xl py-8 px-4"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center gap-3 mb-8">
        <Shield className="h-6 w-6 text-amber" strokeWidth={1.5} />
        <h1 className="font-heading text-2xl font-bold text-ivory">Privacy Policy</h1>
      </div>

      <p className="text-sm text-graphite mb-6">Last updated: January 15, 2026</p>

      <div className="prose prose-sm prose-invert max-w-none space-y-6">
        <section>
          <h2 className="font-heading text-lg font-semibold text-ivory">What We Collect</h2>
          <p className="text-sm text-ash leading-relaxed">
            CollectKit collects only the data necessary to provide our service:
          </p>
          <ul className="list-disc pl-5 text-sm text-ash space-y-1">
            <li>Email address and password (for authentication)</li>
            <li>Username and profile information you provide</li>
            <li>Collection items you add (names, descriptions, values, photos)</li>
            <li>Wishlist items and trade interests</li>
          </ul>
        </section>

        <section>
          <h2 className="font-heading text-lg font-semibold text-ivory">How We Use Your Data</h2>
          <ul className="list-disc pl-5 text-sm text-ash space-y-1">
            <li>To provide and improve the CollectKit service</li>
            <li>To display your public profile (if enabled)</li>
            <li>To match trade interests between users</li>
            <li>To send service-related notifications</li>
          </ul>
          <p className="text-sm text-ash leading-relaxed mt-2">
            We do <strong className="text-ivory">not</strong> sell your data to third parties.
            We do <strong className="text-ivory">not</strong> use your data for advertising.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-lg font-semibold text-ivory">Cookies & Storage</h2>
          <p className="text-sm text-ash leading-relaxed">
            We use essential cookies for authentication and session management.
            Analytics cookies are only set after you give explicit consent via our cookie banner.
            You can change your cookie preferences at any time in{" "}
            <Link to="/settings" className="text-amber hover:underline">Settings</Link>.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-lg font-semibold text-ivory">Your Rights</h2>
          <ul className="list-disc pl-5 text-sm text-ash space-y-1">
            <li><strong className="text-ivory">Access:</strong> View all your data in your dashboard</li>
            <li><strong className="text-ivory">Export:</strong> Download all your data as JSON from Settings</li>
            <li><strong className="text-ivory">Delete:</strong> Permanently delete your account and all data from Settings</li>
            <li><strong className="text-ivory">Correct:</strong> Edit your profile and collection data at any time</li>
            <li><strong className="text-ivory">Withdraw consent:</strong> Reset cookie preferences in Settings</li>
          </ul>
        </section>

        <section>
          <h2 className="font-heading text-lg font-semibold text-ivory">Data Storage & Security</h2>
          <p className="text-sm text-ash leading-relaxed">
            Your data is stored securely using Supabase (PostgreSQL) with row-level security policies.
            All communication is encrypted via HTTPS. Photos are stored in Supabase Storage with
            access controls.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-lg font-semibold text-ivory">Data Retention</h2>
          <p className="text-sm text-ash leading-relaxed">
            Your data is retained as long as your account is active. When you delete your account,
            all data is permanently removed within 30 days.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-lg font-semibold text-ivory">Age Requirement</h2>
          <p className="text-sm text-ash leading-relaxed">
            CollectKit is intended for users aged 13 and older. We do not knowingly collect
            data from children under 13.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-lg font-semibold text-ivory">Contact</h2>
          <p className="text-sm text-ash leading-relaxed">
            For privacy questions, contact us at privacy@collectkit.io.
          </p>
        </section>
      </div>
    </motion.div>
  );
}
