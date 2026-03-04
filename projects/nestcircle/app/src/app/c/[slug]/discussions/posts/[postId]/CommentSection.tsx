"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createComment, deleteComment } from "@/app/actions/post";
import Avatar from "@/components/ui/Avatar";
import Button from "@/components/ui/Button";
import Textarea from "@/components/ui/Textarea";
import { formatRelativeDate } from "@/lib/utils";
import { Trash2 } from "lucide-react";

interface CommentData {
  id: string;
  body: string;
  author_id: string;
  parent_id: string | null;
  created_at: string;
  profiles: { id: string; display_name: string; avatar_url: string | null } | null;
}

interface CommentSectionProps {
  postId: string;
  circleSlug: string;
  comments: CommentData[];
  currentUserId: string | null;
  isMember: boolean;
  isAdmin: boolean;
}

function CommentSection({ postId, circleSlug, comments, currentUserId, isMember, isAdmin }: CommentSectionProps) {
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!body.trim()) return;

    setLoading(true);
    setError("");

    const formData = new FormData();
    formData.set("body", body);

    const result = await createComment(postId, circleSlug, formData);
    setLoading(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    setBody("");
    router.refresh();
  }

  async function handleDelete(commentId: string) {
    if (!confirm("Delete this comment?")) return;
    await deleteComment(commentId, circleSlug);
    router.refresh();
  }

  return (
    <div className="space-y-4">
      {comments.map((comment) => {
        const author = comment.profiles;
        const canDelete = isAdmin || comment.author_id === currentUserId;

        return (
          <div key={comment.id} className="flex gap-3 rounded-lg bg-white p-4 shadow-sm">
            <Avatar
              src={author?.avatar_url}
              name={author?.display_name ?? "User"}
              size="sm"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between">
                <p className="text-sm">
                  <span className="font-medium text-gray-900">{author?.display_name}</span>
                  <span className="ml-2 text-gray-400">{formatRelativeDate(comment.created_at)}</span>
                </p>
                {canDelete && (
                  <button
                    onClick={() => handleDelete(comment.id)}
                    className="rounded p-1 text-gray-300 hover:bg-gray-100 hover:text-red-500"
                    aria-label="Delete comment"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
              <p className="mt-1 text-sm text-gray-700 whitespace-pre-wrap">{comment.body}</p>
            </div>
          </div>
        );
      })}

      {comments.length === 0 && (
        <p className="py-4 text-center text-sm text-gray-400">No comments yet. Be the first!</p>
      )}

      {isMember ? (
        <form onSubmit={handleSubmit} className="mt-4">
          {error && (
            <div className="mb-2 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>
          )}
          <Textarea
            placeholder="Write a comment..."
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={3}
            maxLength={5000}
          />
          <div className="mt-2 flex justify-end">
            <Button size="sm" type="submit" loading={loading} disabled={!body.trim()}>
              Comment
            </Button>
          </div>
        </form>
      ) : (
        <p className="mt-4 text-center text-sm text-gray-500">
          Join this circle to comment on posts.
        </p>
      )}
    </div>
  );
}

export default CommentSection;
