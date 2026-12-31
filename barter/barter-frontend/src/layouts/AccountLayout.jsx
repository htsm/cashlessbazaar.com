import { NavLink, Outlet } from 'react-router-dom'
import {
  Crown,
  Gavel,
  Heart,
  List,
  MapPin,
  MessageSquare,
  PackageCheck,
  PlusCircle,
  ShoppingBag,
  ShoppingCart,
  User,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const accountLinks = [
  { to: '/account/listings', label: 'My Listings', icon: List },
  { to: '/sell', label: 'Create Listing', icon: PlusCircle },
  { to: '/cart', label: 'Cart', icon: ShoppingCart },
  { to: '/account/orders', label: 'My Orders', icon: ShoppingBag },
  { to: '/account/sales', label: 'Sales', icon: PackageCheck },
  { to: '/chat', label: 'Messages', icon: MessageSquare },
  { to: '/account/bids', label: 'My Bids', icon: Gavel },
  { to: '/account/seller-bids', label: 'Auction Bids (Seller)', icon: Gavel },
  { to: '/account/plan', label: 'Plan', icon: Crown },
  { to: '/account/profile', label: 'Profile & Business', icon: User },
  { to: '/account/addresses', label: 'Addresses', icon: MapPin },
  { to: '/account/wishlist', label: 'Wishlist', icon: Heart },
]

export function AccountLayout() {
  return (
    <div className="grid gap-6 md:grid-cols-[220px_1fr]">
      <aside className="flex gap-2 overflow-x-auto pb-2 md:flex-col md:overflow-visible md:pb-0">
        {accountLinks.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                )
              }
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          )
        })}
      </aside>
      <div className="min-w-0">
        <Outlet />
      </div>
    </div>
  )
}
