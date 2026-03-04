import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '../types/user';

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isGuest: boolean;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  setGuest: (guest: boolean) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isLoading: true,
      isGuest: true,
      setUser: (user) => set({ user, isGuest: !user }),
      setLoading: (isLoading) => set({ isLoading }),
      setGuest: (isGuest) => set({ isGuest }),
      logout: () => set({ user: null, isGuest: true }),
    }),
    {
      name: 'auth-store',
    }
  )
);
