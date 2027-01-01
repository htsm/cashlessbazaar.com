import { useForm } from 'react-hook-form'
import { Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAdminLogin } from '../hooks'

export function AdminLoginPage() {
  const login = useAdminLogin()

  const form = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const onSubmit = (values) => {
    login.mutate({
      email: values.email.trim(),
      password: values.password,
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
              <Input
                type="email"
                autoComplete="username"
                {...form.register('email', { required: 'Email is required.' })}
                placeholder="admin@example.com"
              />
              {form.formState.errors.email ? (
                <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
              ) : null}
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Password</label>
              <Input
                type="password"
                autoComplete="current-password"
                {...form.register('password', { required: 'Password is required.' })}
                placeholder="Enter your password"
              />
              {form.formState.errors.password ? (
                <p className="text-xs text-destructive">{form.formState.errors.password.message}</p>
              ) : null}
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
