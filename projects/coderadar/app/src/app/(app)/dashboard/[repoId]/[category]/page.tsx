"use client";

import { use } from "react";
import Link from "next/link";
import { ArrowLeft, Shield, Package, Wrench, FlaskConical } from "lucide-react";
import IssueList from "@/components/dashboard/IssueList";
import { Card, CardContent } from "@/components/ui/Card";
import { getDemoCategories, DEMO_REPO } from "@/lib/demo-data";
import { getGradeInfo } from "@/lib/utils/grades";
import type { ScanCategory } from "@/types/scan";

interface PageProps {
  params: Promise<{ repoId: string; category: string }>;
}

const categoryIcons: Record<ScanCategory, React.ReactNode> = {
  security: <Shield size={24} strokeWidth={1.75} />,
  dependencies: <Package size={24} strokeWidth={1.75} />,
  maintainability: <Wrench size={24} strokeWidth={1.75} />,
  "test-coverage": <FlaskConical size={24} strokeWidth={1.75} />,
};

export default function CategoryDetailPage({ params }: PageProps) {
  const { repoId, category: rawCategory } = use(params);
  const category = rawCategory as ScanCategory;
  const categories = getDemoCategories();
  const cat = categories.find((c) => c.category === category);

  if (!cat) {
    return (
      <div className="py-12 text-center text-text-muted">
        Category not found.
      </div>
    );
  }

  const info = getGradeInfo(cat.grade);

  return (
    <div className="space-y-6">
      <Link
        href={`/dashboard/${repoId}`}
        className="inline-flex items-center gap-1 text-sm text-text-muted transition-colors hover:text-text-primary"
      >
        <ArrowLeft size={14} />
        Back to {DEMO_REPO.fullName}
      </Link>

      <Card>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className={info.textColor}>{categoryIcons[category]}</div>
            <div>
              <h1 className="text-xl font-bold text-text-primary">
                {cat.label}
              </h1>
              <div className="mt-1 flex items-center gap-3">
                <span className={`grade-display text-4xl ${info.textColor}`}>
                  {cat.grade}
                </span>
                <span className="font-mono text-lg font-bold text-text-secondary">
                  {cat.score}/100
                </span>
                <span className={`text-sm ${info.textColor}`}>
                  {info.label}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div>
        <h2 className="mb-4 text-lg font-semibold text-text-primary">
          Issues ({cat.findings.length})
        </h2>
        <IssueList findings={cat.findings} />
      </div>
    </div>
  );
}
