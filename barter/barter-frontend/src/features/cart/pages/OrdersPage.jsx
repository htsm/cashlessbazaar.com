import { ShoppingBag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { EmptyState, ErrorState, LoadingState } from '@/components/common/StateViews'
import { formatDate, formatPrice } from '@/lib/format'
import { useOrders, usePayOrder, useUpdateOrderStatus } from '../hooks'

export function OrdersPage() {
  const { data: orders = [], isLoading, isError, error, refetch } = useOrders()
  const payOrder = usePayOrder()
  const updateStatus = useUpdateOrderStatus()

  if (isLoading) return <LoadingState label="Loading orders..." />
  if (isError) return <ErrorState message={error.message} onRetry={refetch} />

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">My Orders</h1>
        <p className="text-sm text-muted-foreground">Track your purchases and complete pending payments.</p>
      </div>

      {orders.length === 0 ? (
        <EmptyState icon={ShoppingBag} title="No orders yet" description="Orders you place will appear here." />
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <Card key={order.id}>
              <CardContent className="flex flex-wrap items-center justify-between gap-4 p-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{order.title || `Order #${order.id}`}</span>
                    <Badge variant="outline" className="capitalize">{order.status.replace('_', ' ')}</Badge>
                  </div>
                  <p className="text-sm font-medium text-primary">{formatPrice(order.total)}</p>
                  <p className="text-xs text-muted-foreground">
                    Order #{order.id} · Seller: {order.seller_name || order.seller_mobile || '-'} · {formatDate(order.created_at)}
                  </p>
                </div>
                <div className="flex gap-2">
                  {order.status === 'pending_payment' ? (
                    <Button size="sm" disabled={payOrder.isPending} onClick={() => payOrder.mutate(order.id)}>
                      Pay now
                    </Button>
                  ) : null}
                  {order.status === 'delivered' ? (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => updateStatus.mutate({ id: order.id, status: 'completed' })}
                    >
                      Mark Completed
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
