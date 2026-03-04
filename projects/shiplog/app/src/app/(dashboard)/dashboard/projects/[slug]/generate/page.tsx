import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getProjectBySlug } from "@/lib/actions/projects";
import { GenerateView } from "./GenerateView";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const metadata: Metadata = {
  title: "Generate Changelog",
};

export default async function GeneratePage({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) notFound();

  return (
    <div>
      <div className="flex items-center gap-3 border-b border-slate-200 bg-white px-6 py-4 dark:border-slate-800 dark:bg-surface-900">
        <Link
          href={`/dashboard/projects/${slug}`}
          className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-surface-800 dark:hover:text-slate-300"
        >
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
            Generate Changelog
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {project.github_repo_full_name}
          </p>
        </div>
      </div>
      <div className="p-6">
        <GenerateView
          projectId={project.id}
          projectSlug={project.slug}
          repoFullName={project.github_repo_full_name}
        />
      </div>
    </div>
  );
}
