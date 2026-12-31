import { create } from 'zustand'

export const useAdminAuthStore = create((set) => ({
  admin: null,
  accessToken: null,
  initialized: false,

  setSession: ({ admin, accessToken }) =>
    set((state) => ({
      admin: admin !== undefined ? admin : state.admin,
      accessToken: accessToken !== undefined ? accessToken : state.accessToken,
      initialized: true,
    })),

  setAccessToken: (accessToken) => set({ accessToken }),

  clearSession: () =>
    set({
      admin: null,
      accessToken: null,
      initialized: true,
    }),

  markInitialized: () => set({ initialized: true }),

  hasPermission: (permKey) => {
    const admin = useAdminAuthStore.getState().admin
    if (!admin) return false
    if (!permKey) return true
    const perms = admin.permissions || []
    if (perms.includes('*')) return true
    return perms.includes(permKey)
  },
}))
