import { create } from 'zustand'
import type { Session, User } from '@supabase/supabase-js'
import type { Profile } from '@/types/profile'

interface AuthState {
  session: Session | null
  user: User | null
  profile: Profile | null
  isPro: boolean
  isLoading: boolean
  setSession: (session: Session | null) => void
  setProfile: (profile: Profile | null) => void
  setLoading: (loading: boolean) => void
  reset: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  session: null,
  user: null,
  profile: null,
  isPro: false,
  isLoading: true,
  setSession: (session) =>
    set({ session, user: session?.user ?? null }),
  setProfile: (profile) =>
    set({ profile, isPro: profile?.is_pro ?? false }),
  setLoading: (isLoading) => set({ isLoading }),
  reset: () =>
    set({ session: null, user: null, profile: null, isPro: false, isLoading: false }),
}))
