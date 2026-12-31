import { Routes, Route, Navigate } from 'react-router-dom';

import MarketplaceLayout from '../layouts/MarketplaceLayout';
import HomePage from '../pages/marketplace/HomePage';
import LoginPage from '../features/auth/pages/LoginPage';

import ProtectedRoute from './guards/ProtectedRoute';
import PublicRoute from './guards/PublicRoute';
import ProfilePage from '@/features/profile/ProfilePage';
import VendorProfilePage from '@/features/profile/VendorProfilePage';
import CategoriesPage from '../pages/marketplace/CategoriesPage';
import SellerDashboard from '../pages/seller/SellerDashboard';
import MyListingsPage from '../pages/seller/MyListingsPage';
import CreateListingPage from '../pages/seller/CreateListingPage';

function AdminDashboard() {
  return <h1>Admin Dashboard</h1>;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MarketplaceLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/categories" element={<CategoriesPage />} />

        <Route element={<PublicRoute />}>
          <Route path="/login" element={<LoginPage />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route path="/seller" element={<SellerDashboard />} />
        <Route path="/seller/listings" element={<MyListingsPage />} />
        <Route path="/seller/listings/create" element={<CreateListingPage />}/>

        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/vendor-profile" element={<VendorProfilePage />} />
      </Route>

      <Route path="/admin" element={<AdminDashboard />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}