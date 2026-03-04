import { create } from 'zustand'

type Theme = 'light' | 'dark'

const THEME_KEY = 'draftpilot-theme'

function loadTheme(): Theme {
  try {
    const stored = localStorage.getItem(THEME_KEY)
    if (stored === 'dark' || stored === 'light') return stored
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark'
  } catch {
    // ignore
  }
  return 'light'
}

interface SettingsState {
  theme: Theme
  sidebarVisible: boolean
  setTheme: (theme: Theme) => void
  toggleSidebar: () => void
}

export const useSettingsStore = create<SettingsState>((set) => ({
  theme: loadTheme(),
  sidebarVisible: true,
  setTheme: (theme) => {
    localStorage.setItem(THEME_KEY, theme)
    set({ theme })
  },
  toggleSidebar: () => set((s) => ({ sidebarVisible: !s.sidebarVisible })),
}))
