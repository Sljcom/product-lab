"use client";

import { FileText, Calendar, Download } from "lucide-react";
import { Card } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { DEMO_SCAN, DEMO_REPO } from "@/lib/demo-data";
import { getScoreHex } from "@/lib/utils/grades";

interface ScanReport {
  id: string;
  repoName: string;
  score: number;
  date: string;
  triggeredBy: string;
}

const mockReports: ScanReport[] = [
  {
    id: "scan-demo-1",
    repoName: DEMO_REPO.fullName,
    score: 62,
    date: "2026-02-20T14:30:00Z",
    triggeredBy: "manual",
  },
  {
    id: "scan-demo-2",
    repoName: DEMO_REPO.fullName,
    score: 55,
    date: "2026-02-13T10:00:00Z",
    triggeredBy: "scheduled",
  },
  {
    id: "scan-demo-3",
    repoName: DEMO_REPO.fullName,
    score: 50,
    date: "2026-02-06T10:00:00Z",
    triggeredBy: "scheduled",
  },
];

export default function ReportsPage() {
  return (
    <div>
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Reports</h1>
        <p className="mt-1 text-sm text-text-secondary">
          Scan history and downloadable reports
        </p>
      </div>

      <div className="mt-8 space-y-3">
        {mockReports.map((report) => {
          const color = getScoreHex(report.score);
          return (
            <Card key={report.id} className="p-4">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-surface-elevated p-2 text-text-muted">
                    <FileText size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-primary">
                      {report.repoName}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-text-muted">
                      <Calendar size={10} />
                      {new Intl.DateTimeFormat("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                        hour: "numeric",
                        minute: "2-digit",
                      }).format(new Date(report.date))}
                      <span>&middot;</span>
                      <span className="capitalize">{report.triggeredBy}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span
                    className="score-display text-2xl"
                    style={{ color }}
                  >
                    {report.score}
                  </span>
                  <Button size="sm" variant="ghost">
                    <Download size={14} />
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
