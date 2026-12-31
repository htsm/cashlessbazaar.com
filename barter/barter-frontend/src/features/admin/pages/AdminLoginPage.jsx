import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAdminLogin, useAdminSendOtp } from '../hooks'

export function AdminLoginPage() {
  const sendOtp = useAdminSendOtp()
  const login = useAdminLogin()
  const [otpSent, setOtpSent] = useState(false)

  const form = useForm({
    defaultValues: {
      email: '',
      password: '',
      mobile: '',
      otp: '',
    },
  })

  const handleSendOtp = () => {
    const mobile = form.getValues('mobile').trim()
    if (!mobile) {
      form.setError('mobile', { message: 'Enter admin mobile number first' })
      return
    }
    sendOtp.mutate(mobile, { onSuccess: () => setOtpSent(true) })
  }

  const onSubmit = (values) => {
    login.mutate({
      mobile: values.mobile.trim(),
      otp: values.otp.trim(),
    })
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30 px-4 py-12">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-2 flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Shield className="h-5 w-5" />
          </div>
          <CardTitle className="text-xl">Admin Sign in</CardTitle>
          <CardDescription>Restricted access for Barter moderators and admins.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Email</label>
              <Input type="email" {...form.register('email', { required: true })} placeholder="admin@example.com" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Password</label>
              <Input type="password" {...form.register('password', { required: true })} placeholder="••••••••" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Mobile (for OTP)</label>
              <div className="flex gap-2">
                <Input {...form.register('mobile')} placeholder="9876543210" />
                <Button
                  type="button"
                  variant="outline"
                  disabled={sendOtp.isPending}
                  onClick={handleSendOtp}
                >
                  {sendOtp.isPending ? 'Sending...' : otpSent ? 'Resend' : 'Send OTP'}
                </Button>
              </div>
              {form.formState.errors.mobile ? (
                <p className="text-xs text-destructive">{form.formState.errors.mobile.message}</p>
              ) : null}
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">OTP</label>
              <Input {...form.register('otp')} placeholder="Enter OTP" />
            </div>
            <Button type="submit" className="w-full" disabled={login.isPending}>
              {login.isPending ? 'Signing in...' : 'Sign in'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default AdminLoginPage
