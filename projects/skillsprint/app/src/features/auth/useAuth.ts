import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { useAuthStore } from "@/stores/authStore";
import type { UserProfile } from "@/types/user";

export function useAuth() {
  const navigate = useNavigate();
  const { setUser, setProfile, setLoading, reset } = useAuthStore();

  const fetchProfile = useCallback(
    async (userId: string) => {
      const { data } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .single();
      if (data) {
        setProfile(data as UserProfile);
      }
    },
    [setProfile]
  );

  const signUpWithEmail = useCallback(
    async (email: string, password: string, displayName: string) => {
      setLoading(true);
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { display_name: displayName } },
      });
      setLoading(false);
      if (error) throw error;
      if (data.user) {
        setUser(data.user);
        await fetchProfile(data.user.id);
        navigate("/dashboard");
      }
    },
    [setLoading, setUser, fetchProfile, navigate]
  );

  const signInWithEmail = useCallback(
    async (email: string, password: string) => {
      setLoading(true);
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      setLoading(false);
      if (error) throw error;
      if (data.user) {
        setUser(data.user);
        await fetchProfile(data.user.id);
        navigate("/dashboard");
      }
    },
    [setLoading, setUser, fetchProfile, navigate]
  );

  const signInWithGoogle = useCallback(async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
    if (error) throw error;
  }, []);

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
    reset();
    navigate("/");
  }, [reset, navigate]);

  return {
    signUpWithEmail,
    signInWithEmail,
    signInWithGoogle,
    signOut,
    fetchProfile,
  };
}
