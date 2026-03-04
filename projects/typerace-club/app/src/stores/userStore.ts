import { create } from 'zustand';
import type { User, Session } from '@supabase/supabase-js';

interface UserState {
  user: User | null;
  session: Session | null;
  username: string | null;
  wpmBest: number;
  isPro: boolean;
  streakCurrent: number;
  streakBest: number;
  lastRaceDate: string | null;
  isLoading: boolean;

  setUser: (user: User | null, session: Session | null) => void;
  setProfile: (data: {
    username: string;
    wpmBest: number;
    isPro: boolean;
    streakCurrent: number;
    streakBest: number;
    lastRaceDate: string | null;
  }) => void;
  setLoading: (loading: boolean) => void;
  logout: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  user: null,
  session: null,
  username: null,
  wpmBest: 0,
  isPro: false,
  streakCurrent: 0,
  streakBest: 0,
  lastRaceDate: null,
  isLoading: true,

  setUser: (user, session) => set({ user, session }),

  setProfile: (data) =>
    set({
      username: data.username,
      wpmBest: data.wpmBest,
      isPro: data.isPro,
      streakCurrent: data.streakCurrent,
      streakBest: data.streakBest,
      lastRaceDate: data.lastRaceDate,
    }),

  setLoading: (isLoading) => set({ isLoading }),

  logout: () =>
    set({
      user: null,
      session: null,
      username: null,
      wpmBest: 0,
      isPro: false,
      streakCurrent: 0,
      streakBest: 0,
      lastRaceDate: null,
    }),
}));
