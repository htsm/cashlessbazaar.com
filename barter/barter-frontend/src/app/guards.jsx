import { useEffect } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { LoadingState } from '@/components/common/StateViews'
import { useAuthStore } from '@/store/auth-store'
import { useAdminAuthStore } from '@/store/admin-auth-store'
import { refreshAdminToken } from '@/api/admin-client'

export function GuestOnly() {
  const user = useAuthStore((s) => s.user)
  const initialized = useAuthStore((s) => s.initialized)

  if (!initialized) return <LoadingState label="Checking session..." />
  if (user) return <Navigate to="/account/listings" replace />
  return <Outlet />
}

export function RequireUser() {
  const user = useAuthStore((s) => s.user)
  const initialized = useAuthStore((s) => s.initialized)
  const location = useLocation()

  if (!initialized) return <LoadingState label="Checking session..." />
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />
  return <Outlet />
}

export function AdminGuestOnly() {
  const admin = useAdminAuthStore((s) => s.admin)
  const initialized = useAdminAuthStore((s) => s.initialized)
  const markInitialized = useAdminAuthStore((s) => s.markInitialized)

  useEffect(() => {
    if (!initialized) {
      refreshAdminToken().finally(() => markInitialized())
    }
  }, [initialized, markInitialized])

  if (!initialized) return <LoadingState label="Checking admin session..." />
  if (admin) return <Navigate to="/admin/listings" replace />
  return <Outlet />
}

export function RequireAdmin({ permission }) {
  const admin = useAdminAuthStore((s) => s.admin)
  const initialized = useAdminAuthStore((s) => s.initialized)
  const markInitialized = useAdminAuthStore((s) => s.markInitialized)
  const hasPermission = useAdminAuthStore((s) => s.hasPermission)

  useEffect(() => {
    if (!initialized) {
      refreshAdminToken().finally(() => markInitialized())
    }
  }, [initialized, markInitialized])

  if (!initialized) return <LoadingState label="Checking admin session..." />
  if (!admin) return <Navigate to="/admin/login" replace />
  if (permission && !hasPermission(permission)) {
    return (
      <div className="py-16 text-center">
        <h2 className="text-xl font-semibold">Access denied</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          You do not have permission to view this page.
        </p>
      </div>
    )
  }
  return <Outlet />
}
