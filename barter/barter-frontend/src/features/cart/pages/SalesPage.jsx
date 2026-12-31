import { PackageCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { EmptyState, ErrorState, LoadingState } from '@/components/common/StateViews'
import { formatDate, formatPrice } from '@/lib/format'
import { useSales, useUpdateOrderStatus } from '../hooks'

export function SalesPage() {
  const { data: sales = [], isLoading, isError, error, refetch } = useSales()
  const updateStatus = useUpdateOrderStatus()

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
                <div className="flex gap-2">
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
    </div>
  )
}
