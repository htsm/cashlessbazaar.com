import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { SiteLayout } from '@/layouts/SiteLayout'
import { AccountLayout } from '@/layouts/AccountLayout'
import { AdminLayout } from '@/layouts/AdminLayout'
import { AdminGuestOnly, GuestOnly, RequireAdmin, RequireUser } from './guards'
import { LoadingState } from '@/components/common/StateViews'

import { HomePage } from '@/features/catalog/pages/HomePage'
import { ListingsPage } from '@/features/catalog/pages/ListingsPage'
import { BuySellPage } from '@/features/catalog/pages/BuySellPage'
import { ExchangePage } from '@/features/catalog/pages/ExchangePage'
import { AuctionsPage } from '@/features/catalog/pages/AuctionsPage'
import { ListingDetailPage } from '@/features/catalog/pages/ListingDetailPage'
import { LoginPage } from '@/features/auth/pages/LoginPage'
import { MyListingsPage } from '@/features/listings/pages/MyListingsPage'
import { ListingFormPage } from '@/features/listings/pages/ListingFormPage'
import { ProfilePage } from '@/features/profile/pages/ProfilePage'
import { AddressesPage } from '@/features/profile/pages/AddressesPage'
import { WishlistPage } from '@/features/wishlist/pages/WishlistPage'
import { CartPage } from '@/features/cart/pages/CartPage'
import { CheckoutPage } from '@/features/cart/pages/CheckoutPage'
import { OrdersPage } from '@/features/cart/pages/OrdersPage'
import { SalesPage } from '@/features/cart/pages/SalesPage'
import { ChatPage } from '@/features/chat/pages/ChatPage'
import { MyBidsPage } from '@/features/bidding/pages/MyBidsPage'
import { SellerBidsPage } from '@/features/bidding/pages/SellerBidsPage'
import { PlanPage } from '@/features/membership/pages/PlanPage'
import {
  AboutUsPage,
  AuctionSwapRulesPage,
  ContactUsPage,
  FaqsPage,
  HelpCenterPage,
  HowItWorksPage,
  PrivacyPolicyPage,
  SafetyTipsPage,
  TermsConditionsPage,
} from '@/features/info/pages/StaticPages'

// Lazy-load admin pages so visitors don't download them
const AdminLoginPage = lazy(() => import('@/features/admin/pages/AdminLoginPage'))
const AdminCategoriesPage = lazy(() => import('@/features/admin/pages/AdminCategoriesPage'))
const AdminListingsPage = lazy(() => import('@/features/admin/pages/AdminListingsPage'))
const AdminUsersPage = lazy(() => import('@/features/admin/pages/AdminUsersPage'))
const AdminOrdersPage = lazy(() => import('@/features/admin/pages/AdminOrdersPage'))
const AdminAuctionsPage = lazy(() => import('@/features/admin/pages/AdminAuctionsPage'))
const AdminDisputesPage = lazy(() => import('@/features/admin/pages/AdminDisputesPage'))
const AdminSettingsPage = lazy(() => import('@/features/admin/pages/AdminSettingsPage'))

function AdminSuspense({ children }) {
  return <Suspense fallback={<LoadingState label="Loading admin..." />}>{children}</Suspense>
}

export function AppRouter() {
  return (
    <Routes>
      {/* Public + user site */}
      <Route element={<SiteLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/listings" element={<ListingsPage />} />
        <Route path="/buy-sell" element={<BuySellPage />} />
        <Route path="/exchange" element={<ExchangePage />} />
        <Route path="/auctions" element={<AuctionsPage />} />
        <Route path="/listings/:id" element={<ListingDetailPage />} />

        {/* Static Stitch informational & policy pages */}
        <Route path="/about-us" element={<AboutUsPage />} />
        <Route path="/how-it-works" element={<HowItWorksPage />} />
        <Route path="/auction-swap-rules" element={<AuctionSwapRulesPage />} />
        <Route path="/contact-us" element={<ContactUsPage />} />
        <Route path="/safety-tips" element={<SafetyTipsPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms-conditions" element={<TermsConditionsPage />} />
        <Route path="/faqs" element={<FaqsPage />} />
        <Route path="/help-center" element={<HelpCenterPage />} />

        {/* Stitch convenience redirects to existing functional account routes */}
        <Route path="/my-account" element={<Navigate to="/account/profile" replace />} />
        <Route path="/my-listings" element={<Navigate to="/account/listings" replace />} />
        <Route path="/my-bids-exchanges" element={<Navigate to="/account/bids" replace />} />
        <Route path="/saved-items" element={<Navigate to="/account/wishlist" replace />} />

        <Route element={<GuestOnly />}>
          <Route path="/login" element={<LoginPage />} />
        </Route>

        <Route element={<RequireUser />}>
          <Route path="/sell" element={<ListingFormPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route path="/chat/:id" element={<ChatPage />} />
          <Route path="/account" element={<AccountLayout />}>
            <Route index element={<Navigate to="/account/listings" replace />} />
            <Route path="listings" element={<MyListingsPage />} />
            <Route path="listings/:id/edit" element={<ListingFormPage />} />
            <Route path="orders" element={<OrdersPage />} />
            <Route path="sales" element={<SalesPage />} />
            <Route path="bids" element={<MyBidsPage />} />
            <Route path="seller-bids" element={<SellerBidsPage />} />
            <Route path="plan" element={<PlanPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="addresses" element={<AddressesPage />} />
            <Route path="wishlist" element={<WishlistPage />} />
          </Route>
        </Route>
      </Route>

      {/* Admin panel (lazy-loaded) */}
      <Route element={<AdminGuestOnly />}>
        <Route
          path="/admin/login"
          element={
            <AdminSuspense>
              <AdminLoginPage />
            </AdminSuspense>
          }
        />
      </Route>

      <Route element={<RequireAdmin />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/listings" replace />} />
          <Route element={<RequireAdmin permission="listings.approve" />}>
            <Route path="listings" element={<AdminSuspense><AdminListingsPage /></AdminSuspense>} />
          </Route>
          <Route element={<RequireAdmin permission="categories.manage" />}>
            <Route path="categories" element={<AdminSuspense><AdminCategoriesPage /></AdminSuspense>} />
          </Route>
          <Route element={<RequireAdmin permission="users.read" />}>
            <Route path="users" element={<AdminSuspense><AdminUsersPage /></AdminSuspense>} />
          </Route>
          <Route element={<RequireAdmin permission="orders.read" />}>
            <Route path="orders" element={<AdminSuspense><AdminOrdersPage /></AdminSuspense>} />
          </Route>
          <Route element={<RequireAdmin permission="listings.approve" />}>
            <Route path="auctions" element={<AdminSuspense><AdminAuctionsPage /></AdminSuspense>} />
          </Route>
          <Route element={<RequireAdmin permission="disputes.resolve" />}>
            <Route path="disputes" element={<AdminSuspense><AdminDisputesPage /></AdminSuspense>} />
          </Route>
          <Route element={<RequireAdmin permission="settings.manage" />}>
            <Route path="settings" element={<AdminSuspense><AdminSettingsPage /></AdminSuspense>} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
