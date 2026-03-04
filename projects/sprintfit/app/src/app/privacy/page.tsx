import { Footer } from "@/components/layout/footer";
import { Zap } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-gray-100 dark:border-gray-800">
        <div className="mx-auto flex h-14 max-w-5xl items-center px-4">
          <Link href="/" className="flex items-center gap-2">
            <Zap className="h-6 w-6 text-emerald-600" />
            <span className="text-lg font-bold">SprintFit</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl flex-1 px-4 py-12">
        <h1 className="mb-8 text-3xl font-bold text-gray-900 dark:text-gray-100">
          Privacy Policy
        </h1>

        <div className="prose prose-gray dark:prose-invert max-w-none space-y-6">
          <p className="text-gray-600 dark:text-gray-400">
            Last updated: February 2026
          </p>

          <section>
            <h2 className="text-xl font-semibold">What We Collect</h2>
            <p>SprintFit collects only the data necessary to provide our service:</p>
            <ul className="list-disc space-y-1 pl-6 text-gray-600 dark:text-gray-400">
              <li>
                <strong>Account information:</strong> Email address, display name, and optional profile photo
              </li>
              <li>
                <strong>Activity data:</strong> Challenge participation, activity logs you submit, and reactions
              </li>
              <li>
                <strong>Usage data:</strong> Only collected with your explicit consent via our cookie banner
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold">How We Use Your Data</h2>
            <ul className="list-disc space-y-1 pl-6 text-gray-600 dark:text-gray-400">
              <li>To provide the SprintFit service (challenges, leaderboards, profiles)</li>
              <li>To send you notifications about your challenges (can be disabled)</li>
              <li>To improve our service (only with analytics consent)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold">Cookies & Storage</h2>
            <p className="text-gray-600 dark:text-gray-400">
              We use essential cookies for authentication and session management. Analytics
              cookies are only set after you give explicit consent via our cookie banner. You
              can change your preferences at any time.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold">Data Sharing</h2>
            <p className="text-gray-600 dark:text-gray-400">
              We do not sell your data. Your activity logs and profile information are shared
              only with other participants in the same challenge, as that is core to how
              SprintFit works. We use Supabase for data storage and Vercel for hosting.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold">Your Rights</h2>
            <p className="text-gray-600 dark:text-gray-400">You have the right to:</p>
            <ul className="list-disc space-y-1 pl-6 text-gray-600 dark:text-gray-400">
              <li>
                <strong>Access your data:</strong> Export all your personal data as JSON from Settings
              </li>
              <li>
                <strong>Delete your data:</strong> Delete your account and all associated data from Settings
              </li>
              <li>
                <strong>Withdraw consent:</strong> Change your cookie preferences at any time
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold">Data Retention</h2>
            <p className="text-gray-600 dark:text-gray-400">
              Your data is retained as long as your account is active. When you delete your
              account, all personal data is permanently removed within 30 days.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold">Contact</h2>
            <p className="text-gray-600 dark:text-gray-400">
              For privacy questions or data requests, contact us at privacy@sprintfit.app.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
