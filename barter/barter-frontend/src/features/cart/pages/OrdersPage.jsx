import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, ShoppingBag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { EmptyState, ErrorState, LoadingState } from '@/components/common/StateViews'
import { formatDate, formatPrice } from '@/lib/format'
import { useOrders, usePayOrder, useUpdateOrderStatus } from '../hooks'

export function OrdersPage() {
  const { data: orders = [], isLoading, isError, error, refetch } = useOrders()
  const payOrder = usePayOrder()
  const updateStatus = useUpdateOrderStatus()
  const [selectedOrder, setSelectedOrder] = useState(null)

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
                <div className="flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="gap-1.5"
                    onClick={() => setSelectedOrder(order)}
                  >
                    <Eye className="h-3.5 w-3.5" />
                    View
                  </Button>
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

      <Dialog open={Boolean(selectedOrder)} onOpenChange={(open) => !open && setSelectedOrder(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Order #{selectedOrder?.id} Details</DialogTitle>
            <DialogDescription>
              Placed on {selectedOrder ? formatDate(selectedOrder.created_at) : ''}
            </DialogDescription>
          </DialogHeader>
          {selectedOrder ? (
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between border-b pb-2">
                <span className="text-muted-foreground">Status</span>
                <Badge variant="outline" className="capitalize">
                  {selectedOrder.status.replace('_', ' ')}
                </Badge>
              </div>
              <div className="flex items-center justify-between border-b pb-2">
                <span className="text-muted-foreground">Item</span>
                {selectedOrder.listing_id ? (
                  <Link
                    to={`/listings/${selectedOrder.listing_id}`}
                    className="font-medium text-primary hover:underline text-right"
                  >
                    {selectedOrder.title || `Listing #${selectedOrder.listing_id}`}
                  </Link>
                ) : (
                  <span className="font-medium">{selectedOrder.title || '-'}</span>
                )}
              </div>
              <div className="flex items-center justify-between border-b pb-2">
                <span className="text-muted-foreground">Quantity</span>
                <span className="font-medium">{selectedOrder.quantity || 1}</span>
              </div>
              <div className="flex items-center justify-between border-b pb-2">
                <span className="text-muted-foreground">Unit Price</span>
                <span className="font-medium">{formatPrice(selectedOrder.unit_price || selectedOrder.total)}</span>
              </div>
              <div className="flex items-center justify-between border-b pb-2">
                <span className="text-muted-foreground">Total Amount</span>
                <span className="font-semibold text-primary">{formatPrice(selectedOrder.total)}</span>
              </div>
              <div className="flex items-center justify-between border-b pb-2">
                <span className="text-muted-foreground">Payment Method</span>
                <span className="font-medium uppercase">{selectedOrder.payment_method || 'COD'}</span>
              </div>
              <div className="flex items-center justify-between border-b pb-2">
                <span className="text-muted-foreground">Seller</span>
                <span className="font-medium">
                  {selectedOrder.seller_name || selectedOrder.seller_mobile || '-'}
                </span>
              </div>
              {selectedOrder.fee_amount !== undefined ? (
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Platform Fee ({selectedOrder.fee_rate || 0}%)</span>
                  <span className="font-medium">{formatPrice(selectedOrder.fee_amount)}</span>
                </div>
              ) : null}
            </div>
          ) : null}
          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedOrder(null)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
