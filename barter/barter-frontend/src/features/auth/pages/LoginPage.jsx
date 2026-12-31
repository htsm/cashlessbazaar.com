import { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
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
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', '', ''])
  const otpRefs = useRef([])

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
        setOtpDigits(['', '', '', '', '', ''])
        otpForm.setValue('otp', '')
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

  const updateOtpAt = (index, val) => {
    const clean = val.replace(/\D/g, '')
    if (!clean && val !== '') return

    const next = [...otpDigits]
    if (clean.length > 1) {
      clean
        .slice(0, 6)
        .split('')
        .forEach((ch, idx) => {
          if (index + idx < 6) next[index + idx] = ch
        })
      setOtpDigits(next)
      otpForm.setValue('otp', next.join(''), { shouldValidate: true })
      const focusIdx = Math.min(5, index + clean.length)
      otpRefs.current[focusIdx]?.focus()
      return
    }

    next[index] = clean
    setOtpDigits(next)
    otpForm.setValue('otp', next.join(''), { shouldValidate: true })
    if (clean && index < 5) {
      otpRefs.current[index + 1]?.focus()
    }
  }

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      otpRefs.current[index - 1]?.focus()
    }
  }

  return (
    <div className="mx-auto flex max-w-md flex-col justify-center py-gutter-xl">
      <div className="relative w-full bg-surface border border-outline-subtle rounded-2xl shadow-lg overflow-hidden">
        {/* Top Brand Gradient Accent */}
        <div className="h-1.5 w-full bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-exchange" />

        {/* Header Wash */}
        <div className="relative bg-gradient-to-br from-primary-soft via-surface-subtle to-secondary-soft px-gutter-xl pt-gutter-xl pb-gutter-lg border-b border-outline-subtle">
          <div className="flex items-center gap-gutter-md mb-gutter-md">
            <div className="w-12 h-12 rounded-xl bg-surface border border-outline-subtle shadow-sm flex items-center justify-center text-brand-primary-dark shrink-0">
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                {step === 'mobile' ? 'smartphone' : 'sms'}
              </span>
            </div>
            <div className="inline-flex items-center gap-gutter-xs bg-surface/90 text-brand-secondary px-gutter-sm py-gutter-xs rounded-full border border-outline-subtle">
              <span className="material-symbols-outlined text-label-lg text-brand-primary-dark" aria-hidden="true">
                verified_user
              </span>
              <span className="font-label text-label-md">Instant OTP Sign-In</span>
            </div>
          </div>

          <h1 className="font-headline text-headline-md text-on-surface text-balance">
            {step === 'mobile' ? 'Welcome to CashlessBazar' : 'Verify Your Number'}
          </h1>
          <p className="font-body text-body-md text-on-surface-muted mt-1 text-pretty">
            {step === 'mobile'
              ? 'Enter your mobile number to buy, swap, or bid in live auctions.'
              : `Enter the 6-digit code sent to +91 ${mobile}.`}
          </p>

          {/* Step Progress Pills */}
          <div className="flex items-center gap-gutter-xs mt-gutter-md" aria-hidden="true">
            <span className="h-1.5 flex-1 rounded-full bg-brand-primary transition-colors" />
            <span
              className={`h-1.5 flex-1 rounded-full transition-colors ${
                step === 'otp' ? 'bg-brand-secondary' : 'bg-outline-subtle'
              }`}
            />
          </div>
        </div>

        {/* Body */}
        <div className="p-gutter-xl">
          {step === 'mobile' ? (
            <form onSubmit={mobileForm.handleSubmit(handleSendOtp)} className="flex flex-col gap-gutter-md" noValidate>
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="mobile" className="font-label text-label-md text-on-surface">
                  Mobile Number
                </label>
                <div className="flex items-center bg-surface-subtle border border-outline-subtle rounded-[8px] overflow-hidden focus-within:border-brand-primary focus-within:bg-surface focus-within:ring-2 focus-within:ring-brand-primary/20 transition-all">
                  <span className="flex items-center gap-gutter-xs px-gutter-md py-gutter-sm border-r border-outline-subtle bg-surface font-mono text-mono-md text-on-surface shrink-0">
                    +91
                  </span>
                  <input
                    id="mobile"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    autoComplete="tel-national"
                    placeholder="98765 43210"
                    className="w-full bg-transparent border-0 px-gutter-md py-gutter-sm font-mono text-title-md text-on-surface placeholder:text-on-surface-muted focus:outline-none focus:ring-0 tabular-nums"
                    {...mobileForm.register('mobile')}
                  />
                </div>
                {mobileForm.formState.errors.mobile ? (
                  <p className="font-body text-label-md text-brand-danger-dark" role="alert">
                    {mobileForm.formState.errors.mobile.message}
                  </p>
                ) : null}
              </div>

              <button
                type="submit"
                disabled={sendOtp.isPending}
                className="w-full inline-flex items-center justify-center gap-gutter-xs bg-brand-primary-dark hover:bg-brand-primary disabled:opacity-60 text-on-brand px-gutter-lg py-gutter-sm rounded-[8px] font-label text-label-lg shadow-sm transition-colors"
              >
                <span>{sendOtp.isPending ? 'Sending...' : 'Send OTP'}</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>

              <div className="flex items-center justify-center gap-gutter-xs pt-gutter-xs text-on-surface-muted">
                <span className="material-symbols-outlined text-label-lg text-brand-primary-dark" aria-hidden="true">
                  lock
                </span>
                <span className="font-body text-label-md">Zero spam. Secured with one-time SMS verification.</span>
              </div>
            </form>
          ) : (
            <form onSubmit={otpForm.handleSubmit(handleVerifyOtp)} className="flex flex-col gap-gutter-md" noValidate>
              <div className="flex items-center justify-between gap-gutter-sm bg-secondary-soft border border-outline-subtle rounded-[8px] px-gutter-md py-gutter-sm">
                <div className="flex items-center gap-gutter-xs">
                  <span className="material-symbols-outlined text-label-lg text-brand-secondary" aria-hidden="true">
                    sms
                  </span>
                  <span className="font-body text-body-md text-on-surface">
                    OTP sent to <strong className="font-mono text-mono-md">+91 {mobile}</strong>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setStep('mobile')}
                  className="font-label text-label-md text-brand-secondary hover:underline shrink-0"
                >
                  Change
                </button>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="otp-digit-0" className="font-label text-label-md text-on-surface">
                  Enter 6-Digit OTP
                </label>
                <div className="grid grid-cols-6 gap-gutter-xs sm:gap-gutter-sm">
                  {otpDigits.map((digit, idx) => (
                    <input
                      key={idx}
                      id={`otp-digit-${idx}`}
                      ref={(el) => {
                        otpRefs.current[idx] = el
                      }}
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      aria-label={`OTP digit ${idx + 1}`}
                      value={digit}
                      onChange={(e) => updateOtpAt(idx, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                      className="w-full h-12 text-center font-mono text-headline-md text-on-surface bg-surface-subtle border border-outline-subtle rounded-[8px] focus:bg-surface focus:border-brand-secondary focus:ring-2 focus:ring-brand-secondary/20 focus:outline-none transition-all"
                    />
                  ))}
                </div>
                {otpForm.formState.errors.otp ? (
                  <p className="font-body text-label-md text-brand-danger-dark" role="alert">
                    {otpForm.formState.errors.otp.message}
                  </p>
                ) : null}
              </div>

              <button
                type="submit"
                disabled={verifyOtp.isPending}
                className="w-full inline-flex items-center justify-center gap-gutter-xs bg-brand-secondary hover:bg-brand-primary-dark disabled:opacity-60 text-on-brand px-gutter-lg py-gutter-sm rounded-[8px] font-label text-label-lg shadow-sm transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  verified
                </span>
                <span>{verifyOtp.isPending ? 'Verifying...' : 'Verify & Login'}</span>
              </button>

              <div className="flex items-center justify-between font-body text-label-md text-on-surface-muted pt-gutter-xs">
                <span className="tabular-nums">
                  {timer > 0 ? `Resend available in ${timer}s` : 'Did not receive the code?'}
                </span>
                <button
                  type="button"
                  disabled={timer > 0 || sendOtp.isPending}
                  onClick={handleResend}
                  className="font-label text-label-md text-brand-secondary disabled:opacity-40 disabled:cursor-not-allowed hover:underline"
                >
                  Resend OTP
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
