import { create } from "zustand";
import type { Profile } from "@/types/profile";
import { DEMO_MODE } from "@/lib/supabase";
import { DEMO_PROFILE } from "@/lib/demo-data";

interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  profile: Profile | null;
  isPro: boolean;
  login: (profile: Profile) => void;
  logout: () => void;
  updateProfile: (updates: Partial<Profile>) => void;
  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: DEMO_MODE,
  isLoading: !DEMO_MODE,
  profile: DEMO_MODE ? DEMO_PROFILE : null,
  isPro: false,
  login: (profile) => set({ isAuthenticated: true, profile, isPro: profile.is_pro }),
  logout: () => set({ isAuthenticated: false, profile: null, isPro: false }),
  updateProfile: (updates) =>
    set((state) => ({
      profile: state.profile ? { ...state.profile, ...updates } : null,
    })),
  setLoading: (isLoading) => set({ isLoading }),
}));
