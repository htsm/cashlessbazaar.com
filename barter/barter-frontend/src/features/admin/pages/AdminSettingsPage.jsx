import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { adminClient } from '@/api/admin-client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { ErrorState, LoadingState } from '@/components/common/StateViews'

export function AdminSettingsPage() {
  const qc = useQueryClient()
  const [drafts, setDrafts] = useState({})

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

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Platform Settings</h1>
      <Card>
        <CardContent className="space-y-4 p-4">
          {settings.map((s) => (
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
    </div>
  )
}

export default AdminSettingsPage
