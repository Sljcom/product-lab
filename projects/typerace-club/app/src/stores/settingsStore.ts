import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SettingsState {
  soundEnabled: boolean;
  cookieConsent: 'accepted' | 'rejected' | null;
  toggleSound: () => void;
  setCookieConsent: (consent: 'accepted' | 'rejected') => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      soundEnabled: false,
      cookieConsent: null,

      toggleSound: () =>
        set((state) => ({ soundEnabled: !state.soundEnabled })),

      setCookieConsent: (cookieConsent) => set({ cookieConsent }),
    }),
    {
      name: 'typerace-settings',
    },
  ),
);
