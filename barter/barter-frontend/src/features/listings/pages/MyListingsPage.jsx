import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { AlertTriangle, Pencil, PlusCircle, Send, Trash2 } from 'lucide-react'
import { apiClient } from '@/api/client'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { ConfirmDialog } from '@/components/common/ConfirmDialog'
import { EmptyState, ErrorState, LoadingState } from '@/components/common/StateViews'
import { LISTING_STATUSES, STATUS_STYLES } from '@/lib/constants'
import { formatDate, formatPrice, resolveImageUrl } from '@/lib/format'
import { useDeleteListing, useMyListings, useSubmitListing } from '../hooks'

export function MyListingsPage() {
  const [statusFilter, setStatusFilter] = useState('all')
  const [deleteTarget, setDeleteTarget] = useState(null)
  const { data: listings = [], isLoading, isError, error, refetch } = useMyListings()
  const usageQuery = useQuery({
    queryKey: ['my-plan'],
    queryFn: async () => (await apiClient.get('/plans/me')).data.data,
  })
  const deleteListing = useDeleteListing()
  const submitListing = useSubmitListing()

  const filtered =
    statusFilter === 'all'
      ? listings
      : listings.filter((item) => item.status === statusFilter)

  if (isLoading) return <LoadingState label="Loading your listings..." />
  if (isError) return <ErrorState message={error.message} onRetry={refetch} />

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">My Listings</h1>
          <p className="text-sm text-muted-foreground">
            Manage your drafts, pending approvals, and published items.
          </p>
        </div>
        <Link to="/sell">
          <Button size="sm" className="gap-1.5">
            <PlusCircle className="h-4 w-4" /> Create listing
          </Button>
        </Link>
      </div>

      {usageQuery.isLoading ? (
        <div className="h-16 animate-pulse rounded-lg border bg-muted/30" aria-label="Loading subscription usage" />
      ) : usageQuery.isError ? (
        <ErrorState message={usageQuery.error.message} onRetry={usageQuery.refetch} />
      ) : (
        <div className="flex flex-wrap items-center gap-4 rounded-lg border bg-background p-4">
          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="font-medium">Subscription listing usage</span>
              <span className="text-muted-foreground">
                {usageQuery.data?.used_count ?? 0} / {usageQuery.data?.posting_limit ?? 1} listings
                {' · '}
                {usageQuery.data?.remaining ?? 0} remaining
              </span>
            </div>
            <div
              role="progressbar"
              aria-label="Subscription listing usage"
              aria-valuemin={0}
              aria-valuemax={usageQuery.data?.posting_limit ?? 1}
              aria-valuenow={Math.min(
                usageQuery.data?.used_count ?? 0,
                usageQuery.data?.posting_limit ?? 1,
              )}
              title={`${usageQuery.data?.used_count ?? 0} of ${usageQuery.data?.posting_limit ?? 1} listings used`}
              className="h-2.5 overflow-hidden rounded-full bg-muted"
            >
              <div
                className="h-full rounded-full bg-primary transition-[width]"
                style={{
                  width: `${Math.min(
                    100,
                    ((usageQuery.data?.used_count ?? 0) / (usageQuery.data?.posting_limit || 1)) * 100,
                  )}%`,
                }}
              />
            </div>
          </div>
          <Link to="/account/plan">
            <Button size="sm" variant="outline">Upgrade</Button>
          </Link>
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {LISTING_STATUSES.map((s) => (
          <Button
            key={s.value}
            size="sm"
            variant={statusFilter === s.value ? 'default' : 'outline'}
            onClick={() => setStatusFilter(s.value)}
          >
            {s.label}
          </Button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No listings found"
          description={
            statusFilter === 'all'
              ? 'Start by creating your first product or service listing.'
              : `You have no ${statusFilter} listings.`
          }
          action={
            <Link to="/sell">
              <Button>Post a listing</Button>
            </Link>
          }
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => {
            const img = resolveImageUrl(item.primary_image || item.images?.[0]?.image_url)
            const canSubmit = item.status === 'draft' || item.status === 'rejected'
            return (
              <Card key={item.id}>
                <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                  <div className="h-20 w-24 shrink-0 overflow-hidden rounded-lg bg-muted">
                    {img ? (
                      <img src={img} alt={item.title} className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-xs text-muted-foreground">
                        No image
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="truncate font-semibold">{item.title}</h3>
                      <Badge className={STATUS_STYLES[item.status] || ''}>
                        {item.status}
                      </Badge>
                      <Badge variant="outline" className="capitalize">
                        {item.listing_type}
                      </Badge>
                    </div>
                    <p className="text-sm font-medium text-primary">
                      {formatPrice(item.price, item.currency)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Updated {formatDate(item.updated_at || item.created_at)}
                    </p>
                    {item.status === 'rejected' && item.rejection_reason ? (
                      <div className="mt-2 flex items-start gap-2 rounded-md bg-destructive/10 px-3 py-2 text-xs text-destructive">
                        <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        <span>Rejected: {item.rejection_reason}</span>
                      </div>
                    ) : null}
                  </div>

                  <div className="flex flex-wrap gap-2 sm:flex-col sm:items-end">
                    {canSubmit ? (
                      <Button
                        size="sm"
                        className="gap-1"
                        disabled={submitListing.isPending}
                        onClick={() => submitListing.mutate(item.id)}
                      >
                        <Send className="h-3.5 w-3.5" /> Submit
                      </Button>
                    ) : null}
                    <div className="flex gap-2">
                      <Link to={`/account/listings/${item.id}/edit`}>
                        <Button variant="outline" size="sm" className="gap-1">
                          <Pencil className="h-3.5 w-3.5" /> Edit
                        </Button>
                      </Link>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="gap-1 text-destructive hover:text-destructive"
                        onClick={() => setDeleteTarget(item)}
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Delete
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete Listing"
        description={`Are you sure you want to delete "${deleteTarget?.title || ''}"? This action cannot be undone.`}
        loading={deleteListing.isPending}
        onConfirm={() => {
          if (!deleteTarget) return
          deleteListing.mutate(deleteTarget.id, {
            onSuccess: () => setDeleteTarget(null),
          })
        }}
      />
    </div>
  )
}
