import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Gavel } from 'lucide-react'
import { apiClient } from '@/api/client'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { EmptyState, ErrorState, LoadingState } from '@/components/common/StateViews'
import { formatDate, formatPrice } from '@/lib/format'

export function MyBidsPage() {
  const navigate = useNavigate()
  const qc = useQueryClient()

  const bidsQuery = useQuery({
    queryKey: ['my-bids'],
    queryFn: async () => (await apiClient.get('/auctions/my-bids')).data.data || [],
  })

  const confirmOrder = useMutation({
    mutationFn: (listingId) =>
      apiClient.post('/cart/items', { listing_id: listingId, quantity: 1 }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['cart'] })
      toast.success('Added to cart at your approved bid price!')
      navigate('/checkout')
    },
    onError: (err) => toast.error(err.message || 'Could not add item to cart.'),
  })

  if (bidsQuery.isLoading) return <LoadingState label="Loading your bids..." />
  if (bidsQuery.isError) return <ErrorState message={bidsQuery.error.message} onRetry={bidsQuery.refetch} />

  const bids = bidsQuery.data || []

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">My Bids</h1>
        <p className="text-sm text-muted-foreground">Track your active, won, and past auction bids.</p>
      </div>

      {bids.length === 0 ? (
        <EmptyState icon={Gavel} title="No bids yet" description="Place a bid on any live auction listing." />
      ) : (
        <div className="space-y-3">
          {bids.map((b) => (
            <Card key={b.id}>
              <CardContent className="flex flex-wrap items-center justify-between gap-4 p-4">
                <div className="space-y-1">
                  <Link to={`/listings/${b.listing_id}`} className="font-semibold hover:text-primary">
                    {b.title}
                  </Link>
                  <p className="text-sm font-medium text-primary">Your bid: {formatPrice(b.amount)}</p>
                  <p className="text-xs text-muted-foreground">
                    Current high: {formatPrice(b.current_amount)} · Placed {formatDate(b.created_at)}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge
                    variant={b.status === 'won' ? 'default' : b.is_leading ? 'secondary' : 'outline'}
                    className="capitalize"
                  >
                    {b.status === 'won'
                      ? 'Won / Approved'
                      : b.auction_status === 'live'
                        ? b.is_leading
                          ? 'Leading'
                          : 'Outbid'
                        : b.status}
                  </Badge>
                  {b.status === 'won' ? (
                    <Button
                      size="sm"
                      disabled={confirmOrder.isPending}
                      onClick={() => confirmOrder.mutate(b.listing_id)}
                    >
                      {confirmOrder.isPending ? 'Adding...' : 'Confirm Order'}
                    </Button>
                  ) : null}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
