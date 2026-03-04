import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { SubscriptionPlan } from "@/types/settings";

interface AuthStoreState {
  isLoggedIn: boolean;
  userId: string | null;
  email: string | null;
  isPro: boolean;
  plan: SubscriptionPlan;
  subscriptionId: string | null;

  setAuth: (data: { userId: string; email: string }) => void;
  clearAuth: () => void;
  setPro: (plan: SubscriptionPlan, subscriptionId: string) => void;
  clearPro: () => void;
}

export const useAuthStore = create<AuthStoreState>()(
  persist(
    (set) => ({
      isLoggedIn: false,
      userId: null,
      email: null,
      isPro: false,
      plan: "free" as SubscriptionPlan,
      subscriptionId: null,

      setAuth: ({ userId, email }) =>
        set({ isLoggedIn: true, userId, email }),
      clearAuth: () =>
        set({
          isLoggedIn: false,
          userId: null,
          email: null,
          isPro: false,
          plan: "free",
          subscriptionId: null,
        }),
      setPro: (plan, subscriptionId) =>
        set({ isPro: true, plan, subscriptionId }),
      clearPro: () =>
        set({ isPro: false, plan: "free", subscriptionId: null }),
    }),
    {
      name: "nudgehabit-auth",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
