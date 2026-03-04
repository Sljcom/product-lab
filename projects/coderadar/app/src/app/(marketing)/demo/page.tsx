"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ShipConfidenceScore from "@/components/dashboard/ShipConfidenceScore";
import GradeGrid from "@/components/dashboard/GradeGrid";
import IssueList from "@/components/dashboard/IssueList";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import TrendSparkline from "@/components/dashboard/TrendSparkline";
import Button from "@/components/ui/Button";
import Logo from "@/components/icons/Logo";
import Footer from "@/components/layout/Footer";
import {
  DEMO_SCAN,
  getDemoCategories,
  DEMO_TREND_DATA,
} from "@/lib/demo-data";

export default function DemoPage() {
  const categories = getDemoCategories();
  const allFindings = categories.flatMap((c) => c.findings);

  return (
    <div className="min-h-screen bg-surface-bg">
      <nav className="sticky top-0 z-50 border-b border-surface-border bg-surface-bg/80 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/">
            <Logo size="sm" />
          </Link>
          <Link href="/auth">
            <Button size="sm">
              Scan Your Own Code
              <ArrowRight size={14} />
            </Button>
          </Link>
        </div>
      </nav>

      {/* Demo banner */}
      <div className="border-b border-radar-600/30 bg-radar-600/5 px-4 py-3 text-center text-sm text-radar-400">
        This is a demo dashboard with sample data.{" "}
        <Link href="/auth" className="font-medium underline">
          Scan your own repo
        </Link>{" "}
        to see real results.
      </div>

      <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">
            acme-startup/web-app
          </h1>
          <p className="mt-1 text-sm text-text-muted">
            Demo dashboard &middot; Sample data
          </p>
        </div>

        {/* Ship Confidence Score + Trend */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="flex items-center justify-center p-8 lg:col-span-1">
            <ShipConfidenceScore
              score={DEMO_SCAN.shipConfidenceScore ?? 0}
              previousScore={55}
            />
          </Card>
          <Card className="lg:col-span-2">
            <CardHeader>
              <h2 className="text-sm font-semibold text-text-primary">
                Score Trend (8 weeks)
              </h2>
            </CardHeader>
            <CardContent>
              <TrendSparkline data={DEMO_TREND_DATA} height={120} />
            </CardContent>
          </Card>
        </div>

        {/* Summary */}
        {DEMO_SCAN.summaryText && (
          <Card>
            <CardContent>
              <h2 className="text-sm font-semibold text-text-primary">
                Summary
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {DEMO_SCAN.summaryText}
              </p>
            </CardContent>
          </Card>
        )}

        {/* Grade Cards */}
        <div>
          <h2 className="mb-4 text-lg font-semibold text-text-primary">
            Category Grades
          </h2>
          <GradeGrid categories={categories} repoId="demo" />
        </div>

        {/* Issues */}
        <div>
          <h2 className="mb-4 text-lg font-semibold text-text-primary">
            All Issues ({allFindings.length})
          </h2>
          <IssueList findings={allFindings} />
        </div>

        {/* CTA */}
        <div className="rounded-xl border border-radar-600/30 bg-radar-600/5 p-8 text-center">
          <h2 className="text-xl font-bold text-text-primary">
            Ready to scan your own code?
          </h2>
          <p className="mt-2 text-sm text-text-secondary">
            Connect your GitHub and get your Ship Confidence Score in under 3
            minutes.
          </p>
          <div className="mt-6">
            <Link href="/auth">
              <Button size="lg">
                Scan My Code Free
                <ArrowRight size={18} />
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
