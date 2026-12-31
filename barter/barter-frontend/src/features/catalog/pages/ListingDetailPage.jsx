import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { ArrowLeft, Clock, Gavel, Heart, MapPin, MessageSquare, Package, Phone, Repeat, ShoppingCart, Wrench } from 'lucide-react'
import { apiClient } from '@/api/client'
import { listingsApi } from '@/features/listings/api'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { ErrorState, LoadingState } from '@/components/common/StateViews'
import { SELLING_MODE_LABELS } from '@/lib/constants'
import { formatDate, formatPrice, resolveImageUrl } from '@/lib/format'
import { useToggleWishlist, useWishlist } from '@/features/wishlist/hooks'
import { useAddToCart } from '@/features/cart/hooks'
import { useAuthStore } from '@/store/auth-store'
import { useCatalogItem } from '../hooks'

// TODO: Replace with seller's actual phone number from API once available
const DUMMY_CONTACT_PHONE = '+91 98765 43210'

function AuctionPanel({ listingId, user, onRequireLogin }) {
  const qc = useQueryClient()
  const [bidAmount, setBidAmount] = useState('')
  const [timeLeft, setTimeLeft] = useState('')

  const auctionQuery = useQuery({
    queryKey: ['auction', listingId],
    enabled: Boolean(listingId),
    queryFn: async () => (await apiClient.get(`/auctions/listing/${listingId}`)).data.data,
  })

  const auction = auctionQuery.data

  useEffect(() => {
    if (!auction?.ends_at) return undefined
    const update = () => {
      const diff = new Date(auction.ends_at).getTime() - Date.now()
      if (diff <= 0) {
        setTimeLeft('Ended')
        return
      }
      const d = Math.floor(diff / 86400000)
      const h = Math.floor((diff % 86400000) / 3600000)
      const m = Math.floor((diff % 3600000) / 60000)
      const s = Math.floor((diff % 60000) / 1000)
      setTimeLeft(`${d > 0 ? `${d}d ` : ''}${h}h ${m}m ${s}s`)
    }
    update()
    const timer = setInterval(update, 1000)
    return () => clearInterval(timer)
  }, [auction?.ends_at])

  const placeBid = useMutation({
    mutationFn: (amount) => apiClient.post(`/auctions/${auction.id}/bids`, { amount }),
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['auction', listingId] })
      setBidAmount('')
      toast.success(res.data?.message || 'Bid placed!')
    },
    onError: (err) => toast.error(err.message),
  })

  if (!auction) return null

  const increment = Number(auction.increment_amount || 100)
  const anchor = auction.current_amount ? Number(auction.current_amount) : Number(auction.base_amount)
  const minBid = auction.current_amount ? anchor + increment : anchor

  const submitBid = (amount) => {
    if (!user) return onRequireLogin()
    if (!amount || amount < minBid) {
      toast.error(`Bid must be at least ₹${minBid}.`)
      return
    }
    if ((amount - anchor) % increment !== 0) {
      toast.error(`Bid must increase in multiples of ₹${increment} (e.g. ₹${minBid}, ₹${minBid + increment}).`)
      return
    }
    placeBid.mutate(amount)
  }

  return (
    <Card className="border-primary/30 bg-primary/5">
      <CardContent className="space-y-3 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 text-sm font-semibold">
            <Gavel className="h-4 w-4 text-primary" /> Live Auction
          </span>
          <Badge variant="secondary" className="gap-1">
            <Clock className="h-3.5 w-3.5" /> {timeLeft || '...'}
          </Badge>
        </div>
        <div className="flex flex-wrap gap-6 text-sm">
          <div>
            <p className="text-xs text-muted-foreground">Base amount</p>
            <p className="font-semibold">{formatPrice(auction.base_amount)}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Current highest bid</p>
            <p className="font-semibold text-primary">
              {auction.current_amount ? formatPrice(auction.current_amount) : 'No bids yet'}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Increment</p>
            <p className="font-semibold">₹{increment}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Input
            type="number"
            min={minBid}
            step={increment}
            value={bidAmount}
            onChange={(e) => setBidAmount(e.target.value)}
            placeholder={`Min ₹${minBid} (step ₹${increment})`}
          />
          <Button
            disabled={placeBid.isPending || timeLeft === 'Ended'}
            onClick={() => submitBid(Number(bidAmount || minBid))}
          >
            Place Bid
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={placeBid.isPending || timeLeft === 'Ended'}
            onClick={() => {
              const current = Number(bidAmount)
              const next =
                Number.isFinite(current) && current >= minBid
                  ? current + increment
                  : minBid
              setBidAmount(String(next))
            }}
          >
            +{increment}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export function ListingDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const user = useAuthStore((s) => s.user)
  const { data: item, isLoading, isError, error, refetch } = useCatalogItem(id)
  const wishlistQuery = useWishlist()
  const toggleWishlist = useToggleWishlist()
  const addToCart = useAddToCart()
  const [activeIndex, setActiveIndex] = useState(0)
  const [exchangeOpen, setExchangeOpen] = useState(false)
  const [selectedOfferListingId, setSelectedOfferListingId] = useState('')
  const [cashDiff, setCashDiff] = useState('0')

  const myListingsQuery = useQuery({
    queryKey: ['my-listings-for-exchange'],
    enabled: Boolean(user),
    queryFn: async () => {
      const res = await listingsApi.getMine({ limit: 50 })
      const payload = res.data
      if (Array.isArray(payload)) return payload
      return payload?.items || payload?.listings || []
    },
  })

  const offerExchange = useMutation({
    mutationFn: async ({ targetListingId, offeredListingId, cashDifference }) => {
      const convRes = await apiClient.post('/chat/conversations', { listing_id: targetListingId })
      const convId = convRes.data?.data?.id
      if (!convId) throw new Error('Could not open exchange conversation.')
      await apiClient.post(`/chat/conversations/${convId}/offers`, {
        offered_listing_id: Number(offeredListingId),
        cash_difference: Number(cashDifference) || 0,
        cash_paid_by: Number(cashDifference) > 0 ? 'requester' : 'none',
      })
      return convId
    },
    onSuccess: (convId) => {
      setExchangeOpen(false)
      toast.success('Exchange offer sent to seller!')
      navigate(`/chat/${convId}`)
    },
    onError: (err) => toast.error(err.message || 'Could not send exchange offer.'),
  })

  const handleOpenExchange = async () => {
    if (!user) {
      toast.error('Please sign in to offer an exchange.')
      navigate('/login')
      return
    }
    if (item && Number(item.user_id) === Number(user.id)) {
      toast.error('You cannot exchange with your own listing.')
      return
    }
    let list = myListingsQuery.data || []
    if (!myListingsQuery.isFetched) {
      const refetched = await myListingsQuery.refetch()
      list = refetched.data || []
    }
    const eligible = list.filter((l) => Number(l.id) !== Number(id))
    if (eligible.length === 0) {
      toast.error('You have no listed product to exchange. Please list a product first.')
      return
    }
    setSelectedOfferListingId(String(eligible[0].id))
    setCashDiff('0')
    setExchangeOpen(true)
  }

  const startChat = useMutation({
    mutationFn: (listingId) =>
      apiClient.post('/chat/conversations', { listing_id: listingId }),
    onSuccess: (res) => {
      const convId = res.data?.data?.id
      if (convId) navigate(`/chat/${convId}`)
      else navigate('/chat')
    },
    onError: (err) => toast.error(err.message || 'Could not start chat.'),
  })

  if (isLoading) return <LoadingState label="Loading listing..." />
  if (isError || !item) {
    return (
      <ErrorState
        message={error?.message || 'Listing not found.'}
        onRetry={refetch}
      />
    )
  }

  const images = item.images || []
  const mainImage = resolveImageUrl(
    images[activeIndex]?.image_url || item.primary_image || images[0]?.image_url,
  )
  const location = [item.city, item.state, item.pincode].filter(Boolean).join(', ')
  const wishlistIds = new Set((wishlistQuery.data || []).map((w) => w.listing_id))
  const isWishlisted = wishlistIds.has(item.id)

  return (
    <div className="space-y-6">
      <Link
        to="/listings"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Back to listings
      </Link>

      <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-3">
          <div className="aspect-[4/3] overflow-hidden rounded-xl border bg-muted">
            {mainImage ? (
              <img src={mainImage} alt={item.title} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                {item.listing_type === 'service' ? (
                  <Wrench className="h-12 w-12 opacity-40" />
                ) : (
                  <Package className="h-12 w-12 opacity-40" />
                )}
              </div>
            )}
          </div>
          {images.length > 1 ? (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {images.map((img, idx) => (
                <button
                  key={img.id || idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`h-16 w-20 shrink-0 overflow-hidden rounded-lg border-2 ${
                    idx === activeIndex ? 'border-primary' : 'border-transparent'
                  }`}
                >
                  <img
                    src={resolveImageUrl(img.image_url)}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="capitalize">{item.listing_type}</Badge>
            <Badge>{SELLING_MODE_LABELS[item.selling_mode] || item.selling_mode}</Badge>
            {item.is_price_negotiable ? <Badge variant="secondary">Negotiable</Badge> : null}
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{item.title}</h1>
            <p className="mt-2 text-2xl font-bold text-primary">
              {formatPrice(item.price, item.currency)}
            </p>
          </div>

          {location ? (
            <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" /> {location}
            </p>
          ) : null}

          <div className="flex flex-wrap gap-3">
            {item.selling_mode !== 'auction' ? (
              <Button
                className="gap-2"
                disabled={addToCart.isPending}
                onClick={() => {
                  if (!user) {
                    toast.error('Please sign in to add items to cart.')
                    navigate('/login')
                    return
                  }
                  addToCart.mutate({ listingId: item.id, quantity: 1 })
                }}
              >
                <ShoppingCart className="h-4 w-4" />
                {addToCart.isPending ? 'Adding...' : 'Add to cart'}
              </Button>
            ) : null}

            {item.exchange_available || item.selling_mode === 'buy_exchange' ? (
              <Button
                className="gap-2 bg-brand-exchange hover:bg-brand-exchange/90 text-on-brand"
                disabled={offerExchange.isPending}
                onClick={handleOpenExchange}
              >
                <Repeat className="h-4 w-4" />
                Offer Exchange
              </Button>
            ) : null}

            <Button
              variant="outline"
              className="gap-2"
              disabled={startChat.isPending}
              onClick={() => {
                if (!user) {
                  toast.error('Please sign in to chat with the seller.')
                  navigate('/login')
                  return
                }
                startChat.mutate(item.id)
              }}
            >
              <MessageSquare className="h-4 w-4" />
              {startChat.isPending ? 'Opening...' : 'Chat / Negotiate'}
            </Button>

            <a
              href={`tel:${DUMMY_CONTACT_PHONE.replace(/\s+/g, '')}`}
              className="inline-flex h-9 items-center justify-center gap-2 rounded-md border border-input bg-background px-4 py-2 text-sm font-medium shadow-xs hover:bg-accent hover:text-accent-foreground"
            >
              <Phone className="h-4 w-4" />
              Call ({DUMMY_CONTACT_PHONE})
            </a>

            <Button
              variant={isWishlisted ? 'secondary' : 'outline'}
              className="gap-2"
              onClick={() =>
                toggleWishlist.mutate({ listingId: item.id, isWishlisted })
              }
            >
              <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
              {isWishlisted ? 'Saved' : 'Save'}
            </Button>
          </div>

          {item.selling_mode === 'auction' ? (
            <AuctionPanel
              listingId={item.id}
              user={user}
              onRequireLogin={() => {
                toast.error('Please sign in to place a bid.')
                navigate('/login')
              }}
            />
          ) : null}

          <Card>
            <CardContent className="space-y-2 p-4">
              <h2 className="text-sm font-semibold">Description</h2>
              <p className="whitespace-pre-line text-sm text-muted-foreground">
                {item.description}
              </p>
            </CardContent>
          </Card>

          {item.exchange_available && item.exchange_description ? (
            <Card>
              <CardContent className="space-y-1 p-4">
                <h2 className="text-sm font-semibold">Exchange preference</h2>
                <p className="text-sm text-muted-foreground">{item.exchange_description}</p>
              </CardContent>
            </Card>
          ) : null}

          <p className="text-xs text-muted-foreground">
            Posted {formatDate(item.published_at || item.created_at)}
          </p>
        </div>
      </div>

      <Dialog open={exchangeOpen} onOpenChange={setExchangeOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Offer a Product to Exchange</DialogTitle>
            <DialogDescription>
              Select one of your listed products to exchange with &ldquo;{item.title}&rdquo;.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <label htmlFor="offer-listing-select" className="text-sm font-medium">
                Your Listed Product
              </label>
              <select
                id="offer-listing-select"
                value={selectedOfferListingId}
                onChange={(e) => setSelectedOfferListingId(e.target.value)}
                className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
              >
                {(myListingsQuery.data || [])
                  .filter((l) => Number(l.id) !== Number(id))
                  .map((l) => (
                    <option key={l.id} value={String(l.id)}>
                      {l.title} ({formatPrice(l.price, l.currency)})
                    </option>
                  ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <label htmlFor="offer-cash-diff" className="text-sm font-medium">
                Optional Cash Difference (₹)
              </label>
              <Input
                id="offer-cash-diff"
                type="number"
                min="0"
                value={cashDiff}
                onChange={(e) => setCashDiff(e.target.value)}
                placeholder="0"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setExchangeOpen(false)}>
              Cancel
            </Button>
            <Button
              disabled={!selectedOfferListingId || offerExchange.isPending}
              onClick={() =>
                offerExchange.mutate({
                  targetListingId: item.id,
                  offeredListingId: selectedOfferListingId,
                  cashDifference: cashDiff,
                })
              }
            >
              {offerExchange.isPending ? 'Sending...' : 'Send Exchange Offer'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
