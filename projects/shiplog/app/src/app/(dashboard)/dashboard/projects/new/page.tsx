import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Topbar } from "@/components/layout/Topbar";
import { NewProjectForm } from "./NewProjectForm";

export const metadata: Metadata = {
  title: "Connect Repository",
};

export default function NewProjectPage() {
  return (
    <>
      <Topbar title="Connect Repository" description="Select a GitHub repository to generate changelogs" />

      <div className="mx-auto max-w-2xl p-6">
        <Link
          href="/dashboard"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-slate-500 transition-colors hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300"
        >
          <ArrowLeft size={14} />
          Back to Dashboard
        </Link>

        <NewProjectForm />
      </div>
    </>
  );
}
