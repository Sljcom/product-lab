import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import Card from "@/components/ui/Card";
import Avatar from "@/components/ui/Avatar";
import Badge from "@/components/ui/Badge";
import { formatRelativeDate } from "@/lib/utils";
import { MessageSquare, Pin, Plus } from "lucide-react";

export default async function DiscussionsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: circle } = await supabase
    .from("circles")
    .select("id")
    .eq("slug", slug)
    .single();

  if (!circle) return null;

  const { data: { user } } = await supabase.auth.getUser();

  let isMember = false;
  if (user) {
    const { data: member } = await supabase
      .from("members")
      .select("id")
      .eq("circle_id", circle.id)
      .eq("user_id", user.id)
      .single();
    isMember = !!member;
  }

  const { data: topics } = await supabase
    .from("topics")
    .select("*")
    .eq("circle_id", circle.id)
    .order("sort_order", { ascending: true });

  // Get recent posts per topic
  const { data: recentPosts } = await supabase
    .from("posts")
    .select("id, title, topic_id, created_at, is_pinned, author_id, profiles!posts_author_id_fkey(display_name, avatar_url)")
    .eq("circle_id", circle.id)
    .order("is_pinned", { ascending: false })
    .order("created_at", { ascending: false })
    .limit(50);

  const postsByTopic = new Map<string, typeof recentPosts>();
  for (const post of recentPosts ?? []) {
    const existing = postsByTopic.get(post.topic_id) ?? [];
    existing.push(post);
    postsByTopic.set(post.topic_id, existing);
  }

  return (
    <div>
      {isMember && (
        <div className="mb-6 flex justify-end">
          <Link
            href={`/c/${slug}/discussions/new-post`}
            className="inline-flex items-center rounded-lg bg-amber-600 px-4 py-2 text-sm font-medium text-white hover:bg-amber-700"
          >
            <Plus className="mr-2 h-4 w-4" />
            New Post
          </Link>
        </div>
      )}

      {!topics || topics.length === 0 ? (
        <Card className="text-center">
          <p className="py-8 text-gray-500">No discussion topics yet.</p>
        </Card>
      ) : (
        <div className="space-y-6">
          {topics.map((topic) => {
            const topicPosts = postsByTopic.get(topic.id) ?? [];
            return (
              <div key={topic.id}>
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">{topic.name}</h2>
                    {topic.description && (
                      <p className="text-sm text-gray-500">{topic.description}</p>
                    )}
                  </div>
                  <span className="text-sm text-gray-400">
                    {topicPosts.length} {topicPosts.length === 1 ? "post" : "posts"}
                  </span>
                </div>

                {topicPosts.length === 0 ? (
                  <Card padding="sm">
                    <p className="py-4 text-center text-sm text-gray-400">
                      No posts in this topic yet. Be the first!
                    </p>
                  </Card>
                ) : (
                  <div className="space-y-2">
                    {topicPosts.slice(0, 5).map((post) => {
                      const profileArr = post.profiles as unknown as { display_name: string; avatar_url: string | null }[] | null;
                      const author = profileArr?.[0] ?? null;
                      return (
                        <Link key={post.id} href={`/c/${slug}/discussions/posts/${post.id}`}>
                          <Card padding="sm" className="transition-shadow hover:shadow-md">
                            <div className="flex items-center gap-3">
                              <Avatar
                                src={author?.avatar_url}
                                name={author?.display_name ?? "User"}
                                size="sm"
                              />
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2">
                                  {post.is_pinned && <Pin className="h-3 w-3 text-amber-600" />}
                                  <h3 className="truncate text-sm font-medium text-gray-900">
                                    {post.title}
                                  </h3>
                                </div>
                                <p className="text-xs text-gray-500">
                                  {author?.display_name} &middot; {formatRelativeDate(post.created_at)}
                                </p>
                              </div>
                            </div>
                          </Card>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
