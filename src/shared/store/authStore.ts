import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AuthUser, SessionData } from '../types';

const DEFAULT_UUID = '00000000-0000-0000-0000-000000000001';
const isUuid = (id?: string) =>
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id || '');

interface AuthState {
  session: SessionData | null;
  user: AuthUser | null;
  isAuthenticated: boolean;
  setSession: (s: SessionData) => void;
  clearSession: () => void;
  updateUser: (u: Partial<AuthUser>) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      session: null,
      user: null,
      isAuthenticated: false,

      setSession: (session) => {
        const safeUser = {
          ...session.user,
          id: isUuid(session.user.id) ? session.user.id : DEFAULT_UUID,
        };
        set({ session: { ...session, user: safeUser }, user: safeUser, isAuthenticated: true });
      },

      clearSession: () => set({ session: null, user: null, isAuthenticated: false }),

      updateUser: (partial) => {
        const current = get().user || {
          id: DEFAULT_UUID,
          name: 'Operator Sekolah',
          nip: '',
          jabatan: 'Operator Sekolah',
          unitKerja: 'SD / SMP / SMA',
          role: 'user',
        };
        const updated = { ...current, ...partial };
        set((s) => ({
          user: updated,
          session: s.session
            ? { ...s.session, user: updated }
            : { user: updated, token: 'local-token', expiresAt: '' },
          isAuthenticated: true,
        }));
      },
    }),
    {
      name: 'one-space-kinerja-auth',
      partialize: (s) => ({ session: s.session, user: s.user, isAuthenticated: s.isAuthenticated }),
      onRehydrateStorage: () => (state) => {
        if (state?.user && !isUuid(state.user.id)) {
          state.user.id = DEFAULT_UUID;
          if (state.session?.user) state.session.user.id = DEFAULT_UUID;
        }
      },
    }
  )
);
