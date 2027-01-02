import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { Trash2, Users } from 'lucide-react'
import { adminClient } from '@/api/admin-client'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { AdminFilterBar } from '@/components/common/AdminFilterBar'
import { ConfirmDialog } from '@/components/common/ConfirmDialog'
import { EmptyState, ErrorState, LoadingState } from '@/components/common/StateViews'
import { matchesSearch, uniqueValues } from '@/lib/filter'
import { formatDate, formatPrice } from '@/lib/format'
import { resolveImageUrl } from '@/lib/format'

export function AdminUsersPage() {
  const [searchParams] = useSearchParams()
  const tab = searchParams.get('tab') || 'users'
  const qc = useQueryClient()

  const [filters, setFilters] = useState({ tab, search: '', status: 'all' })

  if (filters.tab !== tab) {
    setFilters({ tab, search: '', status: 'all' })
  }

  const search = filters.search
  const statusFilter = filters.status

  const usersQuery = useQuery({
    queryKey: ['admin-users'],
    enabled: tab === 'users',
    queryFn: async () => (await adminClient.get('/admin/users')).data.data || [],
  })

  const listingsQuery = useQuery({
    queryKey: ['admin-listings-by-type', tab],
    enabled: tab === 'products' || tab === 'services',
    queryFn: async () => {
      const type = tab === 'products' ? 'product' : 'service'
      return (await adminClient.get(`/admin/listings?type=${type}`)).data.data || []
    },
  })

  const updateStatus = useMutation({
    mutationFn: ({ id, status }) => adminClient.patch(`/admin/users/${id}/status`, { status }),
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['admin-users'] })
      toast.success(res.data?.message || 'User updated.')
    },
    onError: (err) => toast.error(err.message),
  })

  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleteListingTarget, setDeleteListingTarget] = useState(null)
  const deleteUser = useMutation({
    mutationFn: (id) => adminClient.delete(`/admin/users/${id}`),
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['admin-users'] })
      toast.success(res.data?.message || 'User deleted.')
    },
    onError: (err) => toast.error(err.message),
  })

  const deleteListing = useMutation({
    mutationFn: (id) => adminClient.delete(`/admin/listings/${id}`),
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['admin-listings-by-type'] })
      setDeleteListingTarget(null)
      toast.success(res.data?.message || 'Listing deleted.')
    },
    onError: (err) => toast.error(err.message),
  })

  const users = usersQuery.data || []
  const listings = listingsQuery.data || []
  const isUsersTab = tab === 'users'
  const activeItems = isUsersTab ? users : listings
  const hasActiveFilters = Boolean(search.trim()) || statusFilter !== 'all'

  const resetFilters = () => {
    setFilters((prev) => ({ ...prev, search: '', status: 'all' }))
  }

  const statusOptions = [
    { value: 'all', label: 'All statuses' },
    ...uniqueValues(activeItems, 'status').map((value) => ({
      value,
      label: String(value).replaceAll('_', ' '),
    })),
  ]

  const filteredUsers = users.filter(
    (u) =>
      matchesSearch(search, `#${u.id}`, u.id, u.name, u.mobile, u.email, u.city, u.state, u.status) &&
      (statusFilter === 'all' || u.status === statusFilter),
  )

  const filteredListings = listings.filter(
    (item) =>
      matchesSearch(
        search,
        `#${item.id}`,
        item.id,
        item.title,
        item.category_title,
        item.seller_name,
        item.seller_mobile,
        item.selling_mode,
        item.listing_type,
        item.status,
      ) && (statusFilter === 'all' || item.status === statusFilter),
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Users & Catalog</h1>
        <p className="text-sm text-muted-foreground">Manage users, products, and services.</p>
      </div>

      <AdminFilterBar
        search={search}
        onSearchChange={(value) => setFilters((prev) => ({ ...prev, search: value }))}
        searchPlaceholder={
          isUsersTab
            ? 'Search users by ID, name, mobile or email...'
            : `Search ${tab} by ID, title, category or seller...`
        }
        filters={[
          {
            key: 'status',
            label: 'Status',
            value: statusFilter,
            onChange: (value) => setFilters((prev) => ({ ...prev, status: value })),
            options: statusOptions,
          },
        ]}
        onReset={resetFilters}
        hasActiveFilters={hasActiveFilters}
      />

      {isUsersTab ? (
        usersQuery.isLoading ? (
          <LoadingState label="Loading users..." />
        ) : usersQuery.isError ? (
          <ErrorState message={usersQuery.error.message} onRetry={usersQuery.refetch} />
        ) : users.length === 0 ? (
          <EmptyState icon={Users} title="No users found" />
        ) : filteredUsers.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No users match your filters"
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
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Mobile</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Joined</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-muted/20">
                    <td className="px-4 py-3 text-muted-foreground">#{u.id}</td>
                    <td className="px-4 py-3 font-medium">{u.name || 'Unnamed'}</td>
                    <td className="px-4 py-3">{u.mobile}</td>
                    <td className="px-4 py-3 text-muted-foreground">{u.email || '-'}</td>
                    <td className="px-4 py-3">
                      <Badge variant={u.status === 'active' ? 'secondary' : 'destructive'}>
                        {u.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">
                      {formatDate(u.created_at)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex gap-2">
                        {u.status === 'active' ? (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateStatus.mutate({ id: u.id, status: 'suspended' })}
                          >
                            Suspend
                          </Button>
                        ) : (
                          <Button
                            size="sm"
                            onClick={() => updateStatus.mutate({ id: u.id, status: 'active' })}
                          >
                            Activate
                          </Button>
                        )}
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-destructive hover:text-destructive"
                          onClick={() => setDeleteTarget(u)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      ) : listingsQuery.isLoading ? (
        <LoadingState label={`Loading ${tab}...`} />
      ) : listingsQuery.isError ? (
        <ErrorState message={listingsQuery.error.message} onRetry={listingsQuery.refetch} />
      ) : listings.length === 0 ? (
        <EmptyState title={`No ${tab} found`} />
      ) : filteredListings.length === 0 ? (
        <EmptyState
          title={`No ${tab} match your filters`}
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
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Seller</th>
                <th className="px-4 py-3">Mode</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredListings.map((item) => (
                <tr key={item.id} className="hover:bg-muted/20">
                  <td className="px-4 py-3 text-muted-foreground">#{item.id}</td>
                  <td className="px-4 py-3 font-medium">
                    <div className="flex items-center gap-3">
                      {item.primary_image ? (
                        <img src={resolveImageUrl(item.primary_image)} alt={item.title} className="h-11 w-11 rounded-md object-cover" />
                      ) : <div className="h-11 w-11 rounded-md bg-muted" />}
                      <span>{item.title}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{item.category_title}</td>
                  <td className="px-4 py-3">{item.seller_name || item.seller_mobile}</td>
                  <td className="px-4 py-3 capitalize">{item.selling_mode.replace('_', ' ')}</td>
                  <td className="px-4 py-3 font-medium text-primary">{formatPrice(item.price)}</td>
                  <td className="px-4 py-3">
                    <Badge variant="outline" className="capitalize">{item.status}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <Button size="sm" variant="destructive" onClick={() => setDeleteListingTarget(item)}>
                      <Trash2 className="mr-1 h-4 w-4" /> Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete User"
        description={`Are you sure you want to delete user "${deleteTarget?.name || deleteTarget?.mobile || ''}"? This action cannot be undone.`}
        loading={deleteUser.isPending}
        onConfirm={() => {
          if (!deleteTarget) return
          deleteUser.mutate(deleteTarget.id, {
            onSuccess: () => setDeleteTarget(null),
          })
        }}
      />
      <ConfirmDialog
        open={Boolean(deleteListingTarget)}
        onOpenChange={(open) => !open && setDeleteListingTarget(null)}
        title="Delete Listing"
        description={`Are you sure you want to delete listing "${deleteListingTarget?.title || ''}"?`}
        loading={deleteListing.isPending}
        onConfirm={() => deleteListingTarget && deleteListing.mutate(deleteListingTarget.id)}
      />
    </div>
  )
}

export default AdminUsersPage
