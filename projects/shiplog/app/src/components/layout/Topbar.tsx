"use client";

import { Plus } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

interface TopbarProps {
  title: string;
  description?: string;
}

export function Topbar({ title, description }: TopbarProps) {
  return (
    <div className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4 dark:border-slate-800 dark:bg-surface-900">
      <div>
        <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          {title}
        </h1>
        {description && (
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            {description}
          </p>
        )}
      </div>
      <div className="flex items-center gap-3">
        <ThemeToggle />
        <Link href="/dashboard/projects/new">
          <Button size="sm">
            <Plus size={16} />
            New Project
          </Button>
        </Link>
      </div>
    </div>
  );
}
