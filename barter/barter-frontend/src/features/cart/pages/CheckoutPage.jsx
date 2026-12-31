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
import { useCart } from '../hooks'

const DUMMY_RAZORPAY_KEY = 'rzp_test_dummy_key_123456'

export function CheckoutPage() {
  const navigate = useNavigate()
  const qc = useQueryClient()
  const { data, isLoading, isError, error, refetch } = useCart()
  const [paymentMethod, setPaymentMethod] = useState('cod')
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
    const timer = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) {
          clearInterval(timer)
          navigate('/', { replace: true })
          return 0
        }
        return c - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [confirmed, navigate])

  const placeOrder = useMutation({
    mutationFn: (payload) => apiClient.post('/cart/checkout', payload),
    onSuccess: (res) => {
      const result = res.data?.data || {}
      qc.invalidateQueries({ queryKey: ['cart'] })
      qc.invalidateQueries({ queryKey: ['orders'] })

      if (paymentMethod === 'razorpay') {
        toast.info(`Razorpay modal (dummy key: ${DUMMY_RAZORPAY_KEY}) — payment simulated!`)
      } else {
        toast.success('Order placed with Cash on Delivery!')
      }
      setConfirmed({ ...result, paymentMethod })
      setCountdown(10)
    },
    onError: (err) => toast.error(err.message || 'Could not place order.'),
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

  const items = data?.items || []
  const total = data?.total || 0

  if (items.length === 0) {
    return (
      <EmptyState
        title="Nothing to checkout"
        description="Your cart is empty."
        action={<Link to="/listings"><Button>Browse listings</Button></Link>}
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
                <Input {...form.register('full_name', { required: true })} placeholder="Full name" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Phone</label>
                <Input {...form.register('phone', { required: true })} placeholder="9876543210" />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-sm font-medium">Address line</label>
                <Input {...form.register('line1', { required: true })} placeholder="Street, area, landmark" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">City</label>
                <Input {...form.register('city', { required: true })} placeholder="Kolkata" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">State</label>
                <Input {...form.register('state', { required: true })} placeholder="West Bengal" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Postal code</label>
                <Input {...form.register('postal_code', { required: true })} placeholder="700001" />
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
              {placeOrder.isPending ? 'Placing order...' : 'Place Order'}
            </Button>
          </CardContent>
        </Card>
      </form>
    </div>
  )
}
