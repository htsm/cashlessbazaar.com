import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { Star, Trash2, Upload } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ErrorState, LoadingState } from '@/components/common/StateViews'
import { PRICE_TYPES, PRODUCT_CONDITIONS, SERVICE_MODES } from '@/lib/constants'
import { apiClient } from '@/api/client'
import { resolveImageUrl } from '@/lib/format'
import {
  useCategories,
  useCreateListing,
  useDeleteListingImage,
  useListing,
  useSetPrimaryListingImage,
  useSubmitListing,
  useUpdateListing,
  useUploadListingImages,
} from '../hooks'

export function ListingFormPage() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()

  const categoriesQuery = useCategories()
  const listingQuery = useListing(isEdit ? id : null)
  const createListing = useCreateListing()
  const updateListing = useUpdateListing()
  const submitListing = useSubmitListing()
  const uploadImages = useUploadListingImages(id)
  const deleteImage = useDeleteListingImage(id)
  const setPrimaryImage = useSetPrimaryListingImage(id)

  const [selectedFiles, setSelectedFiles] = useState([])
  const [previews, setPreviews] = useState([])

  const form = useForm({
    defaultValues: {
      listing_type: 'product',
      category_id: '',
      selling_mode: 'buy_exchange',
      title: '',
      description: '',
      price: '',
      is_price_negotiable: false,
      exchange_available: true,
      sale_available: true,
      exchange_description: '',
      city: '',
      state: '',
      pincode: '',
      // Product details
      brand: '',
      model: '',
      condition_type: 'good',
      quantity: 1,
      // Service details
      service_mode: 'both',
      price_type: 'fixed',
      duration: '',
      experience_years: '',
      // Auction details
      base_amount: '',
      increment_amount: 100,
      starts_at: '',
      ends_at: '',
    },
  })

  const listingType = form.watch('listing_type')
  const categories = (categoriesQuery.data || []).filter(
    (c) => c.category_type === listingType,
  )

  useEffect(() => {
    if (listingType === 'service') {
      form.setValue('selling_mode', 'buy_only')
      form.setValue('exchange_available', false)
      form.setValue('sale_available', true)
    }
  }, [listingType, form])

  useEffect(() => {
    if (isEdit && listingQuery.data) {
      const l = listingQuery.data
      const pd = l.product_details || {}
      const sd = l.service_details || {}
      form.reset({
        listing_type: l.listing_type || 'product',
        category_id: l.category_id ? String(l.category_id) : '',
        selling_mode: l.selling_mode || 'buy_only',
        title: l.title || '',
        description: l.description || '',
        price: l.price ?? '',
        is_price_negotiable: Boolean(l.is_price_negotiable),
        exchange_available: Boolean(l.exchange_available),
        sale_available: Boolean(l.sale_available),
        exchange_description: l.exchange_description || '',
        city: l.city || '',
        state: l.state || '',
        pincode: l.pincode || '',
        brand: pd.brand || '',
        model: pd.model || '',
        condition_type: pd.condition_type || 'good',
        quantity: pd.quantity || 1,
        service_mode: sd.service_mode || 'both',
        price_type: sd.price_type || 'fixed',
        duration: sd.duration || '',
        experience_years: sd.experience_years ?? '',
      })

      if (l.selling_mode === 'auction') {
        const toDateTimeLocal = (val) => {
          if (!val) return ''
          const d = new Date(val)
          if (Number.isNaN(d.getTime())) return ''
          const pad = (n) => String(n).padStart(2, '0')
          return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
        }
        apiClient
          .get(`/auctions/listing/${id}`)
          .then((res) => {
            const a = res.data?.data
            if (a) {
              form.setValue('base_amount', a.base_amount ?? '')
              form.setValue('increment_amount', a.increment_amount ?? 100)
              form.setValue('starts_at', toDateTimeLocal(a.starts_at))
              form.setValue('ends_at', toDateTimeLocal(a.ends_at))
            }
          })
          .catch(() => {})
      }
    }
  }, [isEdit, id, listingQuery.data, form])

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files || [])
    if (isEdit) {
      if (files.length) uploadImages.mutate(files)
      return
    }
    setSelectedFiles((prev) => [...prev, ...files].slice(0, 10))
    const newPreviews = files.map((f) => URL.createObjectURL(f))
    setPreviews((prev) => [...prev, ...newPreviews].slice(0, 10))
  }

  const removeSelectedFile = (idx) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== idx))
    setPreviews((prev) => prev.filter((_, i) => i !== idx))
  }

  const buildPayload = (values) => {
    const isService = values.listing_type === 'service'
    const base = {
      listing_type: values.listing_type,
      category_id: Number(values.category_id),
      selling_mode: isService ? 'buy_only' : values.selling_mode,
      title: values.title.trim(),
      description: values.description.trim(),
      price: values.price === '' ? null : Number(values.price),
      is_price_negotiable: Boolean(values.is_price_negotiable),
      exchange_available: !isService && values.selling_mode === 'buy_exchange',
      sale_available: true,
      exchange_description: values.exchange_description || null,
      city: values.city || null,
      state: values.state || null,
      pincode: values.pincode || null,
    }

    if (isService) {
      base.service_details = {
        service_mode: values.service_mode,
        price_type: values.price_type,
        duration: values.duration || null,
        experience_years: values.experience_years ? Number(values.experience_years) : null,
      }
    } else {
      base.product_details = {
        brand: values.brand || null,
        model: values.model || null,
        condition_type: values.condition_type,
        quantity: Number(values.quantity) || 1,
      }
    }
    return base
  }

  const saveAuctionIfNeeded = async (listingId, values) => {
    if (values.listing_type === 'product' && values.selling_mode === 'auction' && listingId) {
      await apiClient.post('/auctions', {
        listing_id: Number(listingId),
        base_amount: Number(values.base_amount || values.price || 1),
        increment_amount: Number(values.increment_amount || 100),
        reserve_price: values.reserve_price ? Number(values.reserve_price) : null,
        buy_now_price: values.buy_now_price ? Number(values.buy_now_price) : null,
        auto_extend_enabled: Boolean(values.auto_extend_enabled),
        auto_extend_minutes: Number(values.auto_extend_minutes || 2),
        starts_at: values.starts_at,
        ends_at: values.ends_at,
      })
    }
  }

  const onSubmit = (values) => {
    const payload = buildPayload(values)
    if (isEdit) {
      updateListing.mutate(
        { id, payload },
        {
          onSuccess: async () => {
            await saveAuctionIfNeeded(id, values).catch(() => {})
            navigate('/account/listings')
          },
        },
      )
    } else {
      createListing.mutate(
        { payload, files: selectedFiles },
        {
          onSuccess: async (res) => {
            const newId = res?.data?.listing?.id || res?.data?.id
            await saveAuctionIfNeeded(newId, values).catch(() => {})
            navigate('/account/listings')
          },
        },
      )
    }
  }

  if (categoriesQuery.isLoading || (isEdit && listingQuery.isLoading)) {
    return <LoadingState label="Loading form..." />
  }
  if (isEdit && listingQuery.isError) {
    return <ErrorState message={listingQuery.error.message} onRetry={listingQuery.refetch} />
  }

  const existingImages = listingQuery.data?.images || []

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            {isEdit ? 'Edit Listing' : 'Create Listing'}
          </h1>
          <p className="text-sm text-muted-foreground">
            Saved as draft first. Submit when ready for admin approval.
          </p>
        </div>
        {isEdit &&
        (listingQuery.data?.status === 'draft' || listingQuery.data?.status === 'rejected') ? (
          <Button
            variant="outline"
            disabled={submitListing.isPending}
            onClick={() => submitListing.mutate(id)}
          >
            Submit for approval
          </Button>
        ) : null}
      </div>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Basic details</CardTitle>
            <CardDescription>Choose whether you are listing a product or a service.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Type</label>
              <select
                disabled={isEdit}
                {...form.register('listing_type')}
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs"
              >
                <option value="product">Product</option>
                <option value="service">Service</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Category</label>
              <select
                {...form.register('category_id', { required: 'Please select a category.' })}
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs"
              >
                <option value="">Select category</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </select>
              {form.formState.errors.category_id ? (
                <p className="text-xs text-red-600">{form.formState.errors.category_id.message}</p>
              ) : null}
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <label className="text-sm font-medium">Title</label>
              <Input
                {...form.register('title', {
                  required: 'Title is required.',
                  minLength: { value: 3, message: 'Title must be at least 3 characters.' },
                })}
                placeholder="e.g. Samsung Galaxy S24"
              />
              {form.formState.errors.title ? (
                <p className="text-xs text-red-600">{form.formState.errors.title.message}</p>
              ) : null}
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <label className="text-sm font-medium">Description</label>
              <textarea
                rows={4}
                {...form.register('description', {
                  required: 'Description is required.',
                  minLength: { value: 10, message: 'Description must be at least 10 characters.' },
                })}
                placeholder="Describe condition, features, what is included..."
                className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs"
              />
              {form.formState.errors.description ? (
                <p className="text-xs text-red-600">{form.formState.errors.description.message}</p>
              ) : null}
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Price (INR)</label>
              <Input
                type="number"
                min="0"
                step="1"
                {...form.register('price', {
                  min: { value: 0, message: 'Price cannot be negative.' },
                })}
                placeholder="1000"
              />
              {form.formState.errors.price ? (
                <p className="text-xs text-red-600">{form.formState.errors.price.message}</p>
              ) : null}
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Selling mode</label>
              <select
                disabled={listingType === 'service'}
                {...form.register('selling_mode')}
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs"
              >
                <option value="buy_only">Buy only</option>
                {listingType === 'product' ? (
                  <>
                    <option value="buy_exchange">Buy or Exchange</option>
                    <option value="auction">Auction (Bidding)</option>
                  </>
                ) : null}
              </select>
            </div>
            <label className="flex items-center gap-2 text-sm sm:col-span-2">
              <input type="checkbox" {...form.register('is_price_negotiable')} />
              Price is negotiable
            </label>
            {listingType === 'product' && form.watch('selling_mode') === 'buy_exchange' ? (
              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-sm font-medium">What would you exchange for?</label>
                <Input
                  {...form.register('exchange_description')}
                  placeholder="e.g. Open to laptop or tablet exchange"
                />
              </div>
            ) : null}
            {listingType === 'product' && form.watch('selling_mode') === 'auction' ? (() => {
              const pad = (n) => String(n).padStart(2, '0')
              const nowDate = new Date()
              const nowLocal = `${nowDate.getFullYear()}-${pad(nowDate.getMonth() + 1)}-${pad(nowDate.getDate())}T${pad(nowDate.getHours())}:${pad(nowDate.getMinutes())}`
              const startVal = form.watch('starts_at')
              return (
                <div className="grid gap-4 rounded-lg border bg-muted/20 p-4 sm:col-span-2 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium">Base amount (INR)</label>
                    <Input
                      type="number"
                      min="1"
                      {...form.register('base_amount', {
                        required: 'Base amount is required for auctions.',
                        min: { value: 1, message: 'Base amount must be at least ₹1.' },
                      })}
                      placeholder="1000"
                    />
                    {form.formState.errors.base_amount ? (
                      <p className="text-xs text-red-600">{form.formState.errors.base_amount.message}</p>
                    ) : null}
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium">Bid increment (INR)</label>
                    <Input
                      type="number"
                      min="1"
                      {...form.register('increment_amount', {
                        required: 'Bid increment is required.',
                        min: { value: 1, message: 'Increment must be at least ₹1.' },
                      })}
                      placeholder="100"
                    />
                    {form.formState.errors.increment_amount ? (
                      <p className="text-xs text-red-600">{form.formState.errors.increment_amount.message}</p>
                    ) : null}
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium">Starts at</label>
                    <Input
                      type="datetime-local"
                      min={nowLocal}
                      {...form.register('starts_at', {
                        validate: (v) =>
                          !v || new Date(v) >= new Date(Date.now() - 60000) || 'Start date cannot be in the past',
                      })}
                    />
                    {form.formState.errors.starts_at ? (
                      <p className="text-xs text-red-600">{form.formState.errors.starts_at.message}</p>
                    ) : null}
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium">Ends at</label>
                    <Input
                      type="datetime-local"
                      min={startVal || nowLocal}
                      {...form.register('ends_at', {
                        validate: (v) =>
                          !v || !startVal || new Date(v) > new Date(startVal) || 'End date must be after start date',
                      })}
                    />
                    {form.formState.errors.ends_at ? (
                      <p className="text-xs text-red-600">{form.formState.errors.ends_at.message}</p>
                    ) : null}
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium">Reserve price (INR, optional)</label>
                    <Input
                      type="number"
                      min="0"
                      {...form.register('reserve_price', {
                        validate: (v) => {
                          if (!v) return true
                          const base = Number(form.getValues('base_amount') || 0)
                          return Number(v) >= base || 'Reserve price cannot be below starting price.'
                        },
                      })}
                      placeholder="Optional minimum selling price"
                    />
                    {form.formState.errors.reserve_price ? (
                      <p className="text-xs text-red-600">{form.formState.errors.reserve_price.message}</p>
                    ) : null}
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium">Buy Now price (INR, optional)</label>
                    <Input
                      type="number"
                      min="0"
                      {...form.register('buy_now_price', {
                        validate: (v) => {
                          if (!v) return true
                          const base = Number(form.getValues('base_amount') || 0)
                          return Number(v) > base || 'Buy Now price must be greater than starting price.'
                        },
                      })}
                      placeholder="Optional instant purchase price"
                    />
                    {form.formState.errors.buy_now_price ? (
                      <p className="text-xs text-red-600">{form.formState.errors.buy_now_price.message}</p>
                    ) : null}
                  </div>
                  <label className="flex items-center gap-2 text-sm sm:col-span-2">
                    <input type="checkbox" {...form.register('auto_extend_enabled')} />
                    Enable anti-sniping (auto-extend auction when a bid arrives near closing)
                  </label>
                  {form.watch('auto_extend_enabled') ? (
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium">Extension window (minutes)</label>
                      <Input
                        type="number"
                        min="1"
                        max="30"
                        defaultValue={2}
                        {...form.register('auto_extend_minutes', {
                          min: { value: 1, message: 'Minimum 1 minute.' },
                        })}
                      />
                    </div>
                  ) : null}
                </div>
              )
            })() : null}
          </CardContent>
        </Card>

        {listingType === 'product' ? (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Product details</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Brand</label>
                <Input {...form.register('brand')} placeholder="Brand" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Model</label>
                <Input {...form.register('model')} placeholder="Model" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Condition</label>
                <select
                  {...form.register('condition_type')}
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs"
                >
                  {PRODUCT_CONDITIONS.map((c) => (
                    <option key={c.value} value={c.value}>{c.label}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Quantity</label>
                <Input type="number" min="1" {...form.register('quantity')} />
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Service details</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Service mode</label>
                <select
                  {...form.register('service_mode')}
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs"
                >
                  {SERVICE_MODES.map((m) => (
                    <option key={m.value} value={m.value}>{m.label}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Price type</label>
                <select
                  {...form.register('price_type')}
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs"
                >
                  {PRICE_TYPES.map((p) => (
                    <option key={p.value} value={p.value}>{p.label}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Duration</label>
                <Input {...form.register('duration')} placeholder="e.g. 2 hours" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Experience (years)</label>
                <Input type="number" min="0" {...form.register('experience_years')} placeholder="3" />
              </div>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Location</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label className="text-sm font-medium">City</label>
              <Input {...form.register('city')} placeholder="Kolkata" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">State</label>
              <Input {...form.register('state')} placeholder="West Bengal" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Pincode</label>
              <Input {...form.register('pincode')} placeholder="700001" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Images</CardTitle>
            <CardDescription>Upload up to 10 images (max 5 MB each).</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed bg-muted/20 p-6 text-center hover:bg-muted/40">
              <Upload className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm font-medium">
                {uploadImages.isPending ? 'Uploading...' : 'Click to upload images'}
              </span>
              <input
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={handleFileSelect}
              />
            </label>

            {isEdit && existingImages.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {existingImages.map((img) => (
                  <div key={img.id} className="group relative overflow-hidden rounded-lg border">
                    <img
                      src={resolveImageUrl(img.image_url)}
                      alt=""
                      className="aspect-square w-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex justify-between bg-black/60 p-1.5">
                      <button
                        type="button"
                        onClick={() => setPrimaryImage.mutate(img.id)}
                        className="text-xs text-white hover:text-amber-300"
                        title="Set primary"
                      >
                        <Star className={`h-4 w-4 ${img.is_primary ? 'fill-amber-400 text-amber-400' : ''}`} />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteImage.mutate(img.id)}
                        className="text-xs text-white hover:text-red-400"
                        title="Remove"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : null}

            {!isEdit && previews.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {previews.map((src, idx) => (
                  <div key={src} className="relative overflow-hidden rounded-lg border">
                    <img src={src} alt="" className="aspect-square w-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeSelectedFile(idx)}
                      className="absolute right-1.5 top-1.5 rounded-full bg-black/60 p-1 text-white"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            ) : null}
          </CardContent>
        </Card>

        <div className="flex gap-3">
          <Button type="submit" disabled={createListing.isPending || updateListing.isPending}>
            {isEdit
              ? updateListing.isPending
                ? 'Saving...'
                : 'Save changes'
              : createListing.isPending
                ? 'Creating...'
                : 'Save as draft'}
          </Button>
          <Button type="button" variant="outline" onClick={() => navigate('/account/listings')}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  )
}
