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
  { to: '/account/plan', label: 'Subscription', icon: Crown },
  { to: '/account/profile', label: 'Profile & Business', icon: User },
  { to: '/account/addresses', label: 'Addresses', icon: MapPin },
  { to: '/account/wishlist', label: 'Wishlist', icon: Heart },
]

export function AccountLayout() {
  return (
    <div className="grid gap-gutter-lg md:grid-cols-[240px_1fr]">
      <aside className="flex gap-gutter-sm overflow-x-auto pb-gutter-sm md:flex-col md:overflow-visible md:pb-0 md:rounded-md md:border md:border-outline-subtle md:bg-surface-subtle md:p-gutter-sm md:self-start">
        {accountLinks.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'flex shrink-0 items-center gap-gutter-sm rounded px-gutter-md py-gutter-sm font-label text-label-lg transition-colors duration-150',
                  isActive
                    ? 'bg-brand-primary-dark text-on-brand'
                    : 'text-on-surface-muted hover:bg-surface hover:text-on-surface',
                )
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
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
