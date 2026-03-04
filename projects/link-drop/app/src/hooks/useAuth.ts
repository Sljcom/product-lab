import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import { DEMO_PROFILE } from "@/lib/demo-data";
import type { Profile } from "@/types/drop";
import type { Session, User } from "@supabase/supabase-js";

const IS_DEMO = import.meta.env.VITE_DEMO_MODE === "true";

interface AuthState {
  user: User | null;
  profile: Profile | null;
  session: Session | null;
  loading: boolean;
}

export function useAuth() {
  const [state, setState] = useState<AuthState>({
    user: IS_DEMO ? ({ id: DEMO_PROFILE.id, email: "alex@example.com" } as User) : null,
    profile: IS_DEMO ? DEMO_PROFILE : null,
    session: null,
    loading: !IS_DEMO,
  });

  useEffect(() => {
    if (IS_DEMO) return;

    supabase.auth.getSession().then(({ data: { session } }) => {
      setState((s) => ({
        ...s,
        session,
        user: session?.user ?? null,
        loading: false,
      }));
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setState((s) => ({
        ...s,
        session,
        user: session?.user ?? null,
        loading: false,
      }));
    });

    return () => subscription.unsubscribe();
  }, []);

  const signIn = useCallback(
    async (email: string, password: string) => {
      if (IS_DEMO) {
        setState((s) => ({
          ...s,
          user: { id: DEMO_PROFILE.id, email } as User,
          profile: DEMO_PROFILE,
        }));
        return { error: null };
      }
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      return { error };
    },
    []
  );

  const signUp = useCallback(
    async (email: string, password: string, displayName: string) => {
      if (IS_DEMO) {
        setState((s) => ({
          ...s,
          user: { id: DEMO_PROFILE.id, email } as User,
          profile: { ...DEMO_PROFILE, display_name: displayName },
        }));
        return { error: null };
      }
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { display_name: displayName } },
      });
      return { error };
    },
    []
  );

  const signOut = useCallback(async () => {
    if (IS_DEMO) {
      setState({ user: null, profile: null, session: null, loading: false });
      return;
    }
    await supabase.auth.signOut();
    setState({ user: null, profile: null, session: null, loading: false });
  }, []);

  return {
    ...state,
    isAuthenticated: IS_DEMO ? state.user !== null : !!state.session,
    signIn,
    signUp,
    signOut,
  };
}
