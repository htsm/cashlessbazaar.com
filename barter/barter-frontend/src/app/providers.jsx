import { useEffect } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'sonner'
import { refreshUserToken } from '@/api/client'
import { useAuthStore } from '@/store/auth-store'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 2 * 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
})

function SessionBootstrap({ children }) {
  const initialized = useAuthStore((s) => s.initialized)
  const markInitialized = useAuthStore((s) => s.markInitialized)

  useEffect(() => {
    if (!initialized) {
      refreshUserToken().finally(() => {
        markInitialized()
      })
    }
  }, [initialized, markInitialized])

  return children
}

export function AppProviders({ children }) {
  return (
    <QueryClientProvider client={queryClient}>
      <SessionBootstrap>
        {children}
        <Toaster position="top-right" richColors />
      </SessionBootstrap>
    </QueryClientProvider>
  )
}
