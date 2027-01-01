import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { Gavel } from 'lucide-react'
import { adminClient } from '@/api/admin-client'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { AdminFilterBar } from '@/components/common/AdminFilterBar'
import { EmptyState, ErrorState, LoadingState } from '@/components/common/StateViews'
import { matchesSearch, uniqueValues } from '@/lib/filter'
import { formatDate, formatPrice } from '@/lib/format'

export function AdminAuctionsPage() {
  const [searchParams] = useSearchParams()
  const tab = searchParams.get('tab') === 'completed' ? 'completed' : 'live'
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const auctionsQuery = useQuery({
    queryKey: ['admin-auctions', tab],
    queryFn: async () => (await adminClient.get(`/admin/auctions?status=${tab}`)).data.data || [],
  })

  const auctions = auctionsQuery.data || []
  const hasActiveFilters = Boolean(search.trim()) || statusFilter !== 'all'

  const resetFilters = () => {
    setSearch('')
    setStatusFilter('all')
  }

  const filteredAuctions = auctions.filter(
    (a) =>
      matchesSearch(
        search,
        a.id,
        a.listing_title,
        a.seller_name,
        a.bidder_name,
        a.status,
        a.base_amount,
        a.current_amount,
      ) && (statusFilter === 'all' || a.status === statusFilter),
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Auctions</h1>
        <p className="text-sm text-muted-foreground">Monitor live and completed auctions.</p>
      </div>

      <AdminFilterBar
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search auctions by listing, seller, bidder or amount..."
        filters={[
          {
            key: 'status',
            label: 'Auction status',
            value: statusFilter,
            onChange: setStatusFilter,
            options: [
              { value: 'all', label: 'All statuses' },
              ...uniqueValues(auctions, 'status').map((value) => ({
                value,
                label: String(value).replaceAll('_', ' '),
              })),
            ],
          },
        ]}
        onReset={resetFilters}
        hasActiveFilters={hasActiveFilters}
      />

      {auctionsQuery.isLoading ? (
        <LoadingState label="Loading auctions..." />
      ) : auctionsQuery.isError ? (
        <ErrorState message={auctionsQuery.error.message} onRetry={auctionsQuery.refetch} />
      ) : auctions.length === 0 ? (
        <EmptyState icon={Gavel} title={`No ${tab} auctions`} />
      ) : filteredAuctions.length === 0 ? (
        <EmptyState
          icon={Gavel}
          title="No auctions match your filters"
          description="Try clearing or changing the search and filters."
          action={
            <Button size="sm" variant="outline" onClick={resetFilters}>
              Reset filters
            </Button>
          }
        />
      ) : (
        <div className="overflow-x-auto rounded-lg border bg-background">
          <table className="w-full text-left text-sm">
            <thead className="border-b bg-muted/40 text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-4 py-3">Listing</th>
                <th className="px-4 py-3">Seller</th>
                <th className="px-4 py-3">Base Amount</th>
                <th className="px-4 py-3">Current Bid</th>
                <th className="px-4 py-3">Highest Bidder</th>
                <th className="px-4 py-3">Ends At</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredAuctions.map((a) => (
                <tr key={a.id} className="hover:bg-muted/20">
                  <td className="px-4 py-3 font-medium">{a.listing_title}</td>
                  <td className="px-4 py-3">{a.seller_name || '-'}</td>
                  <td className="px-4 py-3">{formatPrice(a.base_amount)}</td>
                  <td className="px-4 py-3 font-medium text-primary">
                    {a.current_amount ? formatPrice(a.current_amount) : '-'}
                  </td>
                  <td className="px-4 py-3">{a.bidder_name || '-'}</td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{formatDate(a.ends_at)}</td>
                  <td className="px-4 py-3">
                    <Badge variant="outline" className="capitalize">
                      {String(a.status || '').replaceAll('_', ' ')}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default AdminAuctionsPage
