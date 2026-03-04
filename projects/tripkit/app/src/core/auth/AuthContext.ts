import { createContext } from "react";
import type { UserProfile } from "@/types/user";
import type { Session } from "@supabase/supabase-js";

export interface AuthContextValue {
  user: UserProfile | null;
  session: Session | null;
  isLoading: boolean;
  signUp: (email: string, password: string, name: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
