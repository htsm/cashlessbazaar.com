import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { LoadingState } from '@/components/common/StateViews'
import { useAuthStore } from '@/store/auth-store'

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
