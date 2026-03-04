"use client";

import { useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Shield, AlertTriangle, CheckCircle2, Clock, ChevronRight,
} from "lucide-react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

interface ComplianceProgressProps {
  products: {
    id: string;
    name: string;
    compliance_status: string;
    status: string;
  }[];
}

/** EU ESPR textile DPP enforcement — July 2026 */
const ESPR_DEADLINE = new Date("2026-07-01T00:00:00Z");

function getCountdown(deadline: Date): { days: number; label: string } {
  const now = new Date();
  const diff = deadline.getTime() - now.getTime();
  if (diff <= 0) return { days: 0, label: "Deadline passed" };
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
  return { days, label: `${days} day${days !== 1 ? "s" : ""} until deadline` };
}

function ProgressRing({
  percentage,
  size = 120,
  strokeWidth = 10,
}: {
  percentage: number;
  size?: number;
  strokeWidth?: number;
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  // Color based on percentage
  const color =
    percentage >= 80
      ? "var(--color-success)"
      : percentage >= 40
        ? "var(--color-warning)"
        : "var(--color-error)";

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        role="img"
        aria-label={`Compliance progress: ${Math.round(percentage)}%`}
      >
        {/* Background track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--color-cloud)"
          strokeWidth={strokeWidth}
        />
        {/* Progress arc */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </svg>
      {/* Center text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-mono text-2xl font-semibold text-ink leading-none">
          {Math.round(percentage)}%
        </span>
        <span className="text-[10px] text-slate mt-0.5">compliant</span>
      </div>
    </div>
  );
}

export default function ComplianceProgress({ products }: ComplianceProgressProps) {
  const stats = useMemo(() => {
    const total = products.length;
    const compliant = products.filter((p) => p.compliance_status === "compliant").length;
    const partial = products.filter((p) => p.compliance_status === "partial").length;
    const nonCompliant = products.filter(
      (p) => p.compliance_status === "non_compliant",
    ).length;
    const drafts = products.filter((p) => p.status === "draft").length;
    const percentage = total > 0 ? (compliant / total) * 100 : 0;
    return { total, compliant, partial, nonCompliant, drafts, percentage };
  }, [products]);

  const countdown = getCountdown(ESPR_DEADLINE);

  // Show urgency styling when < 90 days
  const isUrgent = countdown.days > 0 && countdown.days < 90;
  const isPastDeadline = countdown.days === 0;

  if (stats.total === 0) return null;

  return (
    <Card>
      <div className="flex items-center gap-2 mb-4">
        <Shield className="h-4 w-4 text-forge-blue" />
        <h2 className="font-medium text-ink text-sm">EU Compliance Status</h2>
      </div>

      <div className="flex items-center gap-6">
        {/* Progress ring */}
        <ProgressRing percentage={stats.percentage} />

        {/* Stats breakdown */}
        <div className="flex-1 space-y-2">
          <StatRow
            icon={<CheckCircle2 className="h-3.5 w-3.5 text-success" />}
            label="Compliant"
            count={stats.compliant}
            total={stats.total}
          />
          <StatRow
            icon={<AlertTriangle className="h-3.5 w-3.5 text-warning" />}
            label="Partial"
            count={stats.partial}
            total={stats.total}
          />
          <StatRow
            icon={<Shield className="h-3.5 w-3.5 text-error" />}
            label="Non-compliant"
            count={stats.nonCompliant}
            total={stats.total}
          />
        </div>
      </div>

      {/* Deadline countdown */}
      <div
        className={`mt-4 pt-4 border-t border-cloud flex items-center justify-between ${
          isPastDeadline ? "text-error" : isUrgent ? "text-warning" : "text-charcoal"
        }`}
      >
        <div className="flex items-center gap-2">
          <Clock className={`h-4 w-4 ${isPastDeadline ? "text-error" : isUrgent ? "text-warning" : "text-slate"}`} />
          <div>
            <p className="text-sm font-medium">
              {isPastDeadline
                ? "ESPR deadline has passed"
                : countdown.label}
            </p>
            <p className="text-[11px] text-slate">
              EU textile DPP requirement — July 2026
            </p>
          </div>
        </div>
        {stats.percentage < 100 && (
          <Link href="/products">
            <Button variant="ghost" size="sm" className="text-xs">
              Fix issues
              <ChevronRight className="h-3 w-3" />
            </Button>
          </Link>
        )}
      </div>

      {/* Actionable nudge */}
      {stats.percentage === 100 && stats.total > 0 && (
        <div className="mt-3 bg-success-light rounded-button px-3 py-2">
          <p className="text-xs text-leaf-green font-medium flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5" />
            All products are EU compliant. You&apos;re ahead of the curve.
          </p>
        </div>
      )}
    </Card>
  );
}

function StatRow({
  icon,
  label,
  count,
  total,
}: {
  icon: React.ReactNode;
  label: string;
  count: number;
  total: number;
}) {
  const pct = total > 0 ? (count / total) * 100 : 0;

  return (
    <div className="flex items-center gap-2">
      {icon}
      <span className="text-xs text-charcoal w-24">{label}</span>
      <div className="flex-1 h-1.5 bg-mist rounded-pill overflow-hidden">
        <motion.div
          className="h-full rounded-pill"
          style={{
            backgroundColor:
              label === "Compliant"
                ? "var(--color-success)"
                : label === "Partial"
                  ? "var(--color-warning)"
                  : "var(--color-error)",
          }}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        />
      </div>
      <span className="text-xs font-mono text-ink w-8 text-right">
        {count}/{total}
      </span>
    </div>
  );
}
