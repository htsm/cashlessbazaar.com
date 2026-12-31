import { useQuery } from '@tanstack/react-query'
import { ShoppingBag } from 'lucide-react'
import { adminClient } from '@/api/admin-client'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { EmptyState, ErrorState, LoadingState } from '@/components/common/StateViews'
import { formatDate, formatPrice } from '@/lib/format'

export function AdminOrdersPage() {
  const ordersQuery = useQuery({
    queryKey: ['admin-orders'],
    queryFn: async () => (await adminClient.get('/admin/orders')).data.data || [],
  })

  if (ordersQuery.isLoading) return <LoadingState label="Loading orders..." />
  if (ordersQuery.isError) return <ErrorState message={ordersQuery.error.message} onRetry={ordersQuery.refetch} />

  const orders = ordersQuery.data || []

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Orders</h1>
      {orders.length === 0 ? (
        <EmptyState icon={ShoppingBag} title="No orders yet" />
      ) : (
        <div className="space-y-2">
          {orders.map((o) => (
            <Card key={o.id}>
              <CardContent className="flex flex-wrap items-center justify-between gap-4 p-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">Order #{o.id}</span>
                    <Badge variant="outline" className="capitalize">{o.status.replace('_', ' ')}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Buyer: {o.buyer_name || o.buyer_id} · Seller: {o.seller_name || o.seller_id} · {formatDate(o.created_at)}
                  </p>
                </div>
                <span className="font-semibold text-primary">{formatPrice(o.total)}</span>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

export default AdminOrdersPage
