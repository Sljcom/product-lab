import { create } from "zustand";
import type { AuthUser, Profile } from "@/types/user";

interface AuthStore {
  user: AuthUser | null;
  isLoading: boolean;
  setUser: (user: AuthUser | null) => void;
  setLoading: (loading: boolean) => void;
  updateProfile: (profile: Partial<Profile>) => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  isLoading: true,

  setUser: (user) => set({ user, isLoading: false }),
  setLoading: (isLoading) => set({ isLoading }),
  updateProfile: (updates) =>
    set((state) => {
      if (!state.user) return state;
      return {
        user: {
          ...state.user,
          profile: { ...state.user.profile, ...updates },
        },
      };
    }),
}));
