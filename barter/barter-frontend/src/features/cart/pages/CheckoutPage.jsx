import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { CheckCircle2, CreditCard, Truck } from 'lucide-react'
import { apiClient } from '@/api/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { EmptyState, ErrorState, LoadingState } from '@/components/common/StateViews'
import { formatPrice } from '@/lib/format'
import { openRazorpayCheckout } from '@/lib/razorpay'
import { useCart } from '../hooks'

export function CheckoutPage() {
  const navigate = useNavigate()
  const qc = useQueryClient()
  const { data, isLoading, isError, error, refetch } = useCart()
  const [paymentMethod, setPaymentMethod] = useState('razorpay')
  const [confirmed, setConfirmed] = useState(null)
  const [countdown, setCountdown] = useState(10)

  const form = useForm({
    defaultValues: {
      full_name: '',
      phone: '',
      line1: '',
      city: '',
      state: '',
      postal_code: '',
    },
  })

  useEffect(() => {
    if (!confirmed) return undefined
    if (countdown <= 0) {
      navigate('/', { replace: true })
      return undefined
    }

    const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
    return () => clearTimeout(timer)
  }, [confirmed, countdown, navigate])

  const placeOrder = useMutation({
    mutationFn: async (payload) => {
      const checkoutRes = await apiClient.post('/cart/checkout', payload)
      const result = checkoutRes.data?.data || {}

      if (payload.payment_method === 'razorpay') {
        const orderRes = await apiClient.post('/payments/razorpay/create-order', {
          purpose: 'order',
          payment_id: result.payment_id,
        })
        const rzpOrder = orderRes.data?.data
        const rzpResponse = await openRazorpayCheckout({
          keyId: rzpOrder.razorpay_key_id,
          orderId: rzpOrder.razorpay_order_id,
          amount: rzpOrder.amount,
          currency: rzpOrder.currency,
          description: 'CashlessBazar Order Payment',
          prefill: {
            name: payload.shipping_address?.full_name || '',
            contact: payload.shipping_address?.phone || '',
          },
        })
        await apiClient.post('/payments/razorpay/verify', {
          ...rzpResponse,
          purpose: 'order',
        })
      }
      return { ...result, paymentMethod: payload.payment_method }
    },
    onSuccess: (result) => {
      qc.invalidateQueries({ queryKey: ['cart'] })
      qc.invalidateQueries({ queryKey: ['orders'] })
      toast.success(
        result.paymentMethod === 'razorpay'
          ? 'Payment verified and order confirmed!'
          : 'Order placed with Cash on Delivery!',
      )
      setConfirmed(result)
      setCountdown(10)
    },
    onError: (err) => {
      if (err.status === 400 && err.message === 'No available items in cart.') {
        qc.invalidateQueries({ queryKey: ['cart'] })
      }
      toast.error(err.message || 'Could not place order.')
    },
  })

  if (confirmed) {
    return (
      <div className="mx-auto max-w-lg py-12 text-center">
        <Card>
          <CardContent className="space-y-4 p-8">
            <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
            <h1 className="text-2xl font-bold">Order Confirmed!</h1>
            <p className="text-sm text-muted-foreground">
              Your order ({confirmed.orders?.map((o) => `#${o.id}`).join(', ') || 'placed'}) has been
              received via <strong>{confirmed.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Razorpay'}</strong>.
              A confirmation email with product details has been queued.
            </p>
            <p className="text-sm font-medium text-primary">
              Total: {formatPrice(confirmed.total)}
            </p>
            <p className="text-xs text-muted-foreground">
              Redirecting to home page in <strong>{countdown}</strong> seconds...
            </p>
            <Button onClick={() => navigate('/')}>Go to Home now</Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (isLoading) return <LoadingState label="Loading checkout..." />
  if (isError) return <ErrorState message={error.message} onRetry={refetch} />

  const cartItems = data?.items || []
  const items = cartItems.filter((item) => item.status === 'approved')
  const unavailableItems = cartItems.length - items.length
  const total = data?.total || 0

  if (items.length === 0) {
    return (
      <EmptyState
        title={cartItems.length > 0 ? 'No available items to checkout' : 'Nothing to checkout'}
        description={
          cartItems.length > 0
            ? 'The items in your cart are no longer approved. Remove them or choose other listings.'
            : 'Your cart is empty.'
        }
        action={
          cartItems.length > 0
            ? <Link to="/cart"><Button>Review cart</Button></Link>
            : <Link to="/listings"><Button>Browse listings</Button></Link>
        }
      />
    )
  }

  const onSubmit = (values) => {
    placeOrder.mutate({
      payment_method: paymentMethod,
      shipping_address: values,
    })
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Checkout</h1>
        <p className="text-sm text-muted-foreground">Enter delivery details and choose your payment method.</p>
      </div>

      <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Delivery Address</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Full name</label>
                <Input {...form.register('full_name', { required: 'Full name is required.' })} placeholder="Full name" />
                {form.formState.errors.full_name ? (
                  <p className="text-xs text-red-600">{form.formState.errors.full_name.message}</p>
                ) : null}
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Phone</label>
                <Input
                  {...form.register('phone', {
                    required: 'Phone number is required.',
                    pattern: { value: /^[0-9+\-\s]{7,15}$/, message: 'Enter a valid phone number.' },
                  })}
                  placeholder="9876543210"
                />
                {form.formState.errors.phone ? (
                  <p className="text-xs text-red-600">{form.formState.errors.phone.message}</p>
                ) : null}
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-sm font-medium">Address line</label>
                <Input {...form.register('line1', { required: 'Address line is required.' })} placeholder="Street, area, landmark" />
                {form.formState.errors.line1 ? (
                  <p className="text-xs text-red-600">{form.formState.errors.line1.message}</p>
                ) : null}
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">City</label>
                <Input {...form.register('city', { required: 'City is required.' })} placeholder="Kolkata" />
                {form.formState.errors.city ? (
                  <p className="text-xs text-red-600">{form.formState.errors.city.message}</p>
                ) : null}
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">State</label>
                <Input {...form.register('state', { required: 'State is required.' })} placeholder="West Bengal" />
                {form.formState.errors.state ? (
                  <p className="text-xs text-red-600">{form.formState.errors.state.message}</p>
                ) : null}
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Postal code</label>
                <Input
                  {...form.register('postal_code', {
                    required: 'Postal code is required.',
                    pattern: { value: /^[0-9A-Za-z\-\s]{4,12}$/, message: 'Enter a valid postal code.' },
                  })}
                  placeholder="700001"
                />
                {form.formState.errors.postal_code ? (
                  <p className="text-xs text-red-600">{form.formState.errors.postal_code.message}</p>
                ) : null}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Payment Method</CardTitle>
              <CardDescription>Choose Cash on Delivery or online payment via Razorpay.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                disabled={placeOrder.isPending}
                onClick={() => setPaymentMethod('cod')}
                className={`flex items-center gap-3 rounded-lg border p-4 text-left transition ${
                  paymentMethod === 'cod' ? 'border-primary bg-primary/5' : 'hover:bg-muted/40'
                }`}
              >
                <Truck className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-semibold">Cash on Delivery</p>
                  <p className="text-xs text-muted-foreground">Pay when delivered</p>
                </div>
              </button>
              <button
                type="button"
                disabled={placeOrder.isPending}
                onClick={() => setPaymentMethod('razorpay')}
                className={`flex items-center gap-3 rounded-lg border p-4 text-left transition ${
                  paymentMethod === 'razorpay' ? 'border-primary bg-primary/5' : 'hover:bg-muted/40'
                }`}
              >
                <CreditCard className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-semibold">Razorpay (Test)</p>
                  <p className="text-xs text-muted-foreground">UPI, Card, Netbanking</p>
                </div>
              </button>
            </CardContent>
          </Card>
        </div>

        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="text-lg">Order Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {unavailableItems > 0 ? (
              <p className="rounded-md border border-destructive/20 bg-destructive/5 p-3 text-xs text-destructive">
                {unavailableItems} unavailable {unavailableItems === 1 ? 'item is' : 'items are'} excluded from this order. Remove them from your cart separately.
              </p>
            ) : null}
            <div className="space-y-2 text-sm">
              {items.map((i) => (
                <div key={i.id} className="flex justify-between gap-2">
                  <span className="truncate text-muted-foreground">{i.title} × {i.quantity}</span>
                  <span>{formatPrice(Number(i.price) * Number(i.quantity))}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between border-t pt-3 font-semibold">
              <span>Total</span>
              <span className="text-primary">{formatPrice(total)}</span>
            </div>
            <Button type="submit" className="w-full" disabled={placeOrder.isPending}>
              {placeOrder.isPending
                ? paymentMethod === 'razorpay'
                  ? 'Preparing payment...'
                  : 'Placing order...'
                : paymentMethod === 'razorpay'
                  ? 'Pay & Place Order'
                  : 'Place Order'}
            </Button>
          </CardContent>
        </Card>
      </form>
    </div>
  )
}
