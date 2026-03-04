import { useState } from "react";
import { supabase } from "@/lib/supabase";

const IS_DEMO = import.meta.env.VITE_DEMO_MODE === "true";

const demoFollowedIds = new Set<string>();

export function useFollow(dropId: string, userId?: string) {
  const [isFollowing, setIsFollowing] = useState(
    IS_DEMO ? demoFollowedIds.has(dropId) : false
  );
  const [loading, setLoading] = useState(false);

  async function toggleFollow() {
    if (!userId) return;
    setLoading(true);

    if (IS_DEMO) {
      if (isFollowing) {
        demoFollowedIds.delete(dropId);
      } else {
        demoFollowedIds.add(dropId);
      }
      setIsFollowing(!isFollowing);
      setLoading(false);
      return;
    }

    if (isFollowing) {
      await supabase
        .from("follows")
        .delete()
        .eq("follower_id", userId)
        .eq("drop_id", dropId);
      setIsFollowing(false);
    } else {
      await supabase
        .from("follows")
        .insert({ follower_id: userId, drop_id: dropId });
      setIsFollowing(true);
    }
    setLoading(false);
  }

  return { isFollowing, toggleFollow, loading };
}
