import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield } from "lucide-react";

function PrivacyPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-2xl px-4 py-12"
    >
      <div className="mb-8 flex items-center gap-3">
        <Shield className="size-8 text-primary dark:text-[#2DD4A8]" />
        <h1 className="font-heading text-3xl font-bold text-text-primary dark:text-[#EDEDEF]">
          Privacy Policy
        </h1>
      </div>

      <div className="space-y-6 text-text-secondary dark:text-[#9CA3AF]">
        <section>
          <h2 className="mb-2 font-heading text-lg font-semibold text-text-primary dark:text-[#EDEDEF]">
            The Short Version
          </h2>
          <p>
            FocusDrift collects <strong className="text-text-primary dark:text-[#EDEDEF]">zero data</strong>.
            No analytics, no tracking, no cookies, no accounts. Everything stays in your browser.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-heading text-lg font-semibold text-text-primary dark:text-[#EDEDEF]">
            What We Store
          </h2>
          <ul className="list-inside list-disc space-y-1">
            <li>Your saved sound mixes (in your browser&apos;s localStorage)</li>
            <li>Your focus stats and Pomodoro session history</li>
            <li>Your favorite sounds</li>
            <li>Your theme preference (light/dark)</li>
            <li>Your last active mix (so you can pick up where you left off)</li>
          </ul>
          <p className="mt-2">
            All of this data lives <strong className="text-text-primary dark:text-[#EDEDEF]">entirely in your browser</strong>.
            We never see it, collect it, or transmit it anywhere.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-heading text-lg font-semibold text-text-primary dark:text-[#EDEDEF]">
            Cookies
          </h2>
          <p>
            FocusDrift does not use cookies. There is no cookie consent banner because there are no cookies.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-heading text-lg font-semibold text-text-primary dark:text-[#EDEDEF]">
            Third-Party Services
          </h2>
          <p>
            FocusDrift does not use any third-party analytics, advertising, or tracking services.
            No data is shared with anyone.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-heading text-lg font-semibold text-text-primary dark:text-[#EDEDEF]">
            Audio Files
          </h2>
          <p>
            Sound files are loaded from this website&apos;s server (or from your browser&apos;s cache
            after the first load). No external audio services are used.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-heading text-lg font-semibold text-text-primary dark:text-[#EDEDEF]">
            Your Data Rights
          </h2>
          <p>
            Your saved mixes, focus stats, and preferences are stored entirely in your browser&apos;s
            localStorage. You can export, import, or delete all your data at any time from the{" "}
            <Link to="/data" className="font-semibold text-primary underline transition-colors hover:text-primary-hover dark:text-[#2DD4A8] dark:hover:text-[#25B890]">
              Data Management
            </Link>{" "}
            page.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-heading text-lg font-semibold text-text-primary dark:text-[#EDEDEF]">
            Changes
          </h2>
          <p>
            If we ever add features that collect data (like community sound recipes or user accounts),
            we&apos;ll update this policy and add appropriate consent mechanisms before collecting anything.
          </p>
        </section>

        <p className="pt-4 text-sm text-text-muted dark:text-[#9CA3AF]">Last updated: February 2026</p>
      </div>
    </motion.div>
  );
}

export default PrivacyPage;
