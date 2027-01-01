import { useState } from 'react'
import { Check, CheckSquare, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { AdminFilterBar } from '@/components/common/AdminFilterBar'
import { EmptyState, ErrorState, LoadingState } from '@/components/common/StateViews'
import { matchesSearch } from '@/lib/filter'
import { formatDate } from '@/lib/format'
import { useApproveListing, usePendingListings, useRejectListing } from '../hooks'

const SELLING_MODES = [
  { value: 'all', label: 'All selling modes' },
  { value: 'buy_only', label: 'Buy only' },
  { value: 'buy_exchange', label: 'Buy or Exchange' },
  { value: 'auction', label: 'Auction' },
]

export function AdminListingsPage() {
  const { data: listings = [], isLoading, isError, error, refetch } = usePendingListings()
  const approveListing = useApproveListing()
  const rejectListing = useRejectListing()

  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [modeFilter, setModeFilter] = useState('all')
  const [rejectingId, setRejectingId] = useState(null)
  const [reason, setReason] = useState('')

  const hasActiveFilters = Boolean(search.trim()) || typeFilter !== 'all' || modeFilter !== 'all'

  const resetFilters = () => {
    setSearch('')
    setTypeFilter('all')
    setModeFilter('all')
  }

  const filteredListings = listings.filter(
    (item) =>
      matchesSearch(
        search,
        item.id,
        item.title,
        item.listing_type,
        item.selling_mode,
        item.user_id,
        item.status,
      ) &&
      (typeFilter === 'all' || item.listing_type === typeFilter) &&
      (modeFilter === 'all' || item.selling_mode === modeFilter),
  )

  const handleReject = (id) => {
    if (!reason.trim()) return
    rejectListing.mutate(
      { id, reason: reason.trim() },
      {
        onSuccess: () => {
          setRejectingId(null)
          setReason('')
        },
      },
    )
  }

  if (isLoading) return <LoadingState label="Loading pending listings..." />
  if (isError) return <ErrorState message={error.message} onRetry={refetch} />

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Approval Queue</h1>
        <p className="text-sm text-muted-foreground">
          Review submitted listings before they go live in the catalog.
        </p>
      </div>

      <AdminFilterBar
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search by listing ID, title, type or user..."
        filters={[
          {
            key: 'type',
            label: 'Listing type',
            value: typeFilter,
            onChange: setTypeFilter,
            options: [
              { value: 'all', label: 'All types' },
              { value: 'product', label: 'Product' },
              { value: 'service', label: 'Service' },
            ],
          },
          {
            key: 'mode',
            label: 'Selling mode',
            value: modeFilter,
            onChange: setModeFilter,
            options: SELLING_MODES,
          },
        ]}
        onReset={resetFilters}
        hasActiveFilters={hasActiveFilters}
      />

      {listings.length === 0 ? (
        <EmptyState
          icon={CheckSquare}
          title="All caught up"
          description="There are no pending listings waiting for review."
        />
      ) : filteredListings.length === 0 ? (
        <EmptyState
          icon={CheckSquare}
          title="No listings match your filters"
          description="Try clearing or changing the search and filters."
          action={
            <Button size="sm" variant="outline" onClick={resetFilters}>
              Reset filters
            </Button>
          }
        />
      ) : (
        <div className="space-y-3">
          {filteredListings.map((item) => (
            <Card key={item.id}>
              <CardContent className="space-y-3 p-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold">{item.title}</h3>
                      <Badge variant="outline" className="capitalize">{item.listing_type}</Badge>
                      <Badge variant="secondary">{item.selling_mode}</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Listing #{item.id} · User #{item.user_id} · Submitted {formatDate(item.created_at)}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      className="gap-1"
                      disabled={approveListing.isPending}
                      onClick={() => approveListing.mutate(item.id)}
                    >
                      <Check className="h-4 w-4" /> Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="gap-1 text-destructive hover:text-destructive"
                      onClick={() => {
                        setRejectingId(rejectingId === item.id ? null : item.id)
                        setReason('')
                      }}
                    >
                      <X className="h-4 w-4" /> Reject
                    </Button>
                  </div>
                </div>

                {rejectingId === item.id ? (
                  <div className="flex flex-col gap-2 rounded-lg bg-muted/40 p-3 sm:flex-row">
                    <Input
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      placeholder="Enter reason for rejection..."
                    />
                    <Button
                      size="sm"
                      variant="destructive"
                      disabled={!reason.trim() || rejectListing.isPending}
                      onClick={() => handleReject(item.id)}
                    >
                      Confirm Reject
                    </Button>
                  </div>
                ) : null}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

export default AdminListingsPage
