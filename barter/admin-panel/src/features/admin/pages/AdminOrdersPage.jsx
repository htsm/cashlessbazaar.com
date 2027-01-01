import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { ChevronLeft, ChevronRight, Eye, ShoppingBag } from 'lucide-react'
import { adminClient } from '@/api/admin-client'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { AdminFilterBar } from '@/components/common/AdminFilterBar'
import { EmptyState, ErrorState, LoadingState } from '@/components/common/StateViews'
import { matchesSearch, uniqueValues } from '@/lib/filter'
import { formatDate, formatPrice } from '@/lib/format'

const PAGE_SIZE = 10

export function AdminOrdersPage() {
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [sourceFilter, setSourceFilter] = useState('all')
  const [paymentFilter, setPaymentFilter] = useState('all')
  const ordersQuery = useQuery({
    queryKey: ['admin-orders'],
    queryFn: async () => (await adminClient.get('/admin/orders')).data.data || [],
  })

  if (ordersQuery.isLoading) return <LoadingState label="Loading orders..." />
  if (ordersQuery.isError) return <ErrorState message={ordersQuery.error.message} onRetry={ordersQuery.refetch} />

  const orders = ordersQuery.data || []
  const hasActiveFilters =
    Boolean(search.trim()) ||
    statusFilter !== 'all' ||
    sourceFilter !== 'all' ||
    paymentFilter !== 'all'

  const resetFilters = () => {
    setSearch('')
    setStatusFilter('all')
    setSourceFilter('all')
    setPaymentFilter('all')
    setPage(1)
  }

  const updateFilter = (setter) => (value) => {
    setter(value)
    setPage(1)
  }

  const filteredOrders = orders.filter(
    (o) =>
      matchesSearch(
        search,
        `#${o.id}`,
        o.id,
        o.buyer_name,
        o.buyer_id,
        o.seller_name,
        o.seller_id,
        o.status,
        o.source,
        o.payment_method,
        o.total,
      ) &&
      (statusFilter === 'all' || o.status === statusFilter) &&
      (sourceFilter === 'all' || o.source === sourceFilter) &&
      (paymentFilter === 'all' || o.payment_method === paymentFilter),
  )

  const toOptions = (field, allLabel) => [
    { value: 'all', label: allLabel },
    ...uniqueValues(orders, field).map((value) => ({
      value,
      label: String(value).replaceAll('_', ' '),
    })),
  ]

  const totalPages = Math.max(1, Math.ceil(filteredOrders.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const startIndex = (currentPage - 1) * PAGE_SIZE
  const paginatedOrders = filteredOrders.slice(startIndex, startIndex + PAGE_SIZE)

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Orders</h1>

      <AdminFilterBar
        search={search}
        onSearchChange={updateFilter(setSearch)}
        searchPlaceholder="Search orders by ID, buyer, seller or amount..."
        filters={[
          {
            key: 'status',
            label: 'Order status',
            value: statusFilter,
            onChange: updateFilter(setStatusFilter),
            options: toOptions('status', 'All statuses'),
          },
          {
            key: 'source',
            label: 'Order source',
            value: sourceFilter,
            onChange: updateFilter(setSourceFilter),
            options: toOptions('source', 'All sources'),
          },
          {
            key: 'payment',
            label: 'Payment method',
            value: paymentFilter,
            onChange: updateFilter(setPaymentFilter),
            options: toOptions('payment_method', 'All payment methods'),
          },
        ]}
        onReset={resetFilters}
        hasActiveFilters={hasActiveFilters}
      />

      {orders.length === 0 ? (
        <EmptyState icon={ShoppingBag} title="No orders yet" />
      ) : filteredOrders.length === 0 ? (
        <EmptyState
          icon={ShoppingBag}
          title="No orders match your filters"
          description="Try clearing or changing the search and filters."
          action={
            <Button size="sm" variant="outline" onClick={resetFilters}>
              Reset filters
            </Button>
          }
        />
      ) : (
        <div className="overflow-hidden rounded-lg border bg-background">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b bg-muted/40 text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-4 py-3">Order</th>
                  <th className="px-4 py-3">Buyer</th>
                  <th className="px-4 py-3">Seller</th>
                  <th className="px-4 py-3">Source</th>
                  <th className="px-4 py-3">Payment</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Total</th>
                  <th className="px-4 py-3">Placed On</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {paginatedOrders.map((o) => (
                  <tr key={o.id} className="hover:bg-muted/20">
                    <td className="px-4 py-3 font-medium">#{o.id}</td>
                    <td className="px-4 py-3">{o.buyer_name || `User #${o.buyer_id}`}</td>
                    <td className="px-4 py-3">{o.seller_name || `User #${o.seller_id}`}</td>
                    <td className="px-4 py-3 uppercase text-muted-foreground">{o.source || '-'}</td>
                    <td className="px-4 py-3 uppercase text-muted-foreground">
                      {o.payment_method || '-'}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant="outline" className="capitalize">
                        {String(o.status || '').replaceAll('_', ' ')}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 font-semibold text-primary">{formatPrice(o.total)}</td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">
                      {formatDate(o.created_at)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Button
                        size="sm"
                        variant="outline"
                        className="gap-1.5"
                        onClick={() => setSelectedOrder(o)}
                      >
                        <Eye className="h-3.5 w-3.5" />
                        View
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t px-4 py-3">
            <p className="text-xs text-muted-foreground">
              Showing {startIndex + 1}–{Math.min(startIndex + PAGE_SIZE, filteredOrders.length)} of{' '}
              {filteredOrders.length} orders
            </p>
            <div className="flex items-center gap-1">
              <Button
                size="sm"
                variant="outline"
                className="gap-1"
                disabled={currentPage === 1}
                onClick={() => setPage(Math.max(1, currentPage - 1))}
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Prev
              </Button>
              {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
                <Button
                  key={pageNumber}
                  size="sm"
                  variant={pageNumber === currentPage ? 'default' : 'outline'}
                  aria-current={pageNumber === currentPage ? 'page' : undefined}
                  onClick={() => setPage(pageNumber)}
                >
                  {pageNumber}
                </Button>
              ))}
              <Button
                size="sm"
                variant="outline"
                className="gap-1"
                disabled={currentPage === totalPages}
                onClick={() => setPage(Math.min(totalPages, currentPage + 1))}
              >
                Next
                <ChevronRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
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
                  {String(selectedOrder.status || '').replaceAll('_', ' ')}
                </Badge>
              </div>
              <div className="flex items-center justify-between border-b pb-2">
                <span className="text-muted-foreground">Buyer</span>
                <span className="font-medium">
                  {selectedOrder.buyer_name || selectedOrder.buyer_id}
                </span>
              </div>
              <div className="flex items-center justify-between border-b pb-2">
                <span className="text-muted-foreground">Seller</span>
                <span className="font-medium">
                  {selectedOrder.seller_name || selectedOrder.seller_id}
                </span>
              </div>
              <div className="flex items-center justify-between border-b pb-2">
                <span className="text-muted-foreground">Source</span>
                <span className="font-medium uppercase">{selectedOrder.source || '-'}</span>
              </div>
              <div className="flex items-center justify-between border-b pb-2">
                <span className="text-muted-foreground">Payment Method</span>
                <span className="font-medium uppercase">
                  {selectedOrder.payment_method || '-'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Total Amount</span>
                <span className="font-semibold text-primary">
                  {formatPrice(selectedOrder.total)}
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

export default AdminOrdersPage
