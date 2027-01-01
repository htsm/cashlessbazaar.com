import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { Mail, Trash2 } from 'lucide-react'
import { adminClient } from '@/api/admin-client'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { AdminFilterBar } from '@/components/common/AdminFilterBar'
import { ConfirmDialog } from '@/components/common/ConfirmDialog'
import { EmptyState, ErrorState, LoadingState } from '@/components/common/StateViews'
import { matchesSearch } from '@/lib/filter'
import { formatDate } from '@/lib/format'

const STATUS_BADGE = {
  open: 'bg-red-50 text-red-700 border-red-200',
  in_progress: 'bg-amber-50 text-amber-700 border-amber-200',
  resolved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
}

export function AdminContactMessagesPage() {
  const qc = useQueryClient()
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const messagesQuery = useQuery({
    queryKey: ['admin-contact-messages'],
    queryFn: async () => (await adminClient.get('/admin/contact-messages')).data.data || [],
  })

  const updateStatus = useMutation({
    mutationFn: ({ id, status }) =>
      adminClient.patch(`/admin/contact-messages/${id}`, { status }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin-contact-messages'] })
      toast.success('Query status updated.')
    },
    onError: (err) => toast.error(err.message || 'Could not update query.'),
  })

  const deleteMessage = useMutation({
    mutationFn: (id) => adminClient.delete(`/admin/contact-messages/${id}`),
    onSuccess: () => {
      setDeleteTarget(null)
      qc.invalidateQueries({ queryKey: ['admin-contact-messages'] })
      toast.success('Query deleted.')
    },
    onError: (err) => toast.error(err.message || 'Could not delete query.'),
  })

  if (messagesQuery.isLoading) return <LoadingState label="Loading contact queries..." />
  if (messagesQuery.isError) {
    return <ErrorState message={messagesQuery.error.message} onRetry={messagesQuery.refetch} />
  }

  const messages = messagesQuery.data || []
  const hasActiveFilters = Boolean(search.trim()) || statusFilter !== 'all'

  const resetFilters = () => {
    setSearch('')
    setStatusFilter('all')
  }

  const filteredMessages = messages.filter(
    (msg) =>
      matchesSearch(
        search,
        `#${msg.id}`,
        msg.subject,
        msg.topic,
        msg.name,
        msg.email,
        msg.phone,
        msg.message,
        msg.status,
      ) && (statusFilter === 'all' || msg.status === statusFilter),
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Contact Queries</h1>
        <p className="text-sm text-muted-foreground">
          Problems and inquiries submitted through the Contact Us form.
        </p>
      </div>

      <AdminFilterBar
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search queries by name, email, subject or message..."
        filters={[
          {
            key: 'status',
            label: 'Query status',
            value: statusFilter,
            onChange: setStatusFilter,
            options: [
              { value: 'all', label: 'All statuses' },
              { value: 'open', label: 'Open' },
              { value: 'in_progress', label: 'In Progress' },
              { value: 'resolved', label: 'Resolved' },
            ],
          },
        ]}
        onReset={resetFilters}
        hasActiveFilters={hasActiveFilters}
      />

      {messages.length === 0 ? (
        <EmptyState
          icon={Mail}
          title="No contact queries yet"
          description="Messages submitted by users on the Contact Us page will appear here."
        />
      ) : filteredMessages.length === 0 ? (
        <EmptyState
          icon={Mail}
          title="No queries match your filters"
          description="Try clearing or changing the search and filters."
          action={
            <Button size="sm" variant="outline" onClick={resetFilters}>
              Reset filters
            </Button>
          }
        />
      ) : (
        <div className="space-y-3">
          {filteredMessages.map((msg) => (
            <Card key={msg.id}>
              <CardContent className="space-y-3 p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold">{msg.subject || msg.topic || 'Contact Query'}</span>
                      <Badge variant="outline" className={`capitalize ${STATUS_BADGE[msg.status] || ''}`}>
                        {String(msg.status || '').replaceAll('_', ' ')}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      From: <span className="font-medium text-foreground">{msg.name}</span> · {msg.email}
                      {msg.phone ? ` · ${msg.phone}` : ''} · {formatDate(msg.created_at)}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      aria-label="Update query status"
                      value={msg.status}
                      onChange={(e) =>
                        updateStatus.mutate({ id: msg.id, status: e.target.value })
                      }
                      className="h-8 rounded-md border border-input bg-background px-2 text-xs"
                    >
                      <option value="open">Open</option>
                      <option value="in_progress">In Progress</option>
                      <option value="resolved">Resolved</option>
                    </select>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-destructive hover:text-destructive"
                      onClick={() => setDeleteTarget(msg)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <p className="whitespace-pre-line rounded-md bg-muted/40 p-3 text-sm text-foreground">
                  {msg.message}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete Contact Query"
        description={`Are you sure you want to delete the query from "${deleteTarget?.name || ''}"? This action cannot be undone.`}
        loading={deleteMessage.isPending}
        onConfirm={() => deleteTarget && deleteMessage.mutate(deleteTarget.id)}
      />
    </div>
  )
}

export default AdminContactMessagesPage
