"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "Do you store my source code?",
    answer:
      "No. CodeRadar clones your repo temporarily for analysis, then deletes it immediately. We only store the scan results (scores and findings) — never your actual code.",
  },
  {
    question: "What access does CodeRadar need to my GitHub?",
    answer:
      "We request read-only access to your repository contents. We cannot modify, delete, or share your code. You can revoke access anytime from your GitHub settings.",
  },
  {
    question: "What languages do you support?",
    answer:
      "Currently JavaScript and TypeScript (the most popular languages for web apps and vibe coding tools). Python, Go, and more are on the roadmap.",
  },
  {
    question: "How is the Ship Confidence Score calculated?",
    answer:
      "The score is a weighted average of four categories: Security (35%), Dependencies (25%), Maintainability (25%), and Test Coverage (15%). Each category is scored 0-100 based on automated analysis tools.",
  },
  {
    question: "Can I use CodeRadar for my agency's client projects?",
    answer:
      "Absolutely! The Team plan lets you manage unlimited repos and share reports with clients. Many agencies use CodeRadar to demonstrate code quality to non-technical stakeholders.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Yes. All data is encrypted in transit (HTTPS) and at rest. We use Supabase with Row-Level Security, ensuring each user can only see their own data. We never access your repos outside of scheduled scans.",
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-3 text-base text-text-secondary">
            Everything you need to know about CodeRadar.
          </p>
        </div>

        <div className="mt-12 space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className="rounded-xl border border-surface-border bg-surface-card"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full items-center justify-between px-5 py-4 text-left"
                >
                  <span className="text-sm font-medium text-text-primary">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={18}
                    className={cn(
                      "shrink-0 text-text-muted transition-transform duration-200",
                      isOpen && "rotate-180",
                    )}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-surface-border-subtle px-5 pb-4 pt-3">
                    <p className="text-sm leading-relaxed text-text-secondary">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
