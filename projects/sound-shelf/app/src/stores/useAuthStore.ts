import { create } from "zustand";
import type { UserProfile, SubscriptionPlan } from "@/types/user";

interface AuthState {
  user: UserProfile | null;
  plan: SubscriptionPlan;
  isLoading: boolean;
  setUser: (user: UserProfile | null) => void;
  setPlan: (plan: SubscriptionPlan) => void;
  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  plan: "free",
  isLoading: true,
  setUser: (user) => set({ user }),
  setPlan: (plan) => set({ plan }),
  setLoading: (isLoading) => set({ isLoading }),
}));
