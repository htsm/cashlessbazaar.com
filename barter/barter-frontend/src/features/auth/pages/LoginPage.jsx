import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { ArrowLeft, Smartphone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useSendOtp, useVerifyOtp } from '../hooks'

const mobileSchema = z.object({
  mobile: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number'),
})

const otpSchema = z.object({
  otp: z.string().regex(/^\d{4,6}$/, 'Enter the OTP sent to your mobile'),
})

export function LoginPage() {
  const [step, setStep] = useState('mobile')
  const [mobile, setMobile] = useState('')
  const [timer, setTimer] = useState(0)

  const sendOtp = useSendOtp()
  const verifyOtp = useVerifyOtp()

  const mobileForm = useForm({
    resolver: zodResolver(mobileSchema),
    defaultValues: { mobile: '' },
  })

  const otpForm = useForm({
    resolver: zodResolver(otpSchema),
    defaultValues: { otp: '' },
  })

  useEffect(() => {
    if (timer <= 0) return undefined
    const id = setInterval(() => setTimer((t) => t - 1), 1000)
    return () => clearInterval(id)
  }, [timer])

  const handleSendOtp = (values) => {
    sendOtp.mutate(values.mobile, {
      onSuccess: () => {
        setMobile(values.mobile)
        setStep('otp')
        setTimer(30)
      },
      onError: (err) => {
        mobileForm.setError('mobile', { message: err.message })
      },
    })
  }

  const handleVerifyOtp = (values) => {
    verifyOtp.mutate(
      { mobile, otp: values.otp },
      {
        onError: (err) => {
          otpForm.setError('otp', { message: err.message })
        },
      },
    )
  }

  const handleResend = () => {
    if (timer > 0 || !mobile) return
    sendOtp.mutate(mobile, {
      onSuccess: () => setTimer(30),
    })
  }

  return (
    <div className="mx-auto flex max-w-md flex-col justify-center py-10">
      <Card>
        <CardHeader className="text-center">
          <div className="mx-auto mb-2 flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Smartphone className="h-5 w-5" />
          </div>
          <CardTitle className="text-xl">
            {step === 'mobile' ? 'Sign in to Barter' : 'Enter OTP'}
          </CardTitle>
          <CardDescription>
            {step === 'mobile'
              ? 'We will send a one-time password to your mobile number.'
              : `Enter the code sent to +91 ${mobile}`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {step === 'mobile' ? (
            <form onSubmit={mobileForm.handleSubmit(handleSendOtp)} className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="mobile" className="text-sm font-medium">
                  Mobile number
                </label>
                <Input
                  id="mobile"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  placeholder="9876543210"
                  {...mobileForm.register('mobile')}
                />
                {mobileForm.formState.errors.mobile ? (
                  <p className="text-xs text-destructive">
                    {mobileForm.formState.errors.mobile.message}
                  </p>
                ) : null}
              </div>
              <Button type="submit" className="w-full" disabled={sendOtp.isPending}>
                {sendOtp.isPending ? 'Sending...' : 'Send OTP'}
              </Button>
            </form>
          ) : (
            <form onSubmit={otpForm.handleSubmit(handleVerifyOtp)} className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="otp" className="text-sm font-medium">
                  One-time password
                </label>
                <Input
                  id="otp"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="123456"
                  {...otpForm.register('otp')}
                />
                {otpForm.formState.errors.otp ? (
                  <p className="text-xs text-destructive">
                    {otpForm.formState.errors.otp.message}
                  </p>
                ) : null}
              </div>
              <Button type="submit" className="w-full" disabled={verifyOtp.isPending}>
                {verifyOtp.isPending ? 'Verifying...' : 'Verify & Sign in'}
              </Button>
              <div className="flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => setStep('mobile')}
                  className="flex items-center gap-1 text-muted-foreground hover:text-foreground"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> Change number
                </button>
                <button
                  type="button"
                  disabled={timer > 0 || sendOtp.isPending}
                  onClick={handleResend}
                  className="font-medium text-primary disabled:text-muted-foreground"
                >
                  {timer > 0 ? `Resend in ${timer}s` : 'Resend OTP'}
                </button>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
