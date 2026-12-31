import { create } from 'zustand'

export const useAuthStore = create((set) => ({
  user: null,
  accessToken: null,
  initialized: false,

  setSession: ({ user, accessToken }) =>
    set((state) => ({
      user: user !== undefined ? user : state.user,
      accessToken: accessToken !== undefined ? accessToken : state.accessToken,
      initialized: true,
    })),

  setAccessToken: (accessToken) => set({ accessToken }),

  setUser: (user) => set({ user }),

  clearSession: () =>
    set({
      user: null,
      accessToken: null,
      initialized: true,
    }),

  markInitialized: () => set({ initialized: true }),
}))
