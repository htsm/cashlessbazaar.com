import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import {
  ChartNoAxesCombined,
  Crown,
  PackageCheck,
  ShoppingBag,
  Users,
} from 'lucide-react'
import { adminApi } from '../api'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ErrorState, LoadingState } from '@/components/common/StateViews'

export function AdminDashboardPage() {
  const dashboardQuery = useQuery({
    queryKey: ['admin-dashboard'],
    queryFn: async () => (await adminApi.getDashboard()).data,
  })

  if (dashboardQuery.isLoading) return <LoadingState label="Loading dashboard..." />
  if (dashboardQuery.isError) {
    return <ErrorState message={dashboardQuery.error.message} onRetry={dashboardQuery.refetch} />
  }

  const summary = dashboardQuery.data || {}
  const metrics = [
    { label: 'Total users', value: summary.total_users, to: '/admin/users?tab=users', icon: Users },
    { label: 'Pending listings', value: summary.pending_listings, to: '/admin/listings', icon: ChartNoAxesCombined },
    { label: 'Approved listings', value: summary.approved_listings, to: '/admin/listings', icon: PackageCheck },
    { label: 'Total orders', value: summary.total_orders, to: '/admin/orders', icon: ShoppingBag },
    { label: 'Active subscribers', value: summary.active_subscribers, to: '/admin/subscriptions?tab=subscribers', icon: Crown },
    { label: 'Active plans', value: summary.active_plans, to: '/admin/subscriptions?tab=plans', icon: Crown },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground">Overview of marketplace activity.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {metrics.map((metric) => {
          const Icon = metric.icon
          return (
            <Link key={metric.label} to={metric.to} className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <Card className="h-full transition-colors hover:border-primary/40">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{metric.label}</CardTitle>
                  <Icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">{Number(metric.value || 0).toLocaleString('en-IN')}</p>
                </CardContent>
              </Card>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

export default AdminDashboardPage
