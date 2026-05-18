import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '@/types/builder';

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  login: (user: User, token: string) => void;
  logout: () => void;
  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isLoading: false,

      setUser: (user) => set({ user }),
      setToken: (token) => set({ token }),

      login: (user, token) => {
        set({ user, token });
        if (typeof document !== 'undefined') {
          document.cookie = `token=${token}; path=/; max-age=${7 * 24 * 3600}; SameSite=Lax`;
        }
      },

      logout: () => {
        set({ user: null, token: null });
        if (typeof document !== 'undefined') {
          document.cookie = 'token=; path=/; max-age=0';
        }
      },

      setLoading: (isLoading) => set({ isLoading }),
    }),
    {
      name: 'sb-auth',
      partialize: (state) => ({ user: state.user, token: state.token }),
    }
  )
);
