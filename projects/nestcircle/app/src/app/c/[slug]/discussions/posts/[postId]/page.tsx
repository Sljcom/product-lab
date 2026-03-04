import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import Card from "@/components/ui/Card";
import Avatar from "@/components/ui/Avatar";
import Badge from "@/components/ui/Badge";
import { formatRelativeDate } from "@/lib/utils";
import { ArrowLeft, Pin } from "lucide-react";
import Link from "next/link";
import CommentSection from "./CommentSection";
import PostActions from "./PostActions";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface PageProps {
  params: Promise<{ slug: string; postId: string }>;
}

export default async function PostPage({ params }: PageProps) {
  const { slug, postId } = await params;
  const supabase = await createClient();

  const { data: post } = await supabase
    .from("posts")
    .select("*, profiles!posts_author_id_fkey(id, display_name, avatar_url)")
    .eq("id", postId)
    .single();

  if (!post) notFound();

  const authorArr = post.profiles as unknown as { id: string; display_name: string; avatar_url: string | null }[] | null;
  const author = authorArr?.[0] ?? null;

  const { data: { user } } = await supabase.auth.getUser();

  // Check membership
  const { data: circle } = await supabase
    .from("circles")
    .select("id")
    .eq("slug", slug)
    .single();

  let isMember = false;
  let isAdmin = false;
  if (user && circle) {
    const { data: member } = await supabase
      .from("members")
      .select("role")
      .eq("circle_id", circle.id)
      .eq("user_id", user.id)
      .single();
    isMember = !!member;
    isAdmin = member?.role === "owner" || member?.role === "admin";
  }

  // Load comments
  const { data: comments } = await supabase
    .from("comments")
    .select("*, profiles!comments_author_id_fkey(id, display_name, avatar_url)")
    .eq("post_id", postId)
    .order("created_at", { ascending: true });

  return (
    <div className="mx-auto max-w-3xl">
      <Link
        href={`/c/${slug}/discussions`}
        className="mb-4 inline-flex items-center text-sm text-gray-500 hover:text-gray-700"
      >
        <ArrowLeft className="mr-1 h-4 w-4" />
        Back to discussions
      </Link>

      <Card>
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3">
            <Avatar
              src={author?.avatar_url}
              name={author?.display_name ?? "User"}
              size="md"
            />
            <div>
              <div className="flex items-center gap-2">
                {post.is_pinned && (
                  <Badge variant="warning">
                    <Pin className="mr-1 h-3 w-3" />
                    Pinned
                  </Badge>
                )}
              </div>
              <h1 className="text-xl font-bold text-gray-900">{post.title}</h1>
              <p className="text-sm text-gray-500">
                {author?.display_name} &middot; {formatRelativeDate(post.created_at)}
              </p>
            </div>
          </div>
          {(isAdmin || user?.id === author?.id) && (
            <PostActions
              postId={post.id}
              circleSlug={slug}
              isPinned={post.is_pinned}
              isAdmin={isAdmin}
              isAuthor={user?.id === author?.id}
            />
          )}
        </div>

        <div className="mt-4 prose prose-sm max-w-none text-gray-700">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.body}</ReactMarkdown>
        </div>
      </Card>

      <div className="mt-6">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">
          Comments ({comments?.length ?? 0})
        </h2>

        <CommentSection
          postId={postId}
          circleSlug={slug}
          comments={comments ?? []}
          currentUserId={user?.id ?? null}
          isMember={isMember}
          isAdmin={isAdmin}
        />
      </div>
    </div>
  );
}
