import type { Metadata } from "next";
import Link from "next/link";
import {
  Sparkles,
  Eye,
  Clock,
  ExternalLink,
  Settings,
  BarChart3,
} from "lucide-react";
import { Topbar } from "@/components/layout/Topbar";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { EmptyReleases } from "@/components/illustrations/EmptyReleases";
import { formatDate } from "@/lib/utils";
import type { EntryCategory } from "@/types/changelog";

export const metadata: Metadata = {
  title: "Project",
};

// Demo data — replaced by Supabase queries in production
const DEMO_RELEASES = [
  {
    id: "r1",
    version: "v2.4.0",
    title: "Dark Mode & CSV Export",
    publishedAt: "2026-02-15",
    isDraft: false,
    viewCount: 342,
    entries: [
      { category: "feature" as EntryCategory, title: "Dark mode toggle in settings" },
      { category: "feature" as EntryCategory, title: "CSV export for analytics" },
      { category: "fix" as EntryCategory, title: "Fixed timezone in reports" },
      { category: "improvement" as EntryCategory, title: "40% faster page load" },
    ],
  },
  {
    id: "r2",
    version: "v2.3.1",
    title: "Security Patch",
    publishedAt: "2026-02-08",
    isDraft: false,
    viewCount: 128,
    entries: [
      { category: "fix" as EntryCategory, title: "Auth loop on Safari" },
      { category: "security" as EntryCategory, title: "Dependency update CVE-2026-1234" },
    ],
  },
  {
    id: "r3",
    version: "v2.3.0",
    title: "",
    publishedAt: null,
    isDraft: true,
    viewCount: 0,
    entries: [
      { category: "feature" as EntryCategory, title: "Webhook management UI" },
    ],
  },
];

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const releases = DEMO_RELEASES;
  const hasReleases = releases.length > 0;

  return (
    <>
      <Topbar
        title="Dashboard App"
        description={`acme/${slug}`}
      />

      <div className="p-6">
        {/* Actions bar */}
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <Link href={`/dashboard/projects/${slug}/generate`}>
            <Button variant="primary" size="md" className="gap-1.5">
              <Sparkles size={16} />
              Generate Changelog
            </Button>
          </Link>
          <Link href={`/demo/${slug}`} target="_blank">
            <Button variant="secondary" size="sm" className="gap-1.5">
              <ExternalLink size={14} />
              View Public Page
            </Button>
          </Link>
          <Link href={`/dashboard/projects/${slug}/analytics`}>
            <Button variant="ghost" size="sm" className="gap-1.5">
              <BarChart3 size={14} />
              Analytics
            </Button>
          </Link>
          <Link href={`/dashboard/projects/${slug}/settings`}>
            <Button variant="ghost" size="sm" className="gap-1.5">
              <Settings size={14} />
              Settings
            </Button>
          </Link>
        </div>

        {/* Releases list */}
        {hasReleases ? (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              Releases
            </h2>
            {releases.map((release) => (
              <Card key={release.id} hover>
                <div className="flex items-start justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm font-medium text-brand-600 dark:text-brand-400">
                        {release.version}
                      </span>
                      {release.isDraft && (
                        <Badge variant="default">Draft</Badge>
                      )}
                      {release.publishedAt && (
                        <span className="flex items-center gap-1 text-sm text-slate-500 dark:text-slate-400">
                          <Clock size={14} />
                          {formatDate(release.publishedAt)}
                        </span>
                      )}
                      {!release.isDraft && (
                        <span className="flex items-center gap-1 text-sm text-slate-500 dark:text-slate-400">
                          <Eye size={14} />
                          {release.viewCount} views
                        </span>
                      )}
                    </div>
                    {release.title && (
                      <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                        {release.title}
                      </p>
                    )}
                    <div className="mt-2 flex flex-wrap gap-2">
                      {release.entries.map((entry, idx) => (
                        <span key={idx} className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400">
                          <Badge variant={entry.category}>{entry.category}</Badge>
                          {entry.title}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Link
                    href={`/dashboard/projects/${slug}/generate?release=${release.id}`}
                  >
                    <Button variant="ghost" size="sm">
                      Edit
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 py-16 dark:border-slate-700">
            <EmptyReleases className="mb-6 h-32 w-32 text-slate-400 dark:text-slate-600" />
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
              No releases yet
            </h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Generate your first changelog from recent commits.
            </p>
            <Link href={`/dashboard/projects/${slug}/generate`} className="mt-4">
              <Button variant="primary" size="md" className="gap-1.5">
                <Sparkles size={16} />
                Generate Changelog
              </Button>
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
