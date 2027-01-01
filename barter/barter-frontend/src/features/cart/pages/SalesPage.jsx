import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, PackageCheck } from 'lucide-react'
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
import { useSales, useUpdateOrderStatus } from '../hooks'

export function SalesPage() {
  const { data: sales = [], isLoading, isError, error, refetch } = useSales()
  const updateStatus = useUpdateOrderStatus()
  const [selectedOrder, setSelectedOrder] = useState(null)

  if (isLoading) return <LoadingState label="Loading sales..." />
  if (isError) return <ErrorState message={error.message} onRetry={refetch} />

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Sales to Fulfil</h1>
        <p className="text-sm text-muted-foreground">Orders placed by buyers for your listings.</p>
      </div>

      {sales.length === 0 ? (
        <EmptyState icon={PackageCheck} title="No sales yet" description="Buyer orders will show up here." />
      ) : (
        <div className="space-y-3">
          {sales.map((order) => (
            <Card key={order.id}>
              <CardContent className="flex flex-wrap items-center justify-between gap-4 p-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{order.title || `Order #${order.id}`}</span>
                    <Badge variant="outline" className="capitalize">{order.status.replace('_', ' ')}</Badge>
                  </div>
                  <p className="text-sm font-medium text-primary">{formatPrice(order.total)}</p>
                  <p className="text-xs text-muted-foreground">
                    Buyer: {order.buyer_name || order.buyer_mobile || '-'} · {formatDate(order.created_at)}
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
                  {order.status === 'paid' ? (
                    <Button
                      size="sm"
                      onClick={() => updateStatus.mutate({ id: order.id, status: 'shipped' })}
                    >
                      Mark Shipped
                    </Button>
                  ) : null}
                  {order.status === 'shipped' ? (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => updateStatus.mutate({ id: order.id, status: 'delivered' })}
                    >
                      Mark Delivered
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
            <DialogTitle>Sale #{selectedOrder?.id} Details</DialogTitle>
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
                <span className="text-muted-foreground">Total Amount</span>
                <span className="font-semibold text-primary">{formatPrice(selectedOrder.total)}</span>
              </div>
              <div className="flex items-center justify-between border-b pb-2">
                <span className="text-muted-foreground">Payment Method</span>
                <span className="font-medium uppercase">{selectedOrder.payment_method || 'COD'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Buyer</span>
                <span className="font-medium">
                  {selectedOrder.buyer_name || selectedOrder.buyer_mobile || '-'}
                </span>
              </div>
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
