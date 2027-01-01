import { useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import {
  ChartNoAxesCombined,
  CheckSquare,
  ChevronDown,
  ChevronRight,
  Crown,
  FolderTree,
  Gavel,
  LogOut,
  Mail,
  Package,
  Scale,
  Settings,
  Shield,
  ShoppingBag,
  Users,
  Wrench,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { SITE_URL } from '@/lib/constants'
import { useAdminAuthStore } from '@/store/admin-auth-store'
import { useAdminLogout } from '@/features/admin/hooks'

const userSubLinks = [
  { to: '/admin/users?tab=users', tab: 'users', label: 'User List', icon: Users },
  { to: '/admin/users?tab=products', tab: 'products', label: 'Product List', icon: Package },
  { to: '/admin/users?tab=services', tab: 'services', label: 'Service List', icon: Wrench },
]

const auctionSubLinks = [
  { to: '/admin/auctions?tab=live', tab: 'live', label: 'Live Auctions' },
  { to: '/admin/auctions?tab=completed', tab: 'completed', label: 'Completed Auctions' },
]

const subscriptionSubLinks = [
  { to: '/admin/subscriptions?tab=plans', tab: 'plans', label: 'Subscription List' },
  { to: '/admin/subscriptions?tab=subscribers', tab: 'subscribers', label: 'Subscribers' },
]

export function AdminLayout() {
  const admin = useAdminAuthStore((s) => s.admin)
  const logout = useAdminLogout()
  const location = useLocation()
  const isUsersRoute = location.pathname.startsWith('/admin/users')
  const isAuctionsRoute = location.pathname.startsWith('/admin/auctions')
  const isSubscriptionsRoute = location.pathname.startsWith('/admin/subscriptions')
  const [usersOpen, setUsersOpen] = useState(isUsersRoute)
  const [auctionsOpen, setAuctionsOpen] = useState(isAuctionsRoute)
  const [subscriptionsOpen, setSubscriptionsOpen] = useState(isSubscriptionsRoute)
  const currentTab = new URLSearchParams(location.search).get('tab') || 'users'
  const currentAuctionTab = new URLSearchParams(location.search).get('tab') || 'live'
  const currentSubscriptionTab = new URLSearchParams(location.search).get('tab') || 'plans'

  const linkClass = ({ isActive }) =>
    cn(
      'flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
      isActive
        ? 'bg-primary text-primary-foreground'
        : 'text-muted-foreground hover:bg-background hover:text-foreground',
    )

  return (
    <div className="min-h-screen bg-muted/20">
      <header className="sticky top-0 z-40 border-b bg-background">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2 font-semibold">
            <Shield className="h-5 w-5 text-primary" />
            <span>Barter Admin</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-muted-foreground sm:inline">
              {admin?.name || admin?.email}
            </span>
            <a href={SITE_URL}>
              <Button variant="ghost" size="sm">View Site</Button>
            </a>
            <Button variant="outline" size="sm" className="gap-1.5" onClick={() => logout.mutate()}>
              <LogOut className="h-4 w-4" />
              Sign out
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 md:grid-cols-[240px_1fr]">
        <aside className="flex gap-2 overflow-x-auto pb-2 md:flex-col md:overflow-visible md:pb-0">
          <NavLink to="/admin/dashboard" className={linkClass}>
            <ChartNoAxesCombined className="h-4 w-4" /> Dashboard
          </NavLink>
          <NavLink to="/admin/listings" className={linkClass}>
            <CheckSquare className="h-4 w-4" /> Approval Queue
          </NavLink>
          <NavLink to="/admin/categories" className={linkClass}>
            <FolderTree className="h-4 w-4" /> Categories
          </NavLink>

          <div className="md:space-y-1">
            <button
              type="button"
              onClick={() => setUsersOpen((o) => !o)}
              className={cn(
                'flex w-full shrink-0 items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                isUsersRoute
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:bg-background hover:text-foreground',
              )}
            >
              <span className="flex items-center gap-2">
                <Users className="h-4 w-4" /> Users
              </span>
              {usersOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
            </button>
            {usersOpen ? (
              <div className="ml-4 flex flex-col gap-1 border-l pl-3">
                {userSubLinks.map((sub) => {
                  const Icon = sub.icon
                  const active = isUsersRoute && currentTab === sub.tab
                  return (
                    <Link
                      key={sub.tab}
                      to={sub.to}
                      className={cn(
                        'flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors',
                        active
                          ? 'bg-primary text-primary-foreground'
                          : 'text-muted-foreground hover:bg-background hover:text-foreground',
                      )}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {sub.label}
                    </Link>
                  )
                })}
              </div>
            ) : null}
          </div>
          <div className="md:space-y-1">
            <button
              type="button"
              onClick={() => setSubscriptionsOpen((open) => !open)}
              className={cn(
                'flex w-full shrink-0 items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                isSubscriptionsRoute
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:bg-background hover:text-foreground',
              )}
            >
              <span className="flex items-center gap-2">
                <Crown className="h-4 w-4" /> Subscription
              </span>
              {subscriptionsOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
            </button>
            {subscriptionsOpen ? (
              <div className="ml-4 flex flex-col gap-1 border-l pl-3">
                {subscriptionSubLinks.map((sub) => {
                  const active = isSubscriptionsRoute && currentSubscriptionTab === sub.tab
                  return (
                    <Link
                      key={sub.tab}
                      to={sub.to}
                      className={cn(
                        'flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors',
                        active
                          ? 'bg-primary text-primary-foreground'
                          : 'text-muted-foreground hover:bg-background hover:text-foreground',
                      )}
                    >
                      {sub.label}
                    </Link>
                  )
                })}
              </div>
            ) : null}
          </div>
          <NavLink to="/admin/orders" className={linkClass}>
            <ShoppingBag className="h-4 w-4" /> Orders
          </NavLink>
          <div className="md:space-y-1">
            <button
              type="button"
              onClick={() => setAuctionsOpen((o) => !o)}
              className={cn(
                'flex w-full shrink-0 items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                isAuctionsRoute
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:bg-background hover:text-foreground',
              )}
            >
              <span className="flex items-center gap-2">
                <Gavel className="h-4 w-4" /> Auctions
              </span>
              {auctionsOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
            </button>
            {auctionsOpen ? (
              <div className="ml-4 flex flex-col gap-1 border-l pl-3">
                {auctionSubLinks.map((sub) => {
                  const active = isAuctionsRoute && currentAuctionTab === sub.tab
                  return (
                    <Link
                      key={sub.tab}
                      to={sub.to}
                      className={cn(
                        'flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors',
                        active
                          ? 'bg-primary text-primary-foreground'
                          : 'text-muted-foreground hover:bg-background hover:text-foreground',
                      )}
                    >
                      {sub.label}
                    </Link>
                  )
                })}
              </div>
            ) : null}
          </div>
          <NavLink to="/admin/disputes" className={linkClass}>
            <Scale className="h-4 w-4" /> Disputes
          </NavLink>
          <NavLink to="/admin/contact-messages" className={linkClass}>
            <Mail className="h-4 w-4" /> Contact Queries
          </NavLink>
          <NavLink to="/admin/settings" className={linkClass}>
            <Settings className="h-4 w-4" /> Settings
          </NavLink>
        </aside>
        <main className="min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
