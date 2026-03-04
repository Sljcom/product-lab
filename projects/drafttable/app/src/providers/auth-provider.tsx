import { useEffect } from "react";
import type { ReactNode } from "react";
import { supabase } from "@/lib/supabase";
import { useAuthStore } from "@/stores/auth-store";
import type { UserProfile } from "@/types/user";
import { Spinner } from "@/components/ui/spinner";

interface AuthProviderProps {
  children: ReactNode;
}

async function loadProfile(userId: string): Promise<UserProfile | null> {
  const { data } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single();
  return data as UserProfile | null;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const { setUser, setSession, setProfile, setLoading, clear } =
    useAuthStore();

  useEffect(() => {
    async function initAuth() {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (session) {
        setSession(session);
        setUser(session.user);
        const profile = await loadProfile(session.user.id);
        setProfile(profile);
      }

      setLoading(false);
    }

    void initAuth();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session) {
        setSession(session);
        setUser(session.user);
        const profile = await loadProfile(session.user.id);
        setProfile(profile);
      } else {
        clear();
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [setUser, setSession, setProfile, setLoading, clear]);

  const isLoading = useAuthStore((state) => state.isLoading);

  if (isLoading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return <>{children}</>;
}
