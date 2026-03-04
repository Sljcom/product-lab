import { supabase, isSupabaseConfigured } from "./supabase";
import type { AuthUser, Profile } from "@/types/user";

/**
 * Fetches the profile for a user ID, mapping DB columns to our Profile type.
 */
async function fetchProfile(userId: string): Promise<Profile | null> {
  if (!supabase) return null;
  const { data } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single();
  if (!data) return null;
  return {
    id: data.id as string,
    displayName: data.display_name as string,
    avatarUrl: `https://api.dicebear.com/8.x/thumbs/svg?seed=${data.avatar_seed as string}`,
    createdAt: data.created_at as string,
    subscriptionTier: (data.plan as Profile["subscriptionTier"]) ?? "free",
  };
}

/**
 * Gets the current authenticated user with their profile.
 */
export async function getCurrentUser(): Promise<AuthUser | null> {
  if (!isSupabaseConfigured() || !supabase) return null;
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const profile = await fetchProfile(user.id);
  if (!profile) return null;
  return { id: user.id, email: user.email ?? "", profile };
}

/**
 * Signs up with email, password, and display name.
 */
export async function signUp(
  email: string,
  password: string,
  displayName: string,
): Promise<{ user: AuthUser | null; error: string | null }> {
  if (!supabase) return { user: null, error: "Supabase not configured" };
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { display_name: displayName } },
  });
  if (error) return { user: null, error: error.message };
  if (!data.user) return { user: null, error: "Signup succeeded but no user returned" };
  // Profile is auto-created by the trigger
  const profile = await fetchProfile(data.user.id);
  if (!profile) return { user: null, error: "Profile creation failed" };
  return { user: { id: data.user.id, email: data.user.email ?? "", profile }, error: null };
}

/**
 * Signs in with email and password.
 */
export async function signIn(
  email: string,
  password: string,
): Promise<{ user: AuthUser | null; error: string | null }> {
  if (!supabase) return { user: null, error: "Supabase not configured" };
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { user: null, error: error.message };
  if (!data.user) return { user: null, error: "Login failed" };
  const profile = await fetchProfile(data.user.id);
  if (!profile) return { user: null, error: "Profile not found" };
  return { user: { id: data.user.id, email: data.user.email ?? "", profile }, error: null };
}

/**
 * Signs in with Google OAuth.
 */
export async function signInWithGoogle(): Promise<{ error: string | null }> {
  if (!supabase) return { error: "Supabase not configured" };
  const { error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: `${window.location.origin}` },
  });
  if (error) return { error: error.message };
  return { error: null };
}

/**
 * Signs out.
 */
export async function signOut(): Promise<void> {
  if (!supabase) return;
  await supabase.auth.signOut();
}

/**
 * Updates the user's display name.
 */
export async function updateDisplayName(displayName: string): Promise<{ error: string | null }> {
  if (!supabase) return { error: "Supabase not configured" };
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };
  const { error } = await supabase
    .from("profiles")
    .update({ display_name: displayName })
    .eq("id", user.id);
  if (error) return { error: error.message };
  return { error: null };
}

/**
 * Deletes the user's account and all data.
 */
export async function deleteAccount(): Promise<{ error: string | null }> {
  if (!supabase) return { error: "Supabase not configured" };
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };
  // Delete all user data (cascading from profiles FK)
  const { error } = await supabase.from("profiles").delete().eq("id", user.id);
  if (error) return { error: error.message };
  await supabase.auth.signOut();
  return { error: null };
}

/**
 * Exports all user data as JSON.
 */
export async function exportUserData(): Promise<{
  data: Record<string, unknown> | null;
  error: string | null;
}> {
  if (!supabase) return { data: null, error: "Supabase not configured" };
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { data: null, error: "Not authenticated" };

  const [profile, beats, votes] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", user.id).single(),
    supabase.from("beats").select("*").eq("user_id", user.id),
    supabase.from("beat_votes").select("*").eq("user_id", user.id),
  ]);

  return {
    data: {
      exportDate: new Date().toISOString(),
      profile: profile.data,
      beats: beats.data,
      votes: votes.data,
    },
    error: null,
  };
}

/**
 * Listens for auth state changes.
 */
export function onAuthStateChange(
  callback: (user: AuthUser | null) => void,
): (() => void) | undefined {
  if (!supabase) return undefined;
  const { data: { subscription } } = supabase.auth.onAuthStateChange(
    async (_event, session) => {
      if (session?.user) {
        const profile = await fetchProfile(session.user.id);
        if (profile) {
          callback({
            id: session.user.id,
            email: session.user.email ?? "",
            profile,
          });
        } else {
          callback(null);
        }
      } else {
        callback(null);
      }
    },
  );
  return () => subscription.unsubscribe();
}
