import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Theme, ModuleId } from '../types';

interface AppState {
  theme: Theme;
  activeModule: ModuleId;
  setTheme: (t: Theme) => void;
  toggleTheme: () => void;
  setActiveModule: (m: ModuleId) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      theme: 'dark',
      activeModule: 'home',

      setTheme: (theme) => {
        set({ theme });
        document.documentElement.setAttribute('data-theme', theme);
      },

      toggleTheme: () => {
        const next = get().theme === 'dark' ? 'light' : 'dark';
        set({ theme: next });
        document.documentElement.setAttribute('data-theme', next);
      },

      setActiveModule: (activeModule) => set({ activeModule }),
    }),
    {
      name: 'one-space-app',
      partialize: (s) => ({ theme: s.theme, activeModule: s.activeModule }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          document.documentElement.setAttribute('data-theme', state.theme);
        }
      },
    }
  )
);
