import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Camera, Store, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ErrorState, LoadingState } from '@/components/common/StateViews'
import { resolveImageUrl } from '@/lib/format'
import {
  useProfile,
  useSaveVendorProfile,
  useUpdateProfile,
  useUploadProfilePhoto,
  useVendorProfile,
} from '../hooks'

export function ProfilePage() {
  const profileQuery = useProfile()
  const vendorQuery = useVendorProfile()
  const updateProfile = useUpdateProfile()
  const uploadPhoto = useUploadProfilePhoto()
  const saveVendor = useSaveVendorProfile(Boolean(vendorQuery.data))

  const profileForm = useForm({
    defaultValues: {
      name: '',
      email: '',
      address_line: '',
      city: '',
      state: '',
      pincode: '',
      country: 'India',
    },
  })

  const vendorForm = useForm({
    defaultValues: {
      business_name: '',
      business_type: 'individual',
      gstin: '',
      description: '',
      contact_email: '',
      contact_mobile: '',
      address_line: '',
      city: '',
      state: '',
      pincode: '',
      country: 'India',
    },
  })

  useEffect(() => {
    if (profileQuery.data) {
      const u = profileQuery.data
      profileForm.reset({
        name: u.name || '',
        email: u.email || '',
        address_line: u.address_line || '',
        city: u.city || '',
        state: u.state || '',
        pincode: u.pincode || '',
        country: u.country || 'India',
      })
    }
  }, [profileQuery.data, profileForm])

  useEffect(() => {
    if (vendorQuery.data) {
      const v = vendorQuery.data
      vendorForm.reset({
        business_name: v.business_name || '',
        business_type: v.business_type || 'individual',
        gstin: v.gstin || '',
        description: v.description || '',
        contact_email: v.contact_email || '',
        contact_mobile: v.contact_mobile || '',
        address_line: v.address_line || '',
        city: v.city || '',
        state: v.state || '',
        pincode: v.pincode || '',
        country: v.country || 'India',
      })
    }
  }, [vendorQuery.data, vendorForm])

  if (profileQuery.isLoading || vendorQuery.isLoading) {
    return <LoadingState label="Loading profile..." />
  }
  if (profileQuery.isError) {
    return <ErrorState message={profileQuery.error.message} onRetry={profileQuery.refetch} />
  }

  const photoUrl = resolveImageUrl(profileQuery.data?.profile_image)

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0]
    if (file) uploadPhoto.mutate(file)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Profile & Business</h1>
        <p className="text-sm text-muted-foreground">
          Manage your personal details and optional business profile.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <User className="h-4 w-4 text-primary" /> Personal details
          </CardTitle>
          <CardDescription>Mobile: {profileQuery.data?.mobile}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border bg-muted">
              {photoUrl ? (
                <img src={photoUrl} alt="Profile" className="h-full w-full object-cover" />
              ) : (
                <User className="h-7 w-7 text-muted-foreground" />
              )}
            </div>
            <label className="cursor-pointer">
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handlePhotoChange}
              />
              <span className="inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-medium hover:bg-muted">
                <Camera className="h-4 w-4" />
                {uploadPhoto.isPending ? 'Uploading...' : 'Change photo'}
              </span>
            </label>
          </div>

          <form
            onSubmit={profileForm.handleSubmit((v) => updateProfile.mutate(v))}
            className="grid gap-4 sm:grid-cols-2"
          >
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Full name</label>
              <Input {...profileForm.register('name')} placeholder="Your name" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Email</label>
              <Input type="email" {...profileForm.register('email')} placeholder="you@example.com" />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <label className="text-sm font-medium">Address</label>
              <Input {...profileForm.register('address_line')} placeholder="Street address" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">City</label>
              <Input {...profileForm.register('city')} placeholder="City" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">State</label>
              <Input {...profileForm.register('state')} placeholder="State" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Pincode</label>
              <Input {...profileForm.register('pincode')} placeholder="700001" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Country</label>
              <Input {...profileForm.register('country')} placeholder="India" />
            </div>
            <div className="sm:col-span-2">
              <Button type="submit" disabled={updateProfile.isPending}>
                {updateProfile.isPending ? 'Saving...' : 'Save profile'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Store className="h-4 w-4 text-primary" /> Business details
          </CardTitle>
          <CardDescription>
            {vendorQuery.data
              ? `Status: ${vendorQuery.data.status}`
              : 'Optional: add business details to sell as a store or organization.'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={vendorForm.handleSubmit((v) => saveVendor.mutate(v))}
            className="grid gap-4 sm:grid-cols-2"
          >
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Business name</label>
              <Input {...vendorForm.register('business_name', { required: true })} placeholder="My Store" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Business type</label>
              <select
                {...vendorForm.register('business_type')}
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs"
              >
                <option value="individual">Individual</option>
                <option value="business">Business</option>
                <option value="organization">Organization</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Contact email</label>
              <Input type="email" {...vendorForm.register('contact_email')} placeholder="store@example.com" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Contact mobile</label>
              <Input {...vendorForm.register('contact_mobile')} placeholder="9876543210" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">GSTIN (optional)</label>
              <Input {...vendorForm.register('gstin')} placeholder="15-digit GSTIN" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">City</label>
              <Input {...vendorForm.register('city')} placeholder="City" />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <label className="text-sm font-medium">Description</label>
              <textarea
                rows={3}
                {...vendorForm.register('description')}
                placeholder="Tell buyers about your business..."
                className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs"
              />
            </div>
            <div className="sm:col-span-2">
              <Button type="submit" disabled={saveVendor.isPending}>
                {saveVendor.isPending
                  ? 'Saving...'
                  : vendorQuery.data
                    ? 'Update business profile'
                    : 'Create business profile'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
