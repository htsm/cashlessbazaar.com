import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { authApi } from './api'
import { useAuthStore } from '@/store/auth-store'

export function useSendOtp() {
  return useMutation({
    mutationFn: (mobile) => authApi.sendOtp(mobile),
    onSuccess: (res) => {
      toast.success(res.message || 'OTP sent successfully.')
    },
    onError: (err) => {
      toast.error(err.message || 'Could not send OTP.')
    },
  })
}

export function useVerifyOtp() {
  const navigate = useNavigate()
  const setSession = useAuthStore((s) => s.setSession)

  return useMutation({
    mutationFn: ({ mobile, otp }) => authApi.verifyOtp(mobile, otp),
    onSuccess: (res) => {
      const data = res.data || {}
      setSession({
        accessToken: data.accessToken || data.token,
        user: data.user,
      })
      toast.success(res.message || 'Signed in successfully.')
      navigate('/account/listings', { replace: true })
    },
    onError: (err) => {
      toast.error(err.message || 'Invalid OTP.')
    },
  })
}

export function useLogout() {
  const navigate = useNavigate()
  const clearSession = useAuthStore((s) => s.clearSession)
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: () => authApi.logout(),
    onSettled: () => {
      clearSession()
      queryClient.clear()
      toast.success('Signed out.')
      navigate('/', { replace: true })
    },
  })
}
