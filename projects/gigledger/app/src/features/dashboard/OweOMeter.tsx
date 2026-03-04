"use client";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { formatCurrency } from "@/lib/tax-calc";
import { getQuarterlyDueDates, getCurrentQuarter } from "@/lib/irs-rates";
import { ExternalLink } from "lucide-react";

interface OweOMeterProps {
  estimatedOwed: number;
  quarterlyTarget: number; // typically estimatedOwed / 4
  taxYear: number;
}

export function OweOMeter({ estimatedOwed, quarterlyTarget, taxYear }: OweOMeterProps) {
  const currentQ = getCurrentQuarter();
  const dueDates = getQuarterlyDueDates(taxYear);
  const dueDate = dueDates[currentQ];
  const today = new Date();
  const daysUntilDue = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  const urgency =
    daysUntilDue <= 7 ? "urgent" : daysUntilDue <= 14 ? "soon" : "normal";

  // Progress: 0% at start of quarter, 100% approaching deadline
  const progress = Math.max(0, Math.min(100, ((90 - Math.max(0, daysUntilDue)) / 90) * 100));

  const formattedDue = dueDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="flex flex-col items-center text-center">
      <ProgressRing progress={progress} size={160} strokeWidth={12} urgency={urgency}>
        <div>
          <p className="text-xs text-gray-400 mb-0.5">Q{currentQ} Est. owed</p>
          <p className="font-mono text-xl font-bold text-gray-900">
            {formatCurrency(quarterlyTarget)}
          </p>
        </div>
      </ProgressRing>

      <div className="mt-4 space-y-1.5">
        <p
          className={
            urgency === "urgent"
              ? "text-expense text-sm font-semibold"
              : urgency === "soon"
              ? "text-amber-gig text-sm font-medium"
              : "text-gray-500 text-sm"
          }
        >
          Due {formattedDue}
          {daysUntilDue <= 14 && daysUntilDue > 0 && (
            <span className="ml-1 text-xs">({daysUntilDue}d left)</span>
          )}
        </p>
        <a
          href="https://directpay.irs.gov"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs text-sage hover:underline"
        >
          Pay at IRS Direct Pay
          <ExternalLink size={10} />
        </a>
      </div>

      {estimatedOwed > 0 && (
        <div className="mt-4 w-full bg-gray-100 rounded-lg p-3">
          <p className="text-xs text-gray-500 mb-1">Annual tax estimate</p>
          <p className="font-mono text-base font-semibold text-taxwarn">
            {formatCurrency(estimatedOwed)}
          </p>
        </div>
      )}
    </div>
  );
}
