"use client";

import { useState, useTransition } from "react";
import {
  Sparkles,
  Loader2,
  GripVertical,
  Trash2,
  Plus,
  Send,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { createRelease, publishRelease } from "@/lib/actions/releases";
import type { EntryCategory } from "@/lib/database.types";
import type { GeneratedEntry } from "@/lib/actions/generate";

interface EditableEntry extends GeneratedEntry {
  id: string;
}

interface GenerateViewProps {
  projectId: string;
  projectSlug: string;
  repoFullName: string;
}

export function GenerateView({
  projectId,
  projectSlug,
  repoFullName,
}: GenerateViewProps) {
  const [step, setStep] = useState<
    "config" | "generating" | "review" | "saving"
  >("config");
  const [version, setVersion] = useState("");
  const [sinceDate, setSinceDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() - 14);
    return d.toISOString().slice(0, 10);
  });
  const [entries, setEntries] = useState<EditableEntry[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [commitCount, setCommitCount] = useState(0);
  const [isPending, startTransition] = useTransition();

  async function handleGenerate() {
    if (!version.trim()) {
      setError("Please enter a version number.");
      return;
    }
    setError(null);
    setStep("generating");

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ repoFullName, sinceDate, accessToken: "" }),
      });

      const result = await response.json();

      if (result.error) {
        setError(result.error);
        setStep("config");
        return;
      }

      setCommitCount(result.commitCount);
      setEntries(
        result.entries.map((e: GeneratedEntry, i: number) => ({
          ...e,
          id: `gen-${i}`,
        }))
      );
      setStep("review");
    } catch {
      setError("Failed to generate changelog. Please try again.");
      setStep("config");
    }
  }

  function handleRemoveEntry(id: string) {
    setEntries((prev) => prev.filter((e) => e.id !== id));
  }

  function handleAddEntry() {
    setEntries((prev) => [
      ...prev,
      {
        id: `new-${Date.now()}`,
        category: "improvement",
        title: "",
        description: "",
        sourceRef: null,
      },
    ]);
  }

  function handleUpdateTitle(id: string, title: string) {
    setEntries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, title } : e))
    );
  }

  function handleUpdateDescription(id: string, description: string) {
    setEntries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, description } : e))
    );
  }

  function handleCycleCategory(id: string) {
    const categories: EntryCategory[] = [
      "feature",
      "fix",
      "improvement",
      "breaking",
      "removed",
      "security",
    ];
    setEntries((prev) =>
      prev.map((e) => {
        if (e.id !== id) return e;
        const idx = categories.indexOf(e.category);
        return {
          ...e,
          category: categories[(idx + 1) % categories.length]!,
        };
      })
    );
  }

  function handleSaveAsDraft() {
    startTransition(async () => {
      try {
        setStep("saving");
        await createRelease(
          projectId,
          version.trim(),
          entries.map((e) => ({
            category: e.category,
            title: e.title,
            description: e.description,
            sourceType: e.sourceRef ? ("commit" as const) : ("manual" as const),
            sourceRef: e.sourceRef,
          }))
        );
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to save release"
        );
        setStep("review");
      }
    });
  }

  function handlePublish() {
    startTransition(async () => {
      try {
        setStep("saving");
        const release = await createRelease(
          projectId,
          version.trim(),
          entries.map((e) => ({
            category: e.category,
            title: e.title,
            description: e.description,
            sourceType: e.sourceRef ? ("commit" as const) : ("manual" as const),
            sourceRef: e.sourceRef,
          }))
        );
        await publishRelease(release.id);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to publish release"
        );
        setStep("review");
      }
    });
  }

  if (step === "config") {
    return (
      <div className="mx-auto max-w-xl">
        <Card className="space-y-4">
          {error && (
            <div className="flex items-center gap-2 rounded-lg border border-danger-200 bg-danger-50 px-4 py-3 text-sm text-danger-700 dark:border-danger-500/30 dark:bg-danger-500/10 dark:text-danger-400">
              <AlertCircle size={16} className="shrink-0" />
              {error}
            </div>
          )}

          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              Generation Settings
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Configure how the changelog should be generated from{" "}
              {repoFullName}.
            </p>
          </div>

          <Input
            label="Version"
            value={version}
            onChange={(e) => setVersion(e.target.value)}
            placeholder="v1.0.0"
          />

          <Input
            label="Include commits since"
            type="date"
            value={sinceDate}
            onChange={(e) => setSinceDate(e.target.value)}
          />

          <Button onClick={handleGenerate} className="w-full gap-2">
            <Sparkles size={16} />
            Generate from Commits
          </Button>
        </Card>
      </div>
    );
  }

  if (step === "generating" || step === "saving") {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <Loader2 size={32} className="animate-spin text-brand-500" />
        <h2 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
          {step === "generating"
            ? "Analyzing your commits..."
            : "Saving your release..."}
        </h2>
        <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
          {step === "generating"
            ? "AI is categorizing and summarizing your changes."
            : "Creating the release and saving entries."}
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      {error && (
        <div className="flex items-center gap-2 rounded-lg border border-danger-200 bg-danger-50 px-4 py-3 text-sm text-danger-700 dark:border-danger-500/30 dark:bg-danger-500/10 dark:text-danger-400">
          <AlertCircle size={16} className="shrink-0" />
          {error}
        </div>
      )}

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Review Entries
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {entries.length} entries for {version} from {commitCount} commits
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" onClick={handleAddEntry}>
            <Plus size={14} />
            Add Entry
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={handleSaveAsDraft}
            disabled={isPending || entries.length === 0}
          >
            Save as Draft
          </Button>
          <Button
            size="sm"
            className="gap-2"
            onClick={handlePublish}
            disabled={isPending || entries.length === 0}
          >
            <Send size={14} />
            Publish
          </Button>
        </div>
      </div>

      <div className="space-y-2">
        {entries.map((entry) => (
          <Card key={entry.id} className="flex items-start gap-3 p-4">
            <GripVertical
              size={16}
              className="mt-1 shrink-0 cursor-grab text-slate-300 dark:text-slate-600"
            />
            <button
              onClick={() => handleCycleCategory(entry.id)}
              className="mt-0.5 shrink-0"
              title="Click to change category"
            >
              <Badge variant={entry.category} />
            </button>
            <div className="min-w-0 flex-1 space-y-1">
              <input
                value={entry.title}
                onChange={(e) => handleUpdateTitle(entry.id, e.target.value)}
                className="w-full border-none bg-transparent text-sm font-medium text-slate-800 outline-none placeholder:text-slate-400 focus:ring-0 dark:text-slate-200"
                placeholder="Entry title..."
              />
              <textarea
                value={entry.description}
                onChange={(e) =>
                  handleUpdateDescription(entry.id, e.target.value)
                }
                rows={1}
                className="w-full resize-none border-none bg-transparent text-sm text-slate-600 outline-none placeholder:text-slate-400 focus:ring-0 dark:text-slate-400"
                placeholder="Description (optional)..."
              />
            </div>
            <button
              onClick={() => handleRemoveEntry(entry.id)}
              className="mt-0.5 shrink-0 rounded-md p-1 text-slate-400 hover:bg-danger-50 hover:text-danger-500 dark:hover:bg-danger-500/10"
            >
              <Trash2 size={14} />
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
}
