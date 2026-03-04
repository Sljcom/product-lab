"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  HelpCircle,
  Truck,
  Clock,
  CreditCard,
  Palette,
  RefreshCw,
  Shield,
  Printer,
  Globe,
} from "lucide-react";
import clsx from "clsx";
import type { LucideIcon } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
  icon: LucideIcon;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    question: "How much do products cost?",
    answer:
      "Prices vary by product type — mugs start around $12, t-shirts from $18, hoodies from $35, and stickers from $4. You'll see the exact price on each product page. There are no hidden fees, and AI design tools are free to use.",
    icon: CreditCard,
  },
  {
    question: "How long does shipping take?",
    answer:
      "Most orders ship within 2–5 business days for production, plus 3–7 business days for delivery (US). International orders typically arrive in 7–14 business days. Orders over $50 ship free within the US.",
    icon: Truck,
  },
  {
    question: "Do I need design skills to use the AI tools?",
    answer:
      "Not at all! Just describe what you want in plain English — like \"a galaxy cat wearing sunglasses\" — and our AI generates 4 design options for you. You can also upload any photo and apply artistic styles like cartoon, pop art, or watercolor with one click.",
    icon: Palette,
  },
  {
    question: "What's the quality of the products?",
    answer:
      "We use premium print-on-demand partners with industry-leading print quality. All garments are from trusted brands (Bella+Canvas, Gildan, etc.). Prints are durable, vibrant, and machine washable. Each product is made to order specifically for you.",
    icon: Printer,
  },
  {
    question: "Is there a minimum order quantity?",
    answer:
      "No minimums! You can order a single sticker or one t-shirt. We also support bulk orders if you need 10+ units for events, teams, or gifts — just add the quantity you need at checkout.",
    icon: Clock,
  },
  {
    question: "Can I return or exchange a product?",
    answer:
      "Since every product is custom-made just for you, we can't accept returns for change of mind. However, if there's a print defect, wrong item, or shipping damage, we'll replace it or refund you — no questions asked. Contact us within 30 days of delivery.",
    icon: RefreshCw,
  },
  {
    question: "Is my data safe?",
    answer:
      "Absolutely. Payments are processed securely through Stripe (we never see your card details). Your uploaded images are stored securely and never shared. You can export or delete all your data at any time from Settings. We comply with GDPR.",
    icon: Shield,
  },
  {
    question: "Do you ship internationally?",
    answer:
      "Yes! We ship to 50+ countries worldwide. International shipping costs and delivery times vary by destination. You'll see the exact shipping cost before checkout.",
    icon: Globe,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: {
    transition: { staggerChildren: 0.06 },
  },
};

interface AccordionItemProps {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}

function AccordionItem({ item, isOpen, onToggle }: AccordionItemProps) {
  const Icon = item.icon;

  return (
    <motion.div
      variants={fadeUp}
      transition={{ duration: 0.35 }}
      className={clsx(
        "overflow-hidden rounded-xl border transition-colors",
        isOpen
          ? "border-brand-200 bg-brand-50/30 dark:border-brand-800 dark:bg-brand-950/20"
          : "border-gray-200 bg-white hover:border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-gray-600"
      )}
    >
      <button
        onClick={onToggle}
        className="flex w-full items-center gap-3 px-5 py-4 text-left"
        aria-expanded={isOpen}
      >
        <div
          className={clsx(
            "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors",
            isOpen
              ? "bg-brand-100 text-brand-600 dark:bg-brand-900/50 dark:text-brand-400"
              : "bg-gray-100 text-gray-400 dark:bg-gray-700 dark:text-gray-500"
          )}
        >
          <Icon className="h-4 w-4" />
        </div>
        <span
          className={clsx(
            "flex-1 text-sm font-semibold transition-colors",
            isOpen
              ? "text-brand-900 dark:text-brand-100"
              : "text-gray-900 dark:text-gray-100"
          )}
        >
          {item.question}
        </span>
        <ChevronDown
          className={clsx(
            "h-4 w-4 shrink-0 text-gray-400 transition-transform duration-200",
            isOpen && "rotate-180"
          )}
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
            <p className="px-5 pb-4 pl-16 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = useCallback((index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  }, []);

  // Split into two columns
  const leftItems = FAQ_ITEMS.filter((_, i) => i % 2 === 0);
  const rightItems = FAQ_ITEMS.filter((_, i) => i % 2 === 1);

  return (
    <section className="border-t border-gray-100 bg-gray-50 py-16 dark:border-gray-800 dark:bg-gray-900 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-brand-100 dark:bg-brand-900/50">
            <HelpCircle className="h-6 w-6 text-brand-600 dark:text-brand-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-gray-500 dark:text-gray-400">
            Everything you need to know before you start creating
          </p>
        </motion.div>

        {/* Two-column FAQ grid */}
        <div className="mt-12 grid grid-cols-1 gap-3 lg:grid-cols-2 lg:gap-4">
          {/* Left column */}
          <motion.div
            className="flex flex-col gap-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
          >
            {leftItems.map((item) => {
              const realIndex = FAQ_ITEMS.indexOf(item);
              return (
                <AccordionItem
                  key={realIndex}
                  item={item}
                  isOpen={openIndex === realIndex}
                  onToggle={() => handleToggle(realIndex)}
                />
              );
            })}
          </motion.div>

          {/* Right column */}
          <motion.div
            className="flex flex-col gap-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
          >
            {rightItems.map((item) => {
              const realIndex = FAQ_ITEMS.indexOf(item);
              return (
                <AccordionItem
                  key={realIndex}
                  item={item}
                  isOpen={openIndex === realIndex}
                  onToggle={() => handleToggle(realIndex)}
                />
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
