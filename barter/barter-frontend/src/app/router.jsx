import { Navigate, Route, Routes } from 'react-router-dom'
import { SiteLayout } from '@/layouts/SiteLayout'
import { AccountLayout } from '@/layouts/AccountLayout'
import { GuestOnly, RequireUser } from './guards'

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
import { AboutUsPage } from '@/features/info/pages/AboutUsPage'
import { HowItWorksPage } from '@/features/info/pages/HowItWorksPage'
import { AuctionSwapRulesPage } from '@/features/info/pages/AuctionSwapRulesPage'
import { SafetyTipsPage } from '@/features/info/pages/SafetyTipsPage'
import { ContactUsPage } from '@/features/info/pages/ContactUsPage'
import { FaqsPage } from '@/features/info/pages/FaqsPage'
import { HelpCenterPage } from '@/features/info/pages/HelpCenterPage'
import { PrivacyPolicyPage } from '@/features/info/pages/PrivacyPolicyPage'
import { TermsConditionsPage } from '@/features/info/pages/TermsConditionsPage'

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

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
