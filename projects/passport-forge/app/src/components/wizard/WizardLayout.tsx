"use client";

import { motion, AnimatePresence } from "framer-motion";
import ProgressBar from "@/components/ui/ProgressBar";

const STEPS = [
  "Category",
  "Basic Info",
  "Materials",
  "Origin",
  "Care & Sustainability",
  "Review",
];

interface WizardLayoutProps {
  step: number;
  children: React.ReactNode;
}

function WizardLayout({ step, children }: WizardLayoutProps) {
  return (
    <div className="max-w-2xl mx-auto">
      {/* Step indicator */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm font-medium text-charcoal">
            Step {step + 1} of {STEPS.length}
          </p>
          <p className="text-sm text-slate">{STEPS[step]}</p>
        </div>
        <ProgressBar value={step + 1} max={STEPS.length} />
        <div className="flex justify-between mt-2">
          {STEPS.map((label, i) => (
            <div
              key={label}
              className={`text-[10px] ${i <= step ? "text-forge-blue font-medium" : "text-slate"}`}
            >
              {i === 0 || i === STEPS.length - 1 ? label : ""}
            </div>
          ))}
        </div>
      </div>

      {/* Step content with animation */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default WizardLayout;
