import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { Settings } from 'lucide-react'
import { adminClient } from '@/api/admin-client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { AdminFilterBar } from '@/components/common/AdminFilterBar'
import { EmptyState, ErrorState, LoadingState } from '@/components/common/StateViews'
import { matchesSearch } from '@/lib/filter'

export function AdminSettingsPage() {
  const qc = useQueryClient()
  const [drafts, setDrafts] = useState({})
  const [search, setSearch] = useState('')

  const settingsQuery = useQuery({
    queryKey: ['admin-settings'],
    queryFn: async () => (await adminClient.get('/admin/settings')).data.data || [],
  })

  const save = useMutation({
    mutationFn: ({ key, value }) => adminClient.put(`/admin/settings/${key}`, { value }),
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['admin-settings'] })
      toast.success(res.data?.message || 'Setting saved.')
    },
    onError: (err) => toast.error(err.message),
  })

  if (settingsQuery.isLoading) return <LoadingState label="Loading settings..." />
  if (settingsQuery.isError) return <ErrorState message={settingsQuery.error.message} onRetry={settingsQuery.refetch} />

  const settings = settingsQuery.data || []
  const filteredSettings = settings.filter((s) =>
    matchesSearch(search, s.setting_key, s.setting_value, drafts[s.setting_key]),
  )

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Platform Settings</h1>

      <AdminFilterBar
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search settings by key or value..."
        onReset={() => setSearch('')}
        hasActiveFilters={Boolean(search.trim())}
      />

      {filteredSettings.length === 0 ? (
        <EmptyState
          icon={Settings}
          title={settings.length === 0 ? 'No settings found' : 'No settings match your search'}
          description={
            settings.length === 0
              ? 'Settings will appear here once configured.'
              : 'Try clearing or changing the search.'
          }
          action={
            settings.length > 0 ? (
              <Button size="sm" variant="outline" onClick={() => setSearch('')}>
                Reset search
              </Button>
            ) : undefined
          }
        />
      ) : (
        <Card>
          <CardContent className="space-y-4 p-4">
            {filteredSettings.map((s) => (
              <div key={s.setting_key} className="flex flex-wrap items-center justify-between gap-3 border-b pb-3 last:border-0 last:pb-0">
                <span className="text-sm font-medium">{s.setting_key}</span>
                <div className="flex gap-2">
                  <Input
                    className="w-32"
                    value={drafts[s.setting_key] ?? s.setting_value}
                    onChange={(e) =>
                      setDrafts((prev) => ({ ...prev, [s.setting_key]: e.target.value }))
                    }
                  />
                  <Button
                    size="sm"
                    disabled={save.isPending}
                    onClick={() =>
                      save.mutate({
                        key: s.setting_key,
                        value: drafts[s.setting_key] ?? s.setting_value,
                      })
                    }
                  >
                    Save
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default AdminSettingsPage
