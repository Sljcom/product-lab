"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Shield,
  Eye,
  Cookie,
  Users,
  Scale,
  Clock,
  Lock,
  Mail,
  ChevronDown,
  FileText,
  ArrowLeft,
} from "lucide-react";
import { PrivacyIllustration } from "@/components/illustrations/PrivacyIllustration";
import { APP_NAME, ROUTES } from "@/lib/constants";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: {
    transition: { staggerChildren: 0.06 },
  },
};

interface PolicySectionProps {
  icon: React.ReactNode;
  title: string;
  number: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

function PolicySection({ icon, title, number, children, defaultOpen = false }: PolicySectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <motion.div
      variants={fadeUp}
      transition={{ duration: 0.4 }}
      className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-gray-700 dark:bg-gray-800"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center gap-3 px-5 py-4 text-left"
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-400">
          {icon}
        </span>
        <span className="flex-1">
          <span className="text-xs font-medium text-brand-500 dark:text-brand-400">{number}</span>
          <span className="ml-2 text-sm font-semibold text-gray-900 dark:text-gray-100">{title}</span>
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-gray-400 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="border-t border-gray-100 px-5 pb-5 pt-4 text-sm leading-relaxed text-gray-600 dark:border-gray-700 dark:text-gray-400">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function PrivacyPageClient() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={stagger}
      className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8"
    >
      {/* Breadcrumb */}
      <motion.div variants={fadeUp} transition={{ duration: 0.3 }}>
        <Link
          href={ROUTES.home}
          className="group inline-flex items-center gap-1.5 text-sm text-gray-500 transition-colors hover:text-brand-600 dark:text-gray-400 dark:hover:text-brand-400"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
          Back to {APP_NAME}
        </Link>
      </motion.div>

      {/* Hero */}
      <motion.div
        variants={fadeUp}
        transition={{ duration: 0.4 }}
        className="mt-6 overflow-hidden rounded-2xl bg-gradient-to-br from-brand-50 via-white to-accent-50 p-6 sm:p-8 dark:from-brand-950/40 dark:via-gray-900 dark:to-accent-950/40"
      >
        <div className="flex flex-col items-center gap-6 sm:flex-row">
          <PrivacyIllustration className="h-32 w-40 shrink-0 sm:h-36 sm:w-44" />
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-100 px-3 py-1 text-xs font-medium text-brand-700 dark:bg-brand-900/50 dark:text-brand-300">
              <Shield className="h-3 w-3" />
              Your Privacy Matters
            </div>
            <h1 className="mt-3 text-2xl font-bold text-gray-900 dark:text-gray-100 sm:text-3xl">
              Privacy Policy
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Last updated: February 2026
            </p>
          </div>
        </div>
      </motion.div>

      {/* Quick summary */}
      <motion.div
        variants={fadeUp}
        transition={{ duration: 0.4 }}
        className="mt-6 rounded-xl border border-brand-100 bg-brand-50/50 p-5 dark:border-brand-800 dark:bg-brand-950/30"
      >
        <h2 className="flex items-center gap-2 text-sm font-semibold text-brand-800 dark:text-brand-300">
          <FileText className="h-4 w-4" />
          The Short Version
        </h2>
        <ul className="mt-3 space-y-2 text-sm text-brand-700 dark:text-brand-300">
          <li className="flex items-start gap-2">
            <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand-200 text-[10px] font-bold text-brand-700">1</span>
            We collect only what&apos;s needed to process your orders and generate designs.
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand-200 text-[10px] font-bold text-brand-700">2</span>
            We never sell your data. No tracking without your consent.
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand-200 text-[10px] font-bold text-brand-700">3</span>
            You can export or delete all your data at any time.
          </li>
        </ul>
      </motion.div>

      {/* Sections */}
      <div className="mt-8 space-y-3">
        <PolicySection
          icon={<Eye className="h-4 w-4" />}
          title="What We Collect"
          number="01"
          defaultOpen
        >
          <p>We collect only the data necessary to provide our service:</p>
          <ul className="mt-3 space-y-2">
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
              <span><strong className="text-gray-800 dark:text-gray-200">Account data:</strong> Email address and password hash (if you create an account)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
              <span><strong className="text-gray-800 dark:text-gray-200">Order data:</strong> Shipping address, order contents, and payment status</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
              <span><strong className="text-gray-800 dark:text-gray-200">Design data:</strong> Images you upload and AI-generated designs</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
              <span><strong className="text-gray-800 dark:text-gray-200">Usage data:</strong> AI feature usage counts (for rate limiting)</span>
            </li>
          </ul>
          <p className="mt-3">
            We do <strong className="text-gray-800 dark:text-gray-200">not</strong> collect browsing behavior, device fingerprints,
            or sell your data to third parties.
          </p>
        </PolicySection>

        <PolicySection
          icon={<Shield className="h-4 w-4" />}
          title="How We Use Your Data"
          number="02"
        >
          <ul className="space-y-2">
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
              Process and fulfill your orders
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
              Generate and store your custom designs
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
              Send order confirmation and shipping update emails
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
              Enforce AI usage rate limits
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
              Improve our service (aggregated, non-personal analytics only after consent)
            </li>
          </ul>
        </PolicySection>

        <PolicySection
          icon={<Cookie className="h-4 w-4" />}
          title="Cookies & Storage"
          number="03"
        >
          <p>We use the following types of cookies and browser storage:</p>
          <div className="mt-3 space-y-3">
            <div className="rounded-lg bg-gray-50 p-3 dark:bg-gray-700/50">
              <p className="text-xs font-semibold text-gray-800 dark:text-gray-200">Essential (always active)</p>
              <p className="mt-1 text-xs text-gray-500">Authentication tokens, session data, CSRF protection</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-3 dark:bg-gray-700/50">
              <p className="text-xs font-semibold text-gray-800 dark:text-gray-200">Functional</p>
              <p className="mt-1 text-xs text-gray-500">Shopping cart contents (stored in localStorage) &mdash; essential to the service</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-3 dark:bg-gray-700/50">
              <p className="text-xs font-semibold text-gray-800 dark:text-gray-200">Analytics (opt-in only)</p>
              <p className="mt-1 text-xs text-gray-500">Only loaded after you consent via our cookie banner</p>
            </div>
          </div>
          <p className="mt-3">
            You can manage your cookie preferences at any time via the cookie consent banner
            or in <Link href={ROUTES.settings} className="font-medium text-brand-600 hover:underline">Settings</Link>.
          </p>
        </PolicySection>

        <PolicySection
          icon={<Users className="h-4 w-4" />}
          title="Third Parties"
          number="04"
        >
          <p>We share data only with services required to operate:</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {[
              { name: "Stripe", desc: "Payment processing (PCI-compliant). We never see your full card number." },
              { name: "Printify", desc: "Order fulfillment (receives shipping address and product specifications)" },
              { name: "Supabase", desc: "Database and file storage (hosted in the US/EU)" },
              { name: "Replicate", desc: "AI image generation (processes uploaded images for style transfer)" },
            ].map((service) => (
              <div key={service.name} className="rounded-lg border border-gray-100 bg-gray-50 p-3 dark:border-gray-700 dark:bg-gray-700/50">
                <p className="text-xs font-semibold text-gray-800 dark:text-gray-200">{service.name}</p>
                <p className="mt-1 text-xs text-gray-500">{service.desc}</p>
              </div>
            ))}
          </div>
          <p className="mt-3">We do not sell, rent, or trade your personal data.</p>
        </PolicySection>

        <PolicySection
          icon={<Scale className="h-4 w-4" />}
          title="Your Rights"
          number="05"
        >
          <p>Under GDPR and similar regulations, you have the right to:</p>
          <ul className="mt-3 space-y-2">
            {[
              { right: "Access", desc: "Request a copy of all your data (available via Account Settings \u2192 Export Data)" },
              { right: "Deletion", desc: "Delete your account and all associated data (available via Account Settings \u2192 Delete Account)" },
              { right: "Portability", desc: "Export your data in JSON format" },
              { right: "Rectification", desc: "Update your account information at any time" },
              { right: "Withdraw consent", desc: "Change your cookie preferences at any time" },
            ].map((item) => (
              <li key={item.right} className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
                <span><strong className="text-gray-800 dark:text-gray-200">{item.right}:</strong> {item.desc}</span>
              </li>
            ))}
          </ul>
        </PolicySection>

        <PolicySection
          icon={<Clock className="h-4 w-4" />}
          title="Data Retention"
          number="06"
        >
          <div className="space-y-2">
            {[
              { data: "Account data", retention: "Until you delete your account" },
              { data: "Order data", retention: "3 years (business and tax records)" },
              { data: "Uploaded images", retention: "Until you delete your account or associated design" },
              { data: "AI usage logs", retention: "30 days" },
            ].map((row) => (
              <div key={row.data} className="flex items-center justify-between rounded-lg bg-gray-50 px-3 py-2 dark:bg-gray-700/50">
                <span className="text-xs font-medium text-gray-800 dark:text-gray-200">{row.data}</span>
                <span className="text-xs text-gray-500">{row.retention}</span>
              </div>
            ))}
          </div>
        </PolicySection>

        <PolicySection
          icon={<Lock className="h-4 w-4" />}
          title="Security"
          number="07"
        >
          <p>
            We protect your data with HTTPS encryption in transit, encrypted database storage,
            and secure authentication via Supabase. API keys and secrets are stored as environment
            variables and never exposed to the client.
          </p>
        </PolicySection>

        <PolicySection
          icon={<Mail className="h-4 w-4" />}
          title="Contact"
          number="08"
        >
          <p>
            For privacy questions or data requests, contact us at{" "}
            <a
              href="mailto:privacy@mymerchmaker.com"
              className="font-medium text-brand-600 hover:underline"
            >
              privacy@mymerchmaker.com
            </a>.
          </p>
        </PolicySection>
      </div>

      {/* Footer links */}
      <motion.div
        variants={fadeUp}
        transition={{ duration: 0.4 }}
        className="mt-8 flex flex-col items-center gap-3 border-t border-gray-100 pt-6 dark:border-gray-800 sm:flex-row sm:justify-between"
      >
        <Link
          href={ROUTES.settings}
          className="text-sm font-medium text-brand-600 transition-colors hover:text-brand-700"
        >
          Manage your data in Settings
        </Link>
        <Link
          href="/terms"
          className="text-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
        >
          Read our Terms of Service
        </Link>
      </motion.div>
    </motion.div>
  );
}
