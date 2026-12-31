import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { Check, Gavel } from 'lucide-react'
import { apiClient } from '@/api/client'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { EmptyState, ErrorState, LoadingState } from '@/components/common/StateViews'
import { formatDate, formatPrice } from '@/lib/format'

export function SellerBidsPage() {
  const qc = useQueryClient()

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
                <Badge variant="outline" className="capitalize">
                  {auction.status.replace('_', ' ')}
                </Badge>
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
    </div>
  )
}
