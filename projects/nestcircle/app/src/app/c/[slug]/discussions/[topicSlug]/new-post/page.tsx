"use client";

import { useState, use } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { createPostSchema } from "@/schemas/post";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Card from "@/components/ui/Card";

interface PageProps {
  params: Promise<{ slug: string; topicSlug: string }>;
}

export default function NewPostPage({ params }: PageProps) {
  const { slug, topicSlug } = use(params);
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { router.push("/login"); return; }

    // Get circle and topic IDs
    const { data: circle } = await supabase.from("circles").select("id").eq("slug", slug).single();
    if (!circle) { setError("Circle not found"); return; }

    const { data: topic } = await supabase
      .from("topics")
      .select("id")
      .eq("circle_id", circle.id)
      .eq("slug", topicSlug)
      .single();
    if (!topic) { setError("Topic not found"); return; }

    const result = createPostSchema.safeParse({ title, body, topic_id: topic.id });
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Invalid input");
      return;
    }

    setLoading(true);
    const { error: insertError } = await supabase.from("posts").insert({
      title: result.data.title,
      body: result.data.body,
      topic_id: topic.id,
      circle_id: circle.id,
      author_id: user.id,
    });

    if (insertError) {
      setError(insertError.message);
      setLoading(false);
      return;
    }

    router.push(`/c/${slug}/discussions/${topicSlug}`);
    router.refresh();
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-6">
      <Link
        href={`/c/${slug}/discussions/${topicSlug}`}
        className="mb-4 inline-flex items-center gap-1 text-sm text-stone-500 hover:text-stone-700"
      >
        <ArrowLeft className="h-4 w-4" /> Back to topic
      </Link>

      <Card>
        <h1 className="mb-6 text-xl font-bold text-stone-900">New Post</h1>
        {error && <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            id="title"
            label="Title"
            placeholder="What's on your mind?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={200}
          />
          <Textarea
            id="body"
            label="Content"
            placeholder="Share your thoughts... (Markdown supported)"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={8}
          />
          <div className="flex gap-3">
            <Button type="submit" loading={loading}>Post</Button>
            <Button type="button" variant="ghost" onClick={() => router.back()}>Cancel</Button>
          </div>
        </form>
      </Card>
    </main>
  );
}
