"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  FileText,
  ImageIcon,
  Sparkles,
  Package,
  CreditCard,
  Ban,
  AlertTriangle,
  ChevronDown,
  ArrowLeft,
  ScrollText,
} from "lucide-react";
import { TermsIllustration } from "@/components/illustrations/TermsIllustration";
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

interface TermsSectionProps {
  icon: React.ReactNode;
  title: string;
  number: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

function TermsSection({ icon, title, number, children, defaultOpen = false }: TermsSectionProps) {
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
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-50 text-accent-600 dark:bg-accent-950 dark:text-accent-400">
          {icon}
        </span>
        <span className="flex-1">
          <span className="text-xs font-medium text-accent-500 dark:text-accent-400">{number}</span>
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

export function TermsPageClient() {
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
          className="group inline-flex items-center gap-1.5 text-sm text-gray-500 transition-colors hover:text-accent-600 dark:text-gray-400 dark:hover:text-accent-400"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
          Back to {APP_NAME}
        </Link>
      </motion.div>

      {/* Hero */}
      <motion.div
        variants={fadeUp}
        transition={{ duration: 0.4 }}
        className="mt-6 overflow-hidden rounded-2xl bg-gradient-to-br from-accent-50 via-white to-brand-50 p-6 sm:p-8 dark:from-accent-950/40 dark:via-gray-900 dark:to-brand-950/40"
      >
        <div className="flex flex-col items-center gap-6 sm:flex-row">
          <TermsIllustration className="h-32 w-40 shrink-0 sm:h-36 sm:w-44" />
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-accent-100 px-3 py-1 text-xs font-medium text-accent-700 dark:bg-accent-900/50 dark:text-accent-300">
              <ScrollText className="h-3 w-3" />
              Agreement
            </div>
            <h1 className="mt-3 text-2xl font-bold text-gray-900 dark:text-gray-100 sm:text-3xl">
              Terms of Service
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
        className="mt-6 rounded-xl border border-accent-100 bg-accent-50/50 p-5 dark:border-accent-800 dark:bg-accent-950/30"
      >
        <h2 className="flex items-center gap-2 text-sm font-semibold text-accent-800 dark:text-accent-300">
          <FileText className="h-4 w-4" />
          The Short Version
        </h2>
        <ul className="mt-3 space-y-2 text-sm text-accent-700 dark:text-accent-300">
          <li className="flex items-start gap-2">
            <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent-200 text-[10px] font-bold text-accent-700">1</span>
            You keep ownership of your uploaded images and designs.
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent-200 text-[10px] font-bold text-accent-700">2</span>
            Products are printed and shipped by Printify &mdash; we facilitate, not manufacture.
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent-200 text-[10px] font-bold text-accent-700">3</span>
            Don&apos;t use our platform for illegal, hateful, or infringing content.
          </li>
        </ul>
      </motion.div>

      {/* Sections */}
      <div className="mt-8 space-y-3">
        <TermsSection
          icon={<FileText className="h-4 w-4" />}
          title="Service Description"
          number="01"
          defaultOpen
        >
          <p>
            {APP_NAME} is a platform that allows you to create custom merchandise using AI-powered
            design tools and order products printed on demand. Products are fulfilled by third-party
            print providers via the Printify network.
          </p>
        </TermsSection>

        <TermsSection
          icon={<ImageIcon className="h-4 w-4" />}
          title="User Content"
          number="02"
        >
          <p>
            You retain ownership of images you upload. By uploading content, you confirm you have
            the right to use it and grant us permission to process it for design creation and
            product printing.
          </p>
          <p className="mt-2">
            Do not upload content that infringes copyrights, trademarks, or
            contains illegal material.
          </p>
        </TermsSection>

        <TermsSection
          icon={<Sparkles className="h-4 w-4" />}
          title="AI-Generated Content"
          number="03"
        >
          <p>
            Designs generated by our AI tools are created for your personal or commercial use.
            We do not claim ownership of AI-generated designs.
          </p>
          <div className="mt-3 rounded-lg border border-amber-100 bg-amber-50 p-3 dark:border-amber-800 dark:bg-amber-950/30">
            <p className="flex items-start gap-2 text-xs text-amber-800 dark:text-amber-300">
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              AI outputs may occasionally resemble existing works. You are responsible for ensuring
              your designs do not infringe on others&apos; intellectual property.
            </p>
          </div>
        </TermsSection>

        <TermsSection
          icon={<Package className="h-4 w-4" />}
          title="Orders & Fulfillment"
          number="04"
        >
          <p>
            Orders are fulfilled by third-party print providers. Shipping times, product quality,
            and returns are subject to the print provider&apos;s policies. We facilitate the order
            but are not the manufacturer.
          </p>
        </TermsSection>

        <TermsSection
          icon={<CreditCard className="h-4 w-4" />}
          title="Payments"
          number="05"
        >
          <p>
            Payments are processed securely via Stripe. Prices include the product cost and our
            service fee. Tax is calculated at checkout. All sales are final unless there is a
            defect in the product.
          </p>
        </TermsSection>

        <TermsSection
          icon={<Ban className="h-4 w-4" />}
          title="Prohibited Use"
          number="06"
        >
          <p>You may not use {APP_NAME} to:</p>
          <ul className="mt-3 space-y-2">
            {[
              "Create products with hateful, threatening, or illegal content",
              "Infringe on copyrights, trademarks, or other intellectual property",
              "Abuse AI generation features (excessive requests, prompt injection)",
              "Resell AI-generated designs as stock art without adding value",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-red-400" />
                {item}
              </li>
            ))}
          </ul>
        </TermsSection>

        <TermsSection
          icon={<AlertTriangle className="h-4 w-4" />}
          title="Limitation of Liability"
          number="07"
        >
          <p>
            {APP_NAME} is provided &ldquo;as is.&rdquo; We are not liable for print quality issues,
            shipping delays, or product defects, which are the responsibility of the fulfillment
            provider. We are not liable for any AI-generated content that may be inappropriate
            or infringe on third-party rights.
          </p>
        </TermsSection>
      </div>

      {/* Footer links */}
      <motion.div
        variants={fadeUp}
        transition={{ duration: 0.4 }}
        className="mt-8 flex flex-col items-center gap-3 border-t border-gray-100 pt-6 dark:border-gray-800 sm:flex-row sm:justify-between"
      >
        <Link
          href="/privacy"
          className="text-sm font-medium text-accent-600 transition-colors hover:text-accent-700"
        >
          Read our Privacy Policy
        </Link>
        <Link
          href={ROUTES.settings}
          className="text-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
        >
          Manage your account in Settings
        </Link>
      </motion.div>
    </motion.div>
  );
}
