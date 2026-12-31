
import { Outlet, Link } from 'react-router-dom'
import { Search, Menu } from 'lucide-react'
import { toast } from 'sonner'

import useAuthStore from '../features/auth/store/authStore'

export default function MarketplaceLayout() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  const logout = useAuthStore((state) => state.logout)

  const handleLogout = async () => {
    try {
      await logout()
      toast.success('Logged out successfully.')
    } catch {
      toast.error('Unable to log out.')
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">

      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">

          <Link to="/" className="text-2xl font-bold text-violet-700">
            Barter
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <Link to="/" className="hover:text-violet-700">
              Explore
            </Link>
            <Link to="/categories" className="hover:text-violet-700">
              Categories
            </Link>
            <Link to="/how-it-works" className="hover:text-violet-700">
              How It Works
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <button className="p-2 text-slate-600 hover:text-violet-700">
              <Search size={20} />
            </button>

            {isAuthenticated ? (
              <>
                <Link
                  to="/profile"
                  className="hidden sm:inline-flex px-4 py-2 rounded-lg text-sm font-medium text-violet-700 hover:bg-violet-50"
                >
                  My Profile
                </Link>

                <Link
                  to="/vendor-profile"
                  className="hidden sm:inline-flex px-4 py-2 rounded-lg text-sm font-medium text-violet-700 hover:bg-violet-50"
                >
                  Seller Profile
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="hidden sm:inline-flex px-5 py-2 rounded-lg bg-violet-600 text-white text-sm font-medium hover:bg-violet-700"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="hidden sm:inline-flex px-5 py-2 rounded-lg bg-violet-600 text-white text-sm font-medium hover:bg-violet-700"
              >
                Sign In
              </Link>
            )}

            <button className="md:hidden p-2">
              <Menu size={22} />
            </button>
          </div>

        </div>
      </header>

      {/* Page Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t bg-slate-50">
        <div className="max-w-7xl mx-auto px-5 py-8 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} Barter Marketplace. All rights reserved.
        </div>
      </footer>

    </div>
  )
}
