"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export default function AddFeedPage() {
  const router = useRouter();
  const [url, setUrl] = useState("");
  const [folder, setFolder] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/feeds", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, folder: folder || undefined }),
      });
      const data: unknown = await res.json();
      if (!res.ok) {
        const err = data as { error: string };
        throw new Error(err.error);
      }
      toast.success("Feed added successfully");
      router.push("/feed");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to add feed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-8">
      <h1 className="text-xl font-semibold text-gray-900 mb-6">Add RSS Feed</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Feed or website URL"
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          required
          placeholder="https://example.com or https://example.com/feed"
          hint="We'll automatically discover the feed URL if you enter a website address."
        />
        <Input
          label="Folder (optional)"
          type="text"
          value={folder}
          onChange={(e) => setFolder(e.target.value)}
          placeholder="e.g. Tech, News, Design"
        />
        <div className="flex gap-3">
          <Button type="button" variant="secondary" onClick={() => router.back()} className="flex-1">
            Cancel
          </Button>
          <Button type="submit" variant="primary" isLoading={loading} className="flex-1">
            Add Feed
          </Button>
        </div>
      </form>
    </div>
  );
}
