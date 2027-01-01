import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { MapPin, Pencil, Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ConfirmDialog } from '@/components/common/ConfirmDialog'
import { EmptyState, ErrorState, LoadingState } from '@/components/common/StateViews'
import { useAddresses, useDeleteAddress, useSaveAddress } from '../hooks'

const EMPTY_FORM = {
  full_name: '',
  phone: '',
  line1: '',
  city: '',
  state: '',
  postal_code: '',
  is_default: false,
}

export function AddressesPage() {
  const { data: addresses = [], isLoading, isError, error, refetch } = useAddresses()
  const saveAddress = useSaveAddress()
  const deleteAddress = useDeleteAddress()
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)

  const form = useForm({ defaultValues: EMPTY_FORM })

  const openNew = () => {
    setEditingId(null)
    form.reset(EMPTY_FORM)
    setShowForm(true)
  }

  const openEdit = (addr) => {
    setEditingId(addr.id)
    form.reset({
      full_name: addr.full_name || '',
      phone: addr.phone || '',
      line1: addr.line1 || '',
      city: addr.city || '',
      state: addr.state || '',
      postal_code: addr.postal_code || '',
      is_default: Boolean(addr.is_default),
    })
    setShowForm(true)
  }

  const onSubmit = (values) => {
    saveAddress.mutate(
      { id: editingId, payload: values },
      {
        onSuccess: () => {
          setShowForm(false)
          setEditingId(null)
          form.reset(EMPTY_FORM)
        },
      },
    )
  }

  if (isLoading) return <LoadingState label="Loading addresses..." />
  if (isError) return <ErrorState message={error.message} onRetry={refetch} />

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Addresses</h1>
          <p className="text-sm text-muted-foreground">Manage your saved delivery addresses.</p>
        </div>
        <Button size="sm" onClick={openNew} className="gap-1.5">
          <Plus className="h-4 w-4" /> Add address
        </Button>
      </div>

      {showForm ? (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">
              {editingId ? 'Edit address' : 'New address'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 sm:grid-cols-2">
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
                <Input {...form.register('line1', { required: 'Address line is required.' })} placeholder="House no., street, area" />
                {form.formState.errors.line1 ? (
                  <p className="text-xs text-red-600">{form.formState.errors.line1.message}</p>
                ) : null}
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">City</label>
                <Input {...form.register('city', { required: 'City is required.' })} placeholder="City" />
                {form.formState.errors.city ? (
                  <p className="text-xs text-red-600">{form.formState.errors.city.message}</p>
                ) : null}
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">State</label>
                <Input {...form.register('state', { required: 'State is required.' })} placeholder="State" />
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
              <label className="flex items-center gap-2 self-end pb-2 text-sm">
                <input type="checkbox" {...form.register('is_default')} />
                Set as default address
              </label>
              <div className="flex gap-2 sm:col-span-2">
                <Button type="submit" disabled={saveAddress.isPending}>
                  {saveAddress.isPending ? 'Saving...' : 'Save address'}
                </Button>
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      ) : null}

      {addresses.length === 0 ? (
        <EmptyState
          icon={MapPin}
          title="No addresses saved"
          description="Add a delivery address for faster checkout."
          action={<Button onClick={openNew}>Add your first address</Button>}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {addresses.map((addr) => (
            <Card key={addr.id}>
              <CardContent className="space-y-2 p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold">{addr.full_name}</p>
                    <p className="text-xs text-muted-foreground">{addr.phone}</p>
                  </div>
                  {addr.is_default ? <Badge variant="secondary">Default</Badge> : null}
                </div>
                <p className="text-sm text-muted-foreground">
                  {addr.line1}, {addr.city}, {addr.state} - {addr.postal_code}
                </p>
                <div className="flex gap-2 pt-2">
                  <Button variant="outline" size="sm" onClick={() => openEdit(addr)} className="gap-1">
                    <Pencil className="h-3.5 w-3.5" /> Edit
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="gap-1 text-destructive hover:text-destructive"
                    onClick={() => setDeleteTarget(addr)}
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete Address"
        description={`Are you sure you want to delete the address for "${deleteTarget?.full_name || ''}"? This action cannot be undone.`}
        loading={deleteAddress.isPending}
        onConfirm={() => {
          if (!deleteTarget) return
          deleteAddress.mutate(deleteTarget.id, {
            onSuccess: () => setDeleteTarget(null),
          })
        }}
      />
    </div>
  )
}
