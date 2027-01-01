import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { Check, Crown } from 'lucide-react'
import { apiClient } from '@/api/client'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ErrorState, LoadingState } from '@/components/common/StateViews'
import { formatPrice } from '@/lib/format'
import { openRazorpayCheckout } from '@/lib/razorpay'
import { useAuthStore } from '@/store/auth-store'

export function PlanPage() {
  const qc = useQueryClient()
  const user = useAuthStore((s) => s.user)

  const plansQuery = useQuery({
    queryKey: ['plans'],
    queryFn: async () => (await apiClient.get('/plans')).data.data || [],
  })

  const myPlanQuery = useQuery({
    queryKey: ['my-plan'],
    queryFn: async () => (await apiClient.get('/plans/me')).data.data,
  })

  const subscribe = useMutation({
    mutationFn: async (plan) => {
      if (Number(plan.price) <= 0) {
        return apiClient.post('/plans/subscribe', { plan_id: plan.id })
      }
      const orderRes = await apiClient.post('/payments/razorpay/create-order', {
        purpose: 'subscription',
        plan_id: plan.id,
      })
      const rzpOrder = orderRes.data?.data
      const rzpResponse = await openRazorpayCheckout({
        keyId: rzpOrder.razorpay_key_id,
        orderId: rzpOrder.razorpay_order_id,
        amount: rzpOrder.amount,
        currency: rzpOrder.currency,
        description: `${plan.name} Membership Plan`,
        prefill: {
          name: user?.name || '',
          email: user?.email || '',
          contact: user?.mobile || '',
        },
      })
      return apiClient.post('/payments/razorpay/verify', {
        ...rzpResponse,
        purpose: 'subscription',
        plan_id: plan.id,
      })
    },
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['my-plan'] })
      toast.success(res.data?.message || 'Plan updated.')
    },
    onError: (err) => toast.error(err.message),
  })

  if (plansQuery.isLoading || myPlanQuery.isLoading) return <LoadingState label="Loading plans..." />
  if (plansQuery.isError) return <ErrorState message={plansQuery.error.message} onRetry={plansQuery.refetch} />

  const plans = plansQuery.data || []
  const current = myPlanQuery.data

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Membership & Plans</h1>
        <p className="text-sm text-muted-foreground">
          Current plan: <strong>{current?.plan?.plan_name || 'Free'}</strong> · Used{' '}
          {current?.used_count ?? 0} / {current?.posting_limit ?? 1} posts ({current?.remaining ?? 0} remaining).
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {plans.map((plan) => {
          const isCurrent = current?.plan?.plan_id === plan.id
          return (
            <Card key={plan.id} className={isCurrent ? 'border-primary' : ''}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-1.5 text-lg">
                    <Crown className="h-4 w-4 text-primary" /> {plan.name}
                  </CardTitle>
                  {isCurrent ? <Badge>Active</Badge> : null}
                </div>
                <CardDescription className="text-xl font-bold text-foreground">
                  {Number(plan.price) === 0 ? 'Free' : formatPrice(plan.price)}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Check className="h-4 w-4 text-emerald-600" /> Up to {plan.posting_limit} listings
                </p>
                <Button
                  className="w-full"
                  variant={isCurrent ? 'outline' : 'default'}
                  disabled={isCurrent || subscribe.isPending}
                  onClick={() => subscribe.mutate(plan)}
                >
                  {isCurrent ? 'Current plan' : Number(plan.price) > 0 ? 'Pay & Subscribe' : 'Choose plan'}
                </Button>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
