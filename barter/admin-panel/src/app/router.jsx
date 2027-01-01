import { Navigate, Route, Routes } from 'react-router-dom'
import { AdminLayout } from '@/layouts/AdminLayout'
import { AdminGuestOnly, RequireAdmin } from './guards'
import { AdminLoginPage } from '@/features/admin/pages/AdminLoginPage'
import { AdminCategoriesPage } from '@/features/admin/pages/AdminCategoriesPage'
import { AdminListingsPage } from '@/features/admin/pages/AdminListingsPage'
import { AdminUsersPage } from '@/features/admin/pages/AdminUsersPage'
import { AdminOrdersPage } from '@/features/admin/pages/AdminOrdersPage'
import { AdminAuctionsPage } from '@/features/admin/pages/AdminAuctionsPage'
import { AdminDisputesPage } from '@/features/admin/pages/AdminDisputesPage'
import { AdminContactMessagesPage } from '@/features/admin/pages/AdminContactMessagesPage'
import { AdminSettingsPage } from '@/features/admin/pages/AdminSettingsPage'
import { AdminDashboardPage } from '@/features/admin/pages/AdminDashboardPage'
import { AdminSubscriptionsPage } from '@/features/admin/pages/AdminSubscriptionsPage'

export function AppRouter() {
  return (
    <Routes>
      <Route element={<AdminGuestOnly />}>
        <Route path="/admin/login" element={<AdminLoginPage />} />
      </Route>

      <Route element={<RequireAdmin />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboardPage />} />
          <Route element={<RequireAdmin permission="listings.approve" />}>
            <Route path="listings" element={<AdminListingsPage />} />
          </Route>
          <Route element={<RequireAdmin permission="categories.manage" />}>
            <Route path="categories" element={<AdminCategoriesPage />} />
          </Route>
          <Route element={<RequireAdmin permission="users.read" />}>
            <Route path="users" element={<AdminUsersPage />} />
          </Route>
          <Route element={<RequireAdmin permission="orders.read" />}>
            <Route path="orders" element={<AdminOrdersPage />} />
          </Route>
          <Route element={<RequireAdmin permission="listings.approve" />}>
            <Route path="auctions" element={<AdminAuctionsPage />} />
          </Route>
          <Route element={<RequireAdmin permission="disputes.resolve" />}>
            <Route path="disputes" element={<AdminDisputesPage />} />
          </Route>
          <Route path="contact-messages" element={<AdminContactMessagesPage />} />
          <Route element={<RequireAdmin permission="settings.manage" />}>
            <Route path="settings" element={<AdminSettingsPage />} />
            <Route path="subscriptions" element={<AdminSubscriptionsPage />} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/admin/login" replace />} />
    </Routes>
  )
}
