import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { StrategyType } from '@/types/strategy';

interface Toast {
  message: string;
  type: 'success' | 'error' | 'info';
}

interface AppState {
  selectedStrategy: StrategyType;
  extraPayment: number;
  showCelebration: boolean;
  celebrationBadgeId: string | null;
  celebrationMessage: string | null;
  toasts: Toast[];
  setSelectedStrategy: (strategy: StrategyType) => void;
  /** Alias for setSelectedStrategy */
  setStrategy: (strategy: StrategyType) => void;
  setExtraPayment: (amount: number) => void;
  triggerCelebration: (badgeId: string) => void;
  dismissCelebration: () => void;
  addToast: (toast: Toast) => void;
  removeToast: (index: number) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      selectedStrategy: 'avalanche',
      extraPayment: 0,
      showCelebration: false,
      celebrationBadgeId: null,
      celebrationMessage: null,
      toasts: [],
      setSelectedStrategy: (strategy) => set({ selectedStrategy: strategy }),
      setStrategy: (strategy) => set({ selectedStrategy: strategy }),
      setExtraPayment: (amount) => set({ extraPayment: amount }),
      triggerCelebration: (badgeId) => set({ showCelebration: true, celebrationBadgeId: badgeId }),
      dismissCelebration: () => set({ showCelebration: false, celebrationBadgeId: null, celebrationMessage: null }),
      addToast: (toast) => set((state) => ({ toasts: [...state.toasts, toast] })),
      removeToast: (index) => set((state) => ({ toasts: state.toasts.filter((_, i) => i !== index) })),
    }),
    {
      name: 'debtfree-preferences',
      partialize: (state) => ({
        selectedStrategy: state.selectedStrategy,
        extraPayment: state.extraPayment,
      }),
    },
  ),
);
