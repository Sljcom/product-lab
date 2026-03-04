import type { Metadata } from "next";
import Link from "next/link";
import {
  FolderGit2,
  Eye,
  FileText,
  Plus,
  ArrowRight,
  Clock,
} from "lucide-react";
import { Topbar } from "@/components/layout/Topbar";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { EmptyProjects } from "@/components/illustrations/EmptyProjects";
import { formatRelativeDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Dashboard",
};

// Demo data — replaced by Supabase queries in production
const DEMO_PROJECTS = [
  {
    id: "1",
    name: "Dashboard App",
    slug: "dashboard-app",
    githubRepoFullName: "acme/dashboard",
    lastRelease: "v2.4.0",
    lastReleaseDate: "2026-02-15",
    releaseCount: 12,
    viewCount: 1243,
  },
  {
    id: "2",
    name: "API Server",
    slug: "api-server",
    githubRepoFullName: "acme/api",
    lastRelease: "v3.1.2",
    lastReleaseDate: "2026-02-10",
    releaseCount: 28,
    viewCount: 856,
  },
];

const DEMO_STATS = {
  totalProjects: 2,
  totalReleases: 40,
  totalViews: 2099,
};

export default function DashboardPage() {
  const projects = DEMO_PROJECTS;
  const stats = DEMO_STATS;
  const hasProjects = projects.length > 0;

  return (
    <>
      <Topbar title="Dashboard" description="Your projects and recent activity" />

      <div className="p-6">
        {/* Stats row */}
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <StatCard
            icon={<FolderGit2 size={20} />}
            label="Projects"
            value={stats.totalProjects}
          />
          <StatCard
            icon={<FileText size={20} />}
            label="Total Releases"
            value={stats.totalReleases}
          />
          <StatCard
            icon={<Eye size={20} />}
            label="Total Views"
            value={stats.totalViews.toLocaleString()}
          />
        </div>

        {/* Projects grid */}
        {hasProjects ? (
          <div>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                Your Projects
              </h2>
              <Link href="/dashboard/projects/new">
                <Button variant="secondary" size="sm" className="gap-1.5">
                  <Plus size={14} />
                  Add Project
                </Button>
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {projects.map((project) => (
                <Link
                  key={project.id}
                  href={`/dashboard/projects/${project.slug}`}
                >
                  <Card hover className="group">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <FolderGit2 size={18} className="text-brand-500" />
                        {project.name}
                      </CardTitle>
                      <ArrowRight
                        size={16}
                        className="text-slate-300 transition-transform group-hover:translate-x-1 group-hover:text-brand-500 dark:text-slate-600"
                      />
                    </CardHeader>
                    <p className="mb-3 font-mono text-sm text-slate-500 dark:text-slate-400">
                      {project.githubRepoFullName}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <Badge variant="feature">{project.lastRelease}</Badge>
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        {formatRelativeDate(project.lastReleaseDate)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Eye size={14} />
                        {project.viewCount}
                      </span>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 py-16 dark:border-slate-700">
            <EmptyProjects className="mb-6 h-32 w-32 text-slate-400 dark:text-slate-600" />
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
              No projects yet
            </h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Connect your first repository to get started.
            </p>
            <Link href="/dashboard/projects/new" className="mt-4">
              <Button variant="primary" size="md" className="gap-1.5">
                <Plus size={16} />
                Connect Repository
              </Button>
            </Link>
          </div>
        )}
      </div>
    </>
  );
}

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: number | string;
}

function StatCard({ icon, label, value }: StatCardProps) {
  return (
    <Card>
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-500 dark:bg-brand-500/10">
          {icon}
        </div>
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
          <p className="text-xl font-semibold text-slate-900 dark:text-white">
            {value}
          </p>
        </div>
      </div>
    </Card>
  );
}
