import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { Scale } from 'lucide-react'
import { adminClient } from '@/api/admin-client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { AdminFilterBar } from '@/components/common/AdminFilterBar'
import { EmptyState, ErrorState, LoadingState } from '@/components/common/StateViews'
import { matchesSearch, uniqueValues } from '@/lib/filter'

export function AdminDisputesPage() {
  const qc = useQueryClient()
  const [resolvingId, setResolvingId] = useState(null)
  const [resolution, setResolution] = useState('')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const disputesQuery = useQuery({
    queryKey: ['admin-disputes'],
    queryFn: async () => (await adminClient.get('/admin/disputes')).data.data || [],
  })

  const resolve = useMutation({
    mutationFn: ({ id, text }) =>
      adminClient.post(`/admin/disputes/${id}/resolve`, { resolution: text }),
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['admin-disputes'] })
      setResolvingId(null)
      setResolution('')
      toast.success(res.data?.message || 'Dispute resolved.')
    },
    onError: (err) => toast.error(err.message),
  })

  if (disputesQuery.isLoading) return <LoadingState label="Loading disputes..." />
  if (disputesQuery.isError) return <ErrorState message={disputesQuery.error.message} onRetry={disputesQuery.refetch} />

  const disputes = disputesQuery.data || []
  const hasActiveFilters = Boolean(search.trim()) || statusFilter !== 'all'

  const resetFilters = () => {
    setSearch('')
    setStatusFilter('all')
  }

  const filteredDisputes = disputes.filter(
    (d) =>
      matchesSearch(
        search,
        `#${d.id}`,
        d.id,
        d.raised_by_name,
        d.raised_by_mobile,
        d.reason,
        d.resolution,
        d.status,
      ) && (statusFilter === 'all' || d.status === statusFilter),
  )

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Disputes</h1>

      <AdminFilterBar
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search disputes by ID, user or reason..."
        filters={[
          {
            key: 'status',
            label: 'Dispute status',
            value: statusFilter,
            onChange: setStatusFilter,
            options: [
              { value: 'all', label: 'All statuses' },
              ...uniqueValues(disputes, 'status').map((value) => ({
                value,
                label: String(value).replaceAll('_', ' '),
              })),
            ],
          },
        ]}
        onReset={resetFilters}
        hasActiveFilters={hasActiveFilters}
      />

      {disputes.length === 0 ? (
        <EmptyState icon={Scale} title="No disputes" description="All clear." />
      ) : filteredDisputes.length === 0 ? (
        <EmptyState
          icon={Scale}
          title="No disputes match your filters"
          description="Try clearing or changing the search and filters."
          action={
            <Button size="sm" variant="outline" onClick={resetFilters}>
              Reset filters
            </Button>
          }
        />
      ) : (
        <div className="space-y-3">
          {filteredDisputes.map((d) => (
            <Card key={d.id}>
              <CardContent className="space-y-3 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">Dispute #{d.id}</span>
                      <Badge variant={d.status === 'resolved' ? 'secondary' : 'destructive'}>
                        {String(d.status || '').replaceAll('_', ' ')}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Raised by {d.raised_by_name || d.raised_by_mobile}
                    </p>
                  </div>
                  {d.status !== 'resolved' ? (
                    <Button size="sm" onClick={() => setResolvingId(resolvingId === d.id ? null : d.id)}>
                      Resolve
                    </Button>
                  ) : null}
                </div>
                <p className="text-sm">{d.reason}</p>
                {d.resolution ? (
                  <p className="rounded bg-muted/50 px-3 py-2 text-xs">Resolution: {d.resolution}</p>
                ) : null}
                {resolvingId === d.id ? (
                  <div className="flex gap-2">
                    <Input
                      value={resolution}
                      onChange={(e) => setResolution(e.target.value)}
                      placeholder="Enter resolution..."
                    />
                    <Button
                      size="sm"
                      disabled={!resolution.trim() || resolve.isPending}
                      onClick={() => resolve.mutate({ id: d.id, text: resolution.trim() })}
                    >
                      Save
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

export default AdminDisputesPage
