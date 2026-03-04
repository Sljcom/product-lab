import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { Plus, Pin, ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import Card from "@/components/ui/Card";
import Avatar from "@/components/ui/Avatar";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { formatRelativeDate } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string; topicSlug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug, topicSlug } = await params;
  const supabase = await createClient();
  const { data: circle } = await supabase.from("circles").select("name").eq("slug", slug).single();
  const { data: topic } = await supabase
    .from("topics")
    .select("name, circle_id")
    .eq("slug", topicSlug)
    .single();
  return { title: topic ? `${topic.name} — ${circle?.name}` : "Topic" };
}

export default async function TopicPage({ params }: PageProps) {
  const { slug, topicSlug } = await params;
  const supabase = await createClient();

  const { data: circle } = await supabase.from("circles").select("id, name").eq("slug", slug).single();
  if (!circle) notFound();

  const { data: topic } = await supabase
    .from("topics")
    .select("*")
    .eq("circle_id", circle.id)
    .eq("slug", topicSlug)
    .single();
  if (!topic) notFound();

  const { data: { user } } = await supabase.auth.getUser();
  let isMember = false;
  if (user) {
    const { data: membership } = await supabase
      .from("members")
      .select("id")
      .eq("circle_id", circle.id)
      .eq("user_id", user.id)
      .single();
    isMember = !!membership;
  }

  const { data: posts } = await supabase
    .from("posts")
    .select("id, title, body, is_pinned, created_at, profiles!posts_author_id_fkey(display_name, avatar_url)")
    .eq("topic_id", topic.id)
    .order("is_pinned", { ascending: false })
    .order("created_at", { ascending: false });

  // Get comment counts
  const postIds = posts?.map((p) => p.id) ?? [];
  const commentCounts: Record<string, number> = {};
  if (postIds.length > 0) {
    for (const postId of postIds) {
      const { count } = await supabase
        .from("comments")
        .select("id", { count: "exact", head: true })
        .eq("post_id", postId);
      commentCounts[postId] = count ?? 0;
    }
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-6">
      <Link
        href={`/c/${slug}`}
        className="mb-4 inline-flex items-center gap-1 text-sm text-stone-500 hover:text-stone-700"
      >
        <ArrowLeft className="h-4 w-4" /> Back to {circle.name}
      </Link>

      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">{topic.name}</h1>
          {topic.description && <p className="mt-1 text-stone-600">{topic.description}</p>}
        </div>
        {isMember && (
          <Link href={`/c/${slug}/discussions/${topicSlug}/new-post`}>
            <Button size="sm">
              <Plus className="mr-1.5 h-4 w-4" /> New Post
            </Button>
          </Link>
        )}
      </div>

      <div className="space-y-3">
        {posts?.map((post) => (
          <Link key={post.id} href={`/c/${slug}/discussions/posts/${post.id}`}>
            <Card padding="sm" className="transition-shadow hover:shadow-md">
              <div className="flex items-start gap-3">
                <Avatar
                  src={(post.profiles as any)?.avatar_url}
                  name={(post.profiles as any)?.display_name ?? ""}
                  size="sm"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-stone-900 truncate">{post.title}</h3>
                    {post.is_pinned && (
                      <Badge variant="warning">
                        <Pin className="mr-1 h-3 w-3" /> Pinned
                      </Badge>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-stone-500 line-clamp-2">{post.body}</p>
                  <div className="mt-2 flex items-center gap-3 text-xs text-stone-400">
                    <span>{(post.profiles as any)?.display_name}</span>
                    <span>{formatRelativeDate(post.created_at)}</span>
                    <span>{commentCounts[post.id] ?? 0} comments</span>
                  </div>
                </div>
              </div>
            </Card>
          </Link>
        ))}
        {(!posts || posts.length === 0) && (
          <Card className="py-12 text-center">
            <p className="text-stone-500">No posts in this topic yet. Be the first to start a discussion!</p>
          </Card>
        )}
      </div>
    </main>
  );
}
