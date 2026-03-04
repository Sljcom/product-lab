"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { updateCircle } from "@/app/actions/circle";
import { CIRCLE_CATEGORIES } from "@/lib/constants";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Card from "@/components/ui/Card";
import { Copy, Check, ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { Circle } from "@/types/database";

export default function CircleSettingsPage() {
  const [circle, setCircle] = useState<Circle | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("general");
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const router = useRouter();
  const params = useParams();
  const slug = params.slug as string;
  const supabase = createClient();

  useEffect(() => {
    async function load() {
      const { data } = await supabase
        .from("circles")
        .select("*")
        .eq("slug", slug)
        .single();
      if (data) {
        setCircle(data);
        setName(data.name);
        setDescription(data.description ?? "");
        setCategory(data.category);
      }
    }
    load();
  }, [slug, supabase]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!circle) return;
    setLoading(true);
    setError("");
    setSaved(false);

    const formData = new FormData();
    formData.set("name", name);
    formData.set("description", description);
    formData.set("category", category);

    const result = await updateCircle(circle.id, formData);
    setLoading(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    setSaved(true);
    router.refresh();
    setTimeout(() => setSaved(false), 3000);
  }

  function handleCopyInvite() {
    if (!circle) return;
    navigator.clipboard.writeText(`${window.location.origin}/c/${circle.slug}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  if (!circle) return null;

  return (
    <div className="space-y-6">
      <Link
        href={`/c/${slug}`}
        className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700"
      >
        <ArrowLeft className="mr-1 h-4 w-4" />
        Back to circle
      </Link>

      <Card>
        <h2 className="mb-4 text-lg font-semibold text-gray-900">Circle Settings</h2>

        {error && <div className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
        {saved && <div className="mb-4 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">Settings saved!</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            id="name"
            label="Circle Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            maxLength={100}
          />
          <Textarea
            id="description"
            label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            maxLength={500}
          />
          <div>
            <label htmlFor="category" className="mb-1.5 block text-sm font-medium text-gray-700">
              Category
            </label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              {CIRCLE_CATEGORIES.map((cat) => (
                <option key={cat.value} value={cat.value}>{cat.emoji} {cat.label}</option>
              ))}
            </select>
          </div>
          <div className="flex justify-end">
            <Button type="submit" loading={loading}>Save Changes</Button>
          </div>
        </form>
      </Card>

      <Card>
        <h2 className="mb-2 text-lg font-semibold text-gray-900">Invite Link</h2>
        <p className="mb-4 text-sm text-gray-500">Share this link to invite people to your circle.</p>
        <div className="flex items-center gap-2 rounded-lg bg-gray-50 p-3">
          <code className="flex-1 truncate text-sm text-gray-700">
            {typeof window !== "undefined" ? window.location.origin : ""}/c/{circle.slug}
          </code>
          <Button size="sm" variant="secondary" onClick={handleCopyInvite}>
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          </Button>
        </div>
      </Card>
    </div>
  );
}
