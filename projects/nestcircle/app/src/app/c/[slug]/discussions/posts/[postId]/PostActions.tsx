"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { togglePinPost, deletePost } from "@/app/actions/post";
import { DropdownMenu, DropdownItem } from "@/components/ui/DropdownMenu";
import { MoreVertical, Pin, Trash2 } from "lucide-react";

interface PostActionsProps {
  postId: string;
  circleSlug: string;
  isPinned: boolean;
  isAdmin: boolean;
  isAuthor: boolean;
}

function PostActions({ postId, circleSlug, isPinned, isAdmin, isAuthor }: PostActionsProps) {
  const router = useRouter();

  async function handlePin() {
    await togglePinPost(postId, circleSlug, isPinned);
    router.refresh();
  }

  async function handleDelete() {
    if (!confirm("Delete this post? This cannot be undone.")) return;
    await deletePost(postId, circleSlug);
    router.push(`/c/${circleSlug}/discussions`);
  }

  return (
    <DropdownMenu
      trigger={
        <button className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600">
          <MoreVertical className="h-5 w-5" />
        </button>
      }
    >
      {isAdmin && (
        <DropdownItem onClick={handlePin}>
          <Pin className="mr-2 h-4 w-4" />
          {isPinned ? "Unpin post" : "Pin post"}
        </DropdownItem>
      )}
      {(isAdmin || isAuthor) && (
        <DropdownItem onClick={handleDelete} danger>
          <Trash2 className="mr-2 h-4 w-4" />
          Delete post
        </DropdownItem>
      )}
    </DropdownMenu>
  );
}

export default PostActions;
