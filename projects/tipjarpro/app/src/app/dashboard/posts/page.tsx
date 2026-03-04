"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, Pencil, Trash2, Lock, Globe, FileText } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

interface Post {
  id: string;
  title: string;
  visibility: string;
  published_at: string | null;
  created_at: string;
}

export default function PostsPage() {
  const supabase = createClient();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPosts();
  }, []);

  async function loadPosts() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    const { data } = await supabase
      .from("posts")
      .select("id, title, visibility, published_at, created_at")
      .eq("creator_id", user.id)
      .order("created_at", { ascending: false });
    setPosts(data ?? []);
    setLoading(false);
  }

  async function deletePost(id: string) {
    if (!confirm("Delete this post?")) return;
    await supabase.from("posts").delete().eq("id", id);
    loadPosts();
  }

  const visibilityLabel = {
    public: "Public",
    supporters: "Supporters",
    tier: "Tier only",
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900">Posts</h1>
          <p className="text-slate-500 text-sm mt-1">Share updates, exclusive content, and behind-the-scenes</p>
        </div>
        <Link
          href="/dashboard/posts/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors"
        >
          <Plus size={16} aria-hidden="true" />
          New post
        </Link>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-20 bg-slate-100 rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : posts.length === 0 ? (
        <Card>
          <div className="text-center py-12">
            <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mx-auto mb-4">
              <FileText size={24} className="text-indigo-400" aria-hidden="true" />
            </div>
            <h2 className="font-display font-semibold text-slate-900 mb-1">No posts yet</h2>
            <p className="text-sm text-slate-500 mb-4 max-w-xs mx-auto">
              Post updates, exclusive content, or behind-the-scenes to reward your supporters.
            </p>
            <Link
              href="/dashboard/posts/new"
              className="inline-flex items-center gap-2 mx-auto px-5 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors"
            >
              <Plus size={16} aria-hidden="true" />
              Write your first post
            </Link>
          </div>
        </Card>
      ) : (
        <div className="space-y-3" role="list">
          {posts.map((post) => (
            <Card key={post.id} className="flex items-center gap-4" role="listitem">
              <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center shrink-0">
                {post.visibility === "public"
                  ? <Globe size={15} className="text-slate-500" aria-hidden="true" />
                  : <Lock size={15} className="text-indigo-400" aria-hidden="true" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-slate-900 text-sm truncate">{post.title}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <Badge variant={post.visibility === "public" ? "default" : "indigo"}>
                    {visibilityLabel[post.visibility as keyof typeof visibilityLabel] ?? post.visibility}
                  </Badge>
                  <span className="text-xs text-slate-400">
                    {post.published_at
                      ? new Date(post.published_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
                      : "Draft"}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <Link
                  href={`/dashboard/posts/${post.id}/edit`}
                  className="p-2 text-slate-400 hover:text-indigo-600 transition-colors rounded-lg hover:bg-indigo-50"
                  aria-label="Edit post"
                >
                  <Pencil size={15} aria-hidden="true" />
                </Link>
                <button
                  onClick={() => deletePost(post.id)}
                  className="p-2 text-slate-400 hover:text-red-500 transition-colors rounded-lg hover:bg-red-50"
                  aria-label="Delete post"
                >
                  <Trash2 size={15} aria-hidden="true" />
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
