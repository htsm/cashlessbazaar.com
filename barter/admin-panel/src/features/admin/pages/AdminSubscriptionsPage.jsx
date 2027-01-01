import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useSearchParams } from 'react-router-dom'
import { Check, Crown, Loader2, Plus } from 'lucide-react'
import { toast } from 'sonner'
import { adminApi } from '../api'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { EmptyState, ErrorState, LoadingState } from '@/components/common/StateViews'
import { formatDate, formatPrice } from '@/lib/format'

const LIMIT_PRESETS = [1, 5, 10, 25]
const NAME_MAX = 40
const EMPTY_PLAN = {
  name: '',
  price: 0,
  posting_limit: 1,
  is_active: true,
}

function Field({ id, label, error, hint, aside, children }) {
  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium text-foreground">
          {label}
        </label>
        {aside ? <span className="text-xs tabular-nums text-muted-foreground">{aside}</span> : null}
      </div>
      {children}
      {error ? (
        <p role="alert" className="text-xs text-destructive">{error.message}</p>
      ) : hint ? (
        <p className="text-xs text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  )
}

function PlanPreview({ name, price, limit, isActive }) {
  const hasPrice = Number.isFinite(price) && price >= 0
  const hasLimit = Number.isInteger(limit) && limit >= 1

  return (
    <aside className="hidden flex-col justify-center border-l border-border/70 bg-gradient-to-b from-primary/5 via-muted/20 to-muted/40 p-6 md:flex">
      <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
        Live preview
      </p>

      <div
        className={`overflow-hidden rounded-2xl border bg-background shadow-lg transition-opacity ${
          isActive ? '' : 'opacity-60'
        }`}
      >
        <div className="h-1.5 bg-primary" />
        <div className="space-y-5 p-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Crown className="h-5 w-5" />
            </div>
            <span
              className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                isActive ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'
              }`}
            >
              {isActive ? 'Active' : 'Hidden'}
            </span>
          </div>

          <div className="space-y-1">
            <p className="break-words font-heading text-base font-semibold text-foreground">
              {name?.trim() || 'Plan name'}
            </p>
            <p className="break-words text-3xl font-bold tracking-tight text-foreground">
              {!hasPrice ? '—' : price === 0 ? 'Free' : formatPrice(price)}
            </p>
          </div>

          <div className="flex items-center gap-2 border-t pt-4 text-sm text-muted-foreground">
            <Check className="h-4 w-4 shrink-0 text-primary" />
            {hasLimit ? `Up to ${limit} ${limit === 1 ? 'listing' : 'listings'}` : 'Listing limit'}
          </div>
        </div>
      </div>
    </aside>
  )
}

export function AdminSubscriptionsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [createOpen, setCreateOpen] = useState(false)
  const activeTab = searchParams.get('tab') === 'subscribers' ? 'subscribers' : 'plans'
  const queryClient = useQueryClient()
  const form = useForm({ defaultValues: EMPTY_PLAN })

  const plansQuery = useQuery({
    queryKey: ['admin-plans'],
    queryFn: async () => (await adminApi.getPlans()).data || [],
    enabled: activeTab === 'plans',
  })

  const subscribersQuery = useQuery({
    queryKey: ['admin-subscribers'],
    queryFn: async () => (await adminApi.getSubscribers()).data || [],
    enabled: activeTab === 'subscribers',
  })

  const createPlan = useMutation({
    mutationFn: (payload) => adminApi.createPlan(payload),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['admin-plans'] })
      queryClient.invalidateQueries({ queryKey: ['plans'] })
      queryClient.invalidateQueries({ queryKey: ['admin-dashboard'] })
      form.reset(EMPTY_PLAN)
      setCreateOpen(false)
      toast.success(response.message || 'Subscription plan created.')
    },
    onError: (error) => toast.error(error.message),
  })

  const handleCreateOpenChange = (open) => {
    if (createPlan.isPending) return
    setCreateOpen(open)
    if (!open) form.reset(EMPTY_PLAN)
  }

  const submitPlan = (values) => {
    createPlan.mutate({
      name: values.name.trim(),
      price: Number(values.price),
      posting_limit: Number(values.posting_limit),
      is_active: Boolean(values.is_active),
    })
  }

  const query = activeTab === 'plans' ? plansQuery : subscribersQuery
  const records = query.data || []

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Subscriptions</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage plans and review subscriber accounts.
          </p>
        </div>
        {activeTab === 'plans' ? (
          <Button className="gap-2 rounded-xl" onClick={() => handleCreateOpenChange(true)}>
            <Plus className="h-4 w-4" />
            Add subscription
          </Button>
        ) : null}
      </div>

      <div role="tablist" aria-label="Subscription management" className="flex gap-6 border-b">
        {[
          { id: 'plans', label: 'Subscription List' },
          { id: 'subscribers', label: 'Subscribers' },
        ].map((tab) => (
          <button
            key={tab.id}
            id={`subscriptions-tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => setSearchParams({ tab: tab.id })}
            className={`-mb-px border-b-2 px-1 pb-3 text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {query.isLoading ? (
        <LoadingState label={activeTab === 'plans' ? 'Loading plans...' : 'Loading subscribers...'} />
      ) : query.isError ? (
        <ErrorState message={query.error.message} onRetry={query.refetch} />
      ) : records.length === 0 ? (
        <EmptyState
          icon={Crown}
          title={activeTab === 'plans' ? 'No subscription plans' : 'No subscribers'}
          description={
            activeTab === 'plans'
              ? 'Create a plan to offer it to users.'
              : 'Subscribers will appear here after users subscribe.'
          }
          action={
            activeTab === 'plans' ? (
              <Button variant="outline" className="rounded-xl" onClick={() => handleCreateOpenChange(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Add subscription
              </Button>
            ) : null
          }
        />
      ) : activeTab === 'plans' ? (
        <Card className="rounded-xl">
          <CardContent className="overflow-x-auto p-0">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b bg-muted/40 text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-4 py-3">Plan</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Listing limit</th>
                  <th className="px-4 py-3">Subscribers</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {records.map((plan) => {
                  const isActive = Number(plan.is_active) === 1
                  return (
                    <tr key={plan.id}>
                      <td className="px-4 py-3 font-medium">{plan.name}</td>
                      <td className="px-4 py-3">{formatPrice(plan.price)}</td>
                      <td className="px-4 py-3">{plan.posting_limit}</td>
                      <td className="px-4 py-3">
                        {Number(plan.active_subscribers || 0).toLocaleString('en-IN')}
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant={isActive ? 'default' : 'secondary'}>
                          {isActive ? 'Active' : 'Inactive'}
                        </Badge>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </CardContent>
        </Card>
      ) : (
        <Card className="rounded-xl">
          <CardContent className="overflow-x-auto p-0">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="border-b bg-muted/40 text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-4 py-3">User</th>
                  <th className="px-4 py-3">Plan</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Started</th>
                  <th className="px-4 py-3">Ends</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {records.map((subscriber) => (
                  <tr key={subscriber.id}>
                    <td className="px-4 py-3">
                      <p className="font-medium">{subscriber.user_name}</p>
                      <p className="text-xs text-muted-foreground">
                        {subscriber.user_email || subscriber.user_mobile || '—'}
                      </p>
                    </td>
                    <td className="px-4 py-3">{subscriber.plan_name}</td>
                    <td className="px-4 py-3">{formatPrice(subscriber.plan_price)}</td>
                    <td className="px-4 py-3">
                      <Badge variant={subscriber.status === 'active' ? 'default' : 'secondary'}>
                        {subscriber.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">{formatDate(subscriber.starts_at)}</td>
                    <td className="px-4 py-3">{formatDate(subscriber.ends_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}

      <CreatePlanDialog
        open={createOpen}
        onOpenChange={handleCreateOpenChange}
        form={form}
        onSubmit={submitPlan}
        isPending={createPlan.isPending}
      />
    </div>
  )
}

export function CreatePlanDialog({ open, onOpenChange, form, onSubmit, isPending }) {
  const { errors } = form.formState
  const [name, price, limit, isActive] = useWatch({
    control: form.control,
    name: ['name', 'price', 'posting_limit', 'is_active'],
  })

  const inputClass = 'h-11 rounded-xl bg-background text-sm shadow-sm'

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="block w-[calc(100%-2rem)] overflow-hidden rounded-2xl border border-border/70 bg-background p-0 shadow-2xl sm:max-w-3xl">
        <div className="flex max-h-[90vh] flex-col">
          <div className="flex items-center gap-3 border-b bg-muted/15 px-6 py-5 pr-14">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Crown className="h-5 w-5" />
            </div>
            <div className="min-w-0 space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
                Subscription setup
              </p>
              <DialogTitle className="font-heading text-xl font-semibold tracking-tight text-foreground">
                Create a plan
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                Define what members receive and how much it costs.
              </DialogDescription>
            </div>
          </div>

          <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="flex min-h-0 flex-1 flex-col">
            <div className="grid min-h-0 flex-1 md:grid-cols-[minmax(0,1fr)_260px]">
              <div className="min-h-0 space-y-6 overflow-y-auto px-6 py-6">
                <Field
                  id="plan-name"
                  label="Plan name"
                  error={errors.name}
                  aside={`${name?.length || 0}/${NAME_MAX}`}
                >
                  <Input
                    id="plan-name"
                    autoFocus
                    placeholder="e.g. Gold or Premium"
                    className={`${inputClass} px-3`}
                    aria-invalid={Boolean(errors.name)}
                    {...form.register('name', {
                      required: 'Plan name is required.',
                      maxLength: { value: NAME_MAX, message: `Use ${NAME_MAX} characters or fewer.` },
                      validate: (value) => value.trim() !== '' || 'Plan name is required.',
                    })}
                  />
                </Field>

                <div className="grid grid-cols-1 gap-5 min-[420px]:grid-cols-2">
                  <Field id="plan-price" label="Price" error={errors.price} hint="Enter 0 for a free plan.">
                    <div className="relative">
                      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm font-medium text-muted-foreground">
                        ₹
                      </span>
                      <Input
                        id="plan-price"
                        type="number"
                        inputMode="decimal"
                        min="0"
                        step="0.01"
                        className={`${inputClass} pl-8 pr-3`}
                        aria-invalid={Boolean(errors.price)}
                        {...form.register('price', {
                          required: 'Price is required.',
                          valueAsNumber: true,
                          min: { value: 0, message: 'Price cannot be negative.' },
                        })}
                      />
                    </div>
                  </Field>

                  <Field id="plan-limit" label="Listings per plan" error={errors.posting_limit}>
                    <div className="space-y-2">
                      <div className="grid grid-cols-4 gap-2" role="group" aria-label="Common listing limits">
                        {LIMIT_PRESETS.map((preset) => (
                          <button
                            key={preset}
                            type="button"
                            aria-pressed={limit === preset}
                            onClick={() =>
                              form.setValue('posting_limit', preset, {
                                shouldDirty: true,
                                shouldValidate: true,
                              })
                            }
                            className={`h-10 min-w-0 rounded-lg border text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                              limit === preset
                                ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                                : 'border-border bg-background text-muted-foreground hover:border-primary/40 hover:bg-muted/50 hover:text-foreground'
                            }`}
                          >
                            {preset}
                          </button>
                        ))}
                      </div>
                      <Input
                        id="plan-limit"
                        type="number"
                        inputMode="numeric"
                        min="1"
                        step="1"
                        placeholder="Custom limit"
                        className={`${inputClass} px-3`}
                        aria-invalid={Boolean(errors.posting_limit)}
                        {...form.register('posting_limit', {
                          required: 'Listing limit is required.',
                          valueAsNumber: true,
                          min: { value: 1, message: 'Listing limit must be at least 1.' },
                          validate: (value) => Number.isInteger(value) || 'Use a whole number.',
                        })}
                      />
                    </div>
                  </Field>
                </div>

                <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-border/70 bg-muted/20 p-4 transition-colors hover:bg-muted/40">
                  <span className="space-y-1">
                    <span className="block text-sm font-medium text-foreground">Make plan available</span>
                    <span className="block text-xs leading-5 text-muted-foreground">
                      Users can see and subscribe to this plan.
                    </span>
                  </span>
                  <span className="relative inline-flex shrink-0">
                    <input type="checkbox" role="switch" className="peer sr-only" {...form.register('is_active')} />
                    <span className="h-6 w-11 rounded-full bg-muted-foreground/30 transition-colors peer-checked:bg-primary peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2" />
                    <span className="pointer-events-none absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-background shadow-sm transition-transform peer-checked:translate-x-5" />
                  </span>
                </label>
              </div>

              <PlanPreview name={name} price={price} limit={limit} isActive={Boolean(isActive)} />
            </div>

            <div className="flex justify-end gap-3 border-t bg-background px-6 py-4">
              <Button
                type="button"
                variant="outline"
                className="h-10 rounded-xl px-4"
                onClick={() => onOpenChange(false)}
                disabled={isPending}
              >
                Cancel
              </Button>
              <Button type="submit" className="h-10 min-w-32 gap-1.5 rounded-xl px-5" disabled={isPending}>
                {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
                {isPending ? 'Saving...' : 'Save plan'}
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  )
}