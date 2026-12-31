import { useSearchParams } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { Trash2, Users } from 'lucide-react'
import { adminClient } from '@/api/admin-client'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { EmptyState, ErrorState, LoadingState } from '@/components/common/StateViews'
import { formatDate, formatPrice } from '@/lib/format'

export function AdminUsersPage() {
  const [searchParams] = useSearchParams()
  const tab = searchParams.get('tab') || 'users'
  const qc = useQueryClient()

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

  const deleteUser = useMutation({
    mutationFn: (id) => adminClient.delete(`/admin/users/${id}`),
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['admin-users'] })
      toast.success(res.data?.message || 'User deleted.')
    },
    onError: (err) => toast.error(err.message),
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Users & Catalog</h1>
        <p className="text-sm text-muted-foreground">Manage users, products, and services.</p>
      </div>

      {tab === 'users' ? (
        usersQuery.isLoading ? (
          <LoadingState label="Loading users..." />
        ) : usersQuery.isError ? (
          <ErrorState message={usersQuery.error.message} onRetry={usersQuery.refetch} />
        ) : (usersQuery.data || []).length === 0 ? (
          <EmptyState icon={Users} title="No users found" />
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
                {usersQuery.data.map((u) => (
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
                          onClick={() => deleteUser.mutate(u.id)}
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
      ) : (listingsQuery.data || []).length === 0 ? (
        <EmptyState title={`No ${tab} found`} />
      ) : (
        <div className="overflow-x-auto rounded-lg border bg-background">
          <table className="w-full text-left text-sm">
            <thead className="border-b bg-muted/40 text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Seller</th>
                <th className="px-4 py-3">Mode</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Created</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {listingsQuery.data.map((item) => (
                <tr key={item.id} className="hover:bg-muted/20">
                  <td className="px-4 py-3 text-muted-foreground">#{item.id}</td>
                  <td className="px-4 py-3 font-medium">{item.title}</td>
                  <td className="px-4 py-3 text-muted-foreground">{item.category_title}</td>
                  <td className="px-4 py-3">{item.seller_name || item.seller_mobile}</td>
                  <td className="px-4 py-3 capitalize">{item.selling_mode.replace('_', ' ')}</td>
                  <td className="px-4 py-3 font-medium text-primary">{formatPrice(item.price)}</td>
                  <td className="px-4 py-3">
                    <Badge variant="outline" className="capitalize">{item.status}</Badge>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{formatDate(item.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default AdminUsersPage
