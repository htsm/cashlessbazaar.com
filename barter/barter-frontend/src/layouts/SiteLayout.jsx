import { Link, Outlet, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { Heart, Menu, PlusCircle, Search, User, X, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAuthStore } from '@/store/auth-store'
import { useLogout } from '@/features/auth/hooks'

export function SiteLayout() {
  const navigate = useNavigate()
  const user = useAuthStore((s) => s.user)
  const logout = useLogout()
  const [search, setSearch] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleSearch = (e) => {
    e.preventDefault()
    const q = search.trim()
    navigate(q ? `/listings?q=${encodeURIComponent(q)}` : '/listings')
    setMobileOpen(false)
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2 font-bold tracking-tight text-foreground">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
              B
            </span>
            <span className="text-lg">Barter</span>
          </Link>

          <form onSubmit={handleSearch} className="hidden max-w-md flex-1 items-center gap-2 md:flex">
            <div className="relative w-full">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products or services..."
                className="pl-9"
              />
            </div>
          </form>

          <nav className="hidden items-center gap-2 md:flex">
            <Link to="/listings">
              <Button variant="ghost" size="sm">Browse</Button>
            </Link>
            <Link to="/sell">
              <Button size="sm" className="gap-1.5">
                <PlusCircle className="h-4 w-4" />
                Sell
              </Button>
            </Link>
            {user ? (
              <>
                <Link to="/account/wishlist">
                  <Button variant="ghost" size="icon-sm" aria-label="Wishlist">
                    <Heart className="h-4 w-4" />
                  </Button>
                </Link>
                <Link to="/account/listings">
                  <Button variant="outline" size="sm" className="gap-1.5">
                    <User className="h-4 w-4" />
                    {user.name || 'Account'}
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Logout"
                  onClick={() => logout.mutate()}
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </>
            ) : (
              <Link to="/login">
                <Button variant="outline" size="sm">Sign in</Button>
              </Link>
            )}
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border md:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {mobileOpen ? (
          <div className="border-t bg-background px-4 py-3 md:hidden">
            <form onSubmit={handleSearch} className="mb-3">
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products or services..."
              />
            </form>
            <div className="flex flex-col gap-1.5">
              <Link to="/listings" onClick={() => setMobileOpen(false)}>
                <Button variant="ghost" className="w-full justify-start">Browse</Button>
              </Link>
              <Link to="/sell" onClick={() => setMobileOpen(false)}>
                <Button className="w-full justify-start gap-2">
                  <PlusCircle className="h-4 w-4" /> Sell a product or service
                </Button>
              </Link>
              {user ? (
                <>
                  <Link to="/account/listings" onClick={() => setMobileOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start">My Listings</Button>
                  </Link>
                  <Link to="/account/profile" onClick={() => setMobileOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start">Profile</Button>
                  </Link>
                  <Link to="/account/addresses" onClick={() => setMobileOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start">Addresses</Button>
                  </Link>
                  <Link to="/account/wishlist" onClick={() => setMobileOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start">Wishlist</Button>
                  </Link>
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-destructive"
                    onClick={() => {
                      logout.mutate()
                      setMobileOpen(false)
                    }}
                  >
                    Logout
                  </Button>
                </>
              ) : (
                <Link to="/login" onClick={() => setMobileOpen(false)}>
                  <Button variant="outline" className="w-full justify-start">Sign in</Button>
                </Link>
              )}
            </div>
          </div>
        ) : null}
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">
        <Outlet />
      </main>

      <footer className="border-t bg-muted/20">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} Barter Marketplace</p>
          <div className="flex gap-4">
            <Link to="/listings" className="hover:text-foreground">Browse</Link>
            <Link to="/sell" className="hover:text-foreground">Sell</Link>
            <Link to="/admin/login" className="hover:text-foreground">Admin</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
