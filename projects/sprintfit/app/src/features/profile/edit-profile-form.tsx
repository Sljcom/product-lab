"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";
import { updateProfileSchema } from "@/lib/validations";
import { useAuth } from "@/features/auth/use-auth";
import { useToast } from "@/components/ui/toast";
import { useState, type FormEvent } from "react";

export function EditProfileForm() {
  const { profile, refreshProfile } = useAuth();
  const { showToast } = useToast();
  const [displayName, setDisplayName] = useState(profile?.display_name ?? "");
  const [bio, setBio] = useState(profile?.bio ?? "");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const supabase = createClient();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const result = updateProfileSchema.safeParse({ display_name: displayName, bio: bio || undefined });
    if (!result.success) {
      showToast(result.error.issues[0]?.message ?? "Invalid input", "error");
      return;
    }

    setIsSubmitting(true);
    const { error } = await supabase
      .from("profiles")
      .update({
        display_name: result.data.display_name,
        bio: result.data.bio ?? null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", profile?.id ?? "");

    setIsSubmitting(false);

    if (error) {
      showToast("Failed to update profile", "error");
      return;
    }

    showToast("Profile updated!");
    await refreshProfile();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Display Name"
        value={displayName}
        onChange={(e) => setDisplayName(e.target.value)}
        required
        maxLength={50}
      />
      <div>
        <label htmlFor="bio" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Bio (optional)
        </label>
        <textarea
          id="bio"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100"
          rows={3}
          maxLength={200}
          placeholder="Tell us about yourself..."
        />
      </div>
      <Button type="submit" isLoading={isSubmitting}>
        Save Changes
      </Button>
    </form>
  );
}
