import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingCart, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { EmptyState, ErrorState, LoadingState } from '@/components/common/StateViews'
import { formatPrice, resolveImageUrl } from '@/lib/format'
import { useAddresses } from '@/features/profile/hooks'
import { useCart, useCheckout, useRemoveFromCart } from '../hooks'

export function CartPage() {
  const { data, isLoading, isError, error, refetch } = useCart()
  const addressesQuery = useAddresses()
  const removeFromCart = useRemoveFromCart()
  const checkout = useCheckout()
  const [addressId, setAddressId] = useState('')

  if (isLoading) return <LoadingState label="Loading cart..." />
  if (isError) return <ErrorState message={error.message} onRetry={refetch} />

  const items = data?.items || []
  const availableItems = items.filter((item) => item.status === 'approved')
  const unavailableItems = items.filter((item) => item.status !== 'approved')
  const total = data?.total || 0
  const addresses = addressesQuery.data || []

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Shopping Cart</h1>
        <p className="text-sm text-muted-foreground">Items are held for 15 minutes once you checkout.</p>
      </div>

      {items.length === 0 ? (
        <EmptyState
          icon={ShoppingCart}
          title="Your cart is empty"
          description="Browse approved listings and add items to buy."
          action={<Link to="/listings"><Button>Browse listings</Button></Link>}
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="space-y-3">
            {items.map((item) => (
              <Card key={item.id}>
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-muted">
                    {item.primary_image ? (
                      <img src={resolveImageUrl(item.primary_image)} alt={item.title} className="h-full w-full object-cover" />
                    ) : null}
                  </div>
                  <div className="min-w-0 flex-1">
                    <Link to={`/listings/${item.listing_id}`} className="truncate font-semibold hover:text-primary">
                      {item.title}
                    </Link>
                    <p className="text-sm font-medium text-primary">{formatPrice(item.price, item.currency)}</p>
                    {item.status === 'approved' ? (
                      <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                    ) : (
                      <p className="text-xs font-medium text-destructive">
                        Unavailable — this listing is no longer approved.
                      </p>
                    )}
                  </div>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    className="text-destructive"
                    aria-label={`Remove ${item.title} from cart`}
                    onClick={() => removeFromCart.mutate(item.listing_id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="h-fit">
            <CardHeader>
              <CardTitle className="text-lg">Order summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Available subtotal</span>
                <span className="font-semibold">{formatPrice(total)}</span>
              </div>
              {unavailableItems.length > 0 ? (
                <p className="text-xs text-muted-foreground">
                  {unavailableItems.length} unavailable {unavailableItems.length === 1 ? 'item is' : 'items are'} in your cart.
                  They are excluded from checkout; remove them with the trash button.
                </p>
              ) : null}
              {addresses.length > 0 ? (
                <div className="space-y-1.5">
                  <label className="text-xs font-medium">Delivery address</label>
                  <select
                    value={addressId}
                    onChange={(e) => setAddressId(e.target.value)}
                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-xs"
                  >
                    <option value="">Select address</option>
                    {addresses.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.full_name} — {a.city}
                      </option>
                    ))}
                  </select>
                </div>
              ) : null}
              {availableItems.length > 0 ? (
                <Link to="/checkout" className="block">
                  <Button className="w-full">Proceed to Checkout</Button>
                </Link>
              ) : (
                <Button className="w-full" disabled>
                  No available items
                </Button>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
