"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { createClient } from "@/lib/supabase/client";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import clsx from "clsx";

interface Tier {
  id: string;
  name: string;
  price: number;
}

export default function NewPostPage() {
  const router = useRouter();
  const supabase = createClient();
  const [title, setTitle] = useState("");
  const [visibility, setVisibility] = useState<"public" | "supporters" | "tier">("public");
  const [tierId, setTierId] = useState<string | null>(null);
  const [tiers, setTiers] = useState<Tier[]>([]);
  const [isPublishing, setIsPublishing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const editor = useEditor({
    extensions: [StarterKit],
    content: "<p>Start writing your post...</p>",
    editorProps: {
      attributes: {
        class:
          "prose prose-sm max-w-none min-h-[200px] focus:outline-none px-4 py-3 text-slate-800",
      },
    },
  });

  useEffect(() => {
    loadTiers();
  }, []);

  async function loadTiers() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    const { data } = await supabase
      .from("tiers")
      .select("id, name, price")
      .eq("creator_id", user.id)
      .eq("is_active", true)
      .order("display_order");
    setTiers(data ?? []);
  }

  async function save(publish: boolean) {
    if (!title.trim()) { setError("Post title is required"); return; }
    const body = editor?.getHTML() ?? "";
    if (!body || body === "<p></p>") { setError("Post content is required"); return; }

    setError(null);
    if (publish) setIsPublishing(true); else setIsSaving(true);

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { router.push("/login"); return; }

    const { error: insertError } = await supabase.from("posts").insert({
      creator_id: user.id,
      title: title.trim(),
      body,
      visibility,
      tier_id: visibility === "tier" ? tierId : null,
      published_at: publish ? new Date().toISOString() : null,
    });

    setIsPublishing(false);
    setIsSaving(false);

    if (insertError) { setError(insertError.message); return; }
    router.push("/dashboard/posts");
  }

  const visibilityOptions = [
    { value: "public", label: "Public", icon: Eye, description: "Anyone can read" },
    { value: "supporters", label: "Supporters", icon: EyeOff, description: "All active subscribers" },
    { value: "tier", label: "Tier members", icon: EyeOff, description: "Specific tier only" },
  ] as const;

  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <Link
          href="/dashboard/posts"
          className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors"
          aria-label="Back to posts"
        >
          <ArrowLeft size={18} aria-hidden="true" />
        </Link>
        <h1 className="text-2xl font-display font-bold text-slate-900">New post</h1>
      </div>

      {error && (
        <div role="alert" className="mb-4 px-4 py-3 rounded-xl text-sm text-red-700 bg-red-50">
          {error}
        </div>
      )}

      <div className="grid lg:grid-cols-[1fr,280px] gap-6">
        {/* Main editor */}
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-card">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Post title..."
              className="w-full px-5 py-4 text-xl font-display font-bold text-slate-900 border-b border-slate-100 focus:outline-none placeholder:text-slate-300"
            />
            {/* Editor toolbar */}
            {editor && (
              <div className="flex items-center gap-1 px-4 py-2 border-b border-slate-100 bg-slate-50/50">
                {[
                  { label: "Bold", cmd: () => editor.chain().focus().toggleBold().run(), active: editor.isActive("bold"), text: "B" },
                  { label: "Italic", cmd: () => editor.chain().focus().toggleItalic().run(), active: editor.isActive("italic"), text: "I" },
                  { label: "H2", cmd: () => editor.chain().focus().toggleHeading({ level: 2 }).run(), active: editor.isActive("heading", { level: 2 }), text: "H2" },
                  { label: "Bullet list", cmd: () => editor.chain().focus().toggleBulletList().run(), active: editor.isActive("bulletList"), text: "•" },
                ].map(({ label, cmd, active, text }) => (
                  <button
                    key={label}
                    type="button"
                    onClick={cmd}
                    aria-label={label}
                    className={clsx(
                      "px-2.5 py-1 text-sm font-semibold rounded-lg transition-colors",
                      active ? "bg-indigo-100 text-indigo-700" : "text-slate-500 hover:bg-slate-100"
                    )}
                  >
                    {text}
                  </button>
                ))}
              </div>
            )}
            <EditorContent editor={editor} />
          </div>
        </div>

        {/* Sidebar settings */}
        <div className="space-y-4">
          {/* Visibility */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-card">
            <h2 className="text-sm font-semibold text-slate-900 mb-3">Visibility</h2>
            <div className="space-y-2">
              {visibilityOptions.map(({ value, label, description }) => (
                <label
                  key={value}
                  className={clsx(
                    "flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-colors",
                    visibility === value
                      ? "border-indigo-300 bg-indigo-50"
                      : "border-slate-200 hover:border-slate-300"
                  )}
                >
                  <input
                    type="radio"
                    name="visibility"
                    value={value}
                    checked={visibility === value}
                    onChange={() => setVisibility(value)}
                    className="sr-only"
                  />
                  <div className="flex-1">
                    <p className={clsx("text-sm font-medium", visibility === value ? "text-indigo-700" : "text-slate-900")}>
                      {label}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">{description}</p>
                  </div>
                </label>
              ))}
            </div>

            {/* Tier selector */}
            {visibility === "tier" && tiers.length > 0 && (
              <div className="mt-3">
                <label className="text-xs font-medium text-slate-700 block mb-1">Select tier</label>
                <select
                  value={tierId ?? ""}
                  onChange={(e) => setTierId(e.target.value || null)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">Choose a tier...</option>
                  {tiers.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name} (${t.price}/mo)
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="space-y-2">
            <Button
              fullWidth
              onClick={() => save(true)}
              loading={isPublishing}
            >
              Publish now
            </Button>
            <Button
              fullWidth
              variant="secondary"
              onClick={() => save(false)}
              loading={isSaving}
            >
              Save as draft
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
