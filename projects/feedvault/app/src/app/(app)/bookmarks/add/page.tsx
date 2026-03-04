"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";

export default function AddBookmarkPage() {
  const router = useRouter();
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/bookmarks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, title: title || undefined, description: description || undefined }),
      });
      const data: unknown = await res.json();
      if (!res.ok) {
        const err = data as { error: string };
        throw new Error(err.error);
      }
      toast.success("Bookmark saved");
      router.push("/bookmarks");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save bookmark");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-8">
      <h1 className="text-xl font-semibold text-gray-900 mb-6">Add Bookmark</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="URL"
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          required
          placeholder="https://example.com/article"
        />
        <Input
          label="Title (optional)"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Auto-detected from page if empty"
        />
        <Textarea
          label="Notes (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Why are you saving this?"
          rows={3}
        />
        <div className="flex gap-3">
          <Button type="button" variant="secondary" onClick={() => router.back()} className="flex-1">
            Cancel
          </Button>
          <Button type="submit" variant="primary" isLoading={loading} className="flex-1">
            Save Bookmark
          </Button>
        </div>
      </form>
    </div>
  );
}
