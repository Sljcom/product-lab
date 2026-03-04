"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { createPost } from "@/app/actions/post";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Card from "@/components/ui/Card";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { Topic } from "@/types/database";

export default function NewPostPage() {
  const [topics, setTopics] = useState<Topic[]>([]);
  const [topicId, setTopicId] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const params = useParams();
  const slug = params.slug as string;
  const supabase = createClient();

  useEffect(() => {
    async function loadTopics() {
      const { data: circle } = await supabase
        .from("circles")
        .select("id")
        .eq("slug", slug)
        .single();

      if (!circle) return;

      const { data } = await supabase
        .from("topics")
        .select("*")
        .eq("circle_id", circle.id)
        .order("sort_order", { ascending: true });

      if (data) {
        setTopics(data);
        if (data.length > 0 && data[0]) setTopicId(data[0].id);
      }
    }
    loadTopics();
  }, [slug, supabase]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const formData = new FormData();
    formData.set("topic_id", topicId);
    formData.set("title", title);
    formData.set("body", body);

    const result = await createPost(slug, formData);
    setLoading(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    if (result.id) {
      router.push(`/c/${slug}/discussions/posts/${result.id}`);
    } else {
      router.push(`/c/${slug}/discussions`);
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Link
        href={`/c/${slug}/discussions`}
        className="mb-4 inline-flex items-center text-sm text-gray-500 hover:text-gray-700"
      >
        <ArrowLeft className="mr-1 h-4 w-4" />
        Back to discussions
      </Link>

      <Card>
        <h1 className="mb-6 text-xl font-bold text-gray-900">New Post</h1>

        {error && (
          <div className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="topic" className="mb-1.5 block text-sm font-medium text-gray-700">
              Topic
            </label>
            <select
              id="topic"
              value={topicId}
              onChange={(e) => setTopicId(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              {topics.map((t) => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </select>
          </div>

          <Input
            id="title"
            label="Title"
            placeholder="Post title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            maxLength={200}
          />

          <Textarea
            id="body"
            label="Body"
            placeholder="Write your post... (Markdown supported)"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            required
            rows={8}
            maxLength={10000}
          />

          <div className="flex justify-end gap-2">
            <Button variant="secondary" type="button" onClick={() => router.back()}>
              Cancel
            </Button>
            <Button type="submit" loading={loading} disabled={!title.trim() || !body.trim()}>
              Post
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
