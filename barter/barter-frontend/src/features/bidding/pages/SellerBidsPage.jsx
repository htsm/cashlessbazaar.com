import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { Ban, Check, Gavel, RotateCcw } from 'lucide-react'
import { apiClient } from '@/api/client'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ConfirmDialog } from '@/components/common/ConfirmDialog'
import { EmptyState, ErrorState, LoadingState } from '@/components/common/StateViews'
import { formatDate, formatPrice } from '@/lib/format'

export function SellerBidsPage() {
  const qc = useQueryClient()
  const [cancelTarget, setCancelTarget] = useState(null)

  const query = useQuery({
    queryKey: ['seller-bids'],
    queryFn: async () => (await apiClient.get('/auctions/seller-bids')).data.data || [],
  })

  const approveBid = useMutation({
    mutationFn: ({ auctionId, bidId }) =>
      apiClient.post(`/auctions/${auctionId}/bids/${bidId}/approve`),
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['seller-bids'] })
      toast.success(res.data?.message || 'Bid approved!')
    },
    onError: (err) => toast.error(err.message),
  })

  const cancelAuction = useMutation({
    mutationFn: (auctionId) => apiClient.post(`/auctions/${auctionId}/cancel`),
    onSuccess: (res) => {
      setCancelTarget(null)
      qc.invalidateQueries({ queryKey: ['seller-bids'] })
      toast.success(res.data?.message || 'Auction cancelled.')
    },
    onError: (err) => toast.error(err.message),
  })

  const relistAuction = useMutation({
    mutationFn: (auctionId) => apiClient.post(`/auctions/${auctionId}/relist`),
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['seller-bids'] })
      toast.success(res.data?.message || 'Auction relisted for 7 days!')
    },
    onError: (err) => toast.error(err.message),
  })

  if (query.isLoading) return <LoadingState label="Loading auction bids..." />
  if (query.isError) return <ErrorState message={query.error.message} onRetry={query.refetch} />

  const auctions = query.data || []

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Auction Bids (Seller)</h1>
        <p className="text-sm text-muted-foreground">
          Review the latest bid from each user per product and approve the winner.
        </p>
      </div>

      {auctions.length === 0 ? (
        <EmptyState
          icon={Gavel}
          title="No auction products"
          description="List a product with Auction selling mode to manage bids here."
        />
      ) : (
        <div className="space-y-6">
          {auctions.map((auction) => (
            <Card key={auction.id}>
              <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 pb-3">
                <div>
                  <CardTitle className="text-lg">{auction.title}</CardTitle>
                  <p className="text-xs text-muted-foreground">
                    Base: {formatPrice(auction.base_amount)} · Increment: ₹{auction.increment_amount} · Ends {formatDate(auction.ends_at)}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="outline" className="capitalize">
                    {auction.status.replace('_', ' ')}
                  </Badge>
                  {['unsold', 'cancelled', 'failed', 'winner_defaulted'].includes(auction.status) ? (
                    <Button
                      size="sm"
                      variant="outline"
                      className="gap-1"
                      disabled={relistAuction.isPending}
                      onClick={() => relistAuction.mutate(auction.id)}
                    >
                      <RotateCcw className="h-3.5 w-3.5" /> Relist
                    </Button>
                  ) : null}
                  {['draft', 'scheduled', 'live'].includes(auction.status) ? (
                    <Button
                      size="sm"
                      variant="ghost"
                      className="gap-1 text-destructive hover:text-destructive"
                      onClick={() => setCancelTarget(auction)}
                    >
                      <Ban className="h-3.5 w-3.5" /> Cancel
                    </Button>
                  ) : null}
                </div>
              </CardHeader>
              <CardContent>
                {auction.bids.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No bids placed on this product yet.</p>
                ) : (
                  <div className="overflow-x-auto rounded-lg border">
                    <table className="w-full text-left text-sm">
                      <thead className="border-b bg-muted/40 text-xs uppercase text-muted-foreground">
                        <tr>
                          <th className="px-4 py-2.5">Bidder</th>
                          <th className="px-4 py-2.5">Mobile</th>
                          <th className="px-4 py-2.5">Latest Bid</th>
                          <th className="px-4 py-2.5">Placed On</th>
                          <th className="px-4 py-2.5">Status</th>
                          <th className="px-4 py-2.5 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {auction.bids.map((b) => (
                          <tr key={b.id}>
                            <td className="px-4 py-2.5 font-medium">{b.bidder_name || `User #${b.user_id}`}</td>
                            <td className="px-4 py-2.5 text-muted-foreground">{b.bidder_mobile || '-'}</td>
                            <td className="px-4 py-2.5 font-semibold text-primary">{formatPrice(b.amount)}</td>
                            <td className="px-4 py-2.5 text-xs text-muted-foreground">{formatDate(b.created_at)}</td>
                            <td className="px-4 py-2.5">
                              <Badge variant={b.status === 'won' ? 'default' : 'secondary'} className="capitalize">
                                {b.status}
                              </Badge>
                            </td>
                            <td className="px-4 py-2.5 text-right">
                              {b.status === 'won' ? (
                                <span className="text-xs font-medium text-emerald-600">Approved</span>
                              ) : auction.status === 'awaiting_payment' || auction.status === 'sold' ? (
                                <span className="text-xs text-muted-foreground">—</span>
                              ) : (
                                <Button
                                  size="sm"
                                  className="gap-1"
                                  disabled={approveBid.isPending}
                                  onClick={() => approveBid.mutate({ auctionId: auction.id, bidId: b.id })}
                                >
                                  <Check className="h-3.5 w-3.5" /> Approve
                                </Button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(cancelTarget)}
        onOpenChange={(open) => !open && setCancelTarget(null)}
        title="Cancel Auction"
        description={`Are you sure you want to cancel the auction for "${cancelTarget?.title || ''}"? Existing bid records will be preserved.`}
        confirmLabel="Cancel Auction"
        loading={cancelAuction.isPending}
        onConfirm={() => cancelTarget && cancelAuction.mutate(cancelTarget.id)}
      />
    </div>
  )
}
