"use client";

import { useState } from "react";
import { Loader2, FileText, Lock, Globe } from "lucide-react";
import clsx from "clsx";

interface PostEditorFormData {
  title: string;
  body: string;
  visibility: "public" | "supporters" | "tier";
  tier_id: string | null;
  publish: boolean;
}

interface Tier {
  id: string;
  name: string;
  price: number;
}

interface PostEditorProps {
  initialData?: Partial<PostEditorFormData>;
  tiers?: Tier[];
  onSubmit: (data: PostEditorFormData) => Promise<void>;
  onCancel: () => void;
  submitLabel?: string;
  isLoading?: boolean;
}

const VISIBILITY_OPTIONS = [
  { value: "public" as const, label: "Public", description: "Anyone can read", icon: Globe },
  { value: "supporters" as const, label: "Supporters only", description: "Any active subscriber", icon: Lock },
  { value: "tier" as const, label: "Specific tier", description: "Only a specific tier", icon: Lock },
];

export default function PostEditor({
  initialData,
  tiers = [],
  onSubmit,
  onCancel,
  submitLabel = "Save post",
  isLoading = false,
}: PostEditorProps) {
  const [title, setTitle] = useState(initialData?.title ?? "");
  const [body, setBody] = useState(initialData?.body ?? "");
  const [visibility, setVisibility] = useState<"public" | "supporters" | "tier">(
    initialData?.visibility ?? "public"
  );
  const [tierId, setTierId] = useState<string | null>(initialData?.tier_id ?? null);
  const [publish, setPublish] = useState(initialData?.publish ?? true);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!title.trim()) { setError("Title is required"); return; }
    if (!body.trim()) { setError("Post content is required"); return; }
    if (visibility === "tier" && !tierId) {
      setError("Please select a tier for tier-exclusive content");
      return;
    }

    try {
      await onSubmit({
        title: title.trim(),
        body: body.trim(),
        visibility,
        tier_id: visibility === "tier" ? tierId : null,
        publish,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save post");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          Title *
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Post title"
          maxLength={200}
          required
          className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          Content *
        </label>
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Write your post content here…"
          rows={10}
          required
          className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all font-sans"
        />
        <p className="mt-1 text-xs text-slate-400">Markdown supported</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Who can read this?
        </label>
        <div className="grid grid-cols-3 gap-2">
          {VISIBILITY_OPTIONS.map((opt) => {
            const Icon = opt.icon;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setVisibility(opt.value)}
                className={clsx(
                  "flex flex-col items-center gap-1 rounded-xl border p-3 text-xs transition-all",
                  visibility === opt.value
                    ? "border-indigo-400 bg-indigo-50 text-indigo-700"
                    : "border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                )}
              >
                <Icon className="h-4 w-4" />
                <span className="font-medium">{opt.label}</span>
              </button>
            );
          })}
        </div>

        {visibility === "tier" && tiers.length > 0 && (
          <div className="mt-3">
            <label className="block text-xs font-medium text-slate-600 mb-1.5">
              Select tier
            </label>
            <select
              value={tierId ?? ""}
              onChange={(e) => setTierId(e.target.value || null)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-indigo-400 focus:outline-none"
            >
              <option value="">Choose a tier…</option>
              {tiers.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name} (${t.price}/mo)
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <label className="flex items-center gap-2.5 cursor-pointer select-none">
        <input
          type="checkbox"
          checked={publish}
          onChange={(e) => setPublish(e.target.checked)}
          className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
        />
        <div>
          <span className="text-sm font-medium text-slate-700 flex items-center gap-1.5">
            <FileText className="h-4 w-4 text-slate-400" />
            Publish immediately
          </span>
          <p className="text-xs text-slate-400">Uncheck to save as draft</p>
        </div>
      </label>

      {error && (
        <p className="text-xs text-red-500 bg-red-50 rounded-lg px-3 py-2">{error}</p>
      )}

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={isLoading}
          className={clsx(
            "flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 transition-colors",
            isLoading && "opacity-60 cursor-not-allowed"
          )}
        >
          {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
          {publish ? "Publish" : "Save draft"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
