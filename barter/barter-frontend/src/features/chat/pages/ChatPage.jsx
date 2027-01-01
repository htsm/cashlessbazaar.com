import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { CheckCircle2, MessageSquare, Phone, Send } from 'lucide-react'
import { apiClient } from '@/api/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { EmptyState, ErrorState, LoadingState } from '@/components/common/StateViews'
import { formatPrice, resolveImageUrl } from '@/lib/format'
import { connectSocket, disconnectSocket } from '@/lib/socket'
import { useAuthStore } from '@/store/auth-store'

// TODO: Replace with actual user phone number from API once available
const DUMMY_CONTACT_PHONE = '+91 98765 43210'

export function ChatPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const qc = useQueryClient()
  const user = useAuthStore((s) => s.user)
  const accessToken = useAuthStore((s) => s.accessToken)
  const [text, setText] = useState('')
  const [typing, setTyping] = useState({ conversationId: id, users: {} })
  const socketRef = useRef(null)
  const currentIdRef = useRef(id)
  const typingTimeoutRef = useRef(null)

  if (String(typing.conversationId) !== String(id)) {
    setTyping({ conversationId: id, users: {} })
  }

  const typingUsers = typing.users

  useEffect(() => {
    currentIdRef.current = id
  }, [id])

  useEffect(() => {
    if (!accessToken) return undefined

    const socket = connectSocket(accessToken)
    socketRef.current = socket

    const handleNewMessage = (message) => {
      if (!message?.conversation_id) return
      const convId = String(message.conversation_id)

      qc.setQueryData(['messages', convId], (old) => {
        if (!old) return old
        const existing = old.messages || []
        if (existing.some((m) => String(m.id) === String(message.id))) return old
        return { ...old, messages: [...existing, message] }
      })

      if (convId !== String(currentIdRef.current)) {
        qc.invalidateQueries({ queryKey: ['messages', convId] })
      }
      qc.invalidateQueries({ queryKey: ['conversations'] })
    }

    const handleConversationUpdated = (payload) => {
      qc.invalidateQueries({ queryKey: ['conversations'] })
      if (payload?.conversation_id) {
        qc.invalidateQueries({ queryKey: ['messages', String(payload.conversation_id)] })
      }
    }

    const handleExchangeUpdate = (payload) => {
      if (payload?.conversation_id) {
        qc.invalidateQueries({ queryKey: ['messages', String(payload.conversation_id)] })
      }
    }

    const handleTyping = (payload) => {
      if (!payload?.conversation_id) return
      if (String(payload.conversation_id) !== String(currentIdRef.current)) return
      setTyping((prev) => {
        const next = { ...prev.users }
        if (payload.is_typing) {
          next[payload.user_id] = payload.name || 'Someone'
        } else {
          delete next[payload.user_id]
        }
        return { ...prev, users: next }
      })
    }

    const handleConnectError = (error) => {
      console.error('Chat socket connection error:', error.message)
    }

    socket.on('message:new', handleNewMessage)
    socket.on('conversation:updated', handleConversationUpdated)
    socket.on('offer:updated', handleExchangeUpdate)
    socket.on('exchange:updated', handleExchangeUpdate)
    socket.on('typing:update', handleTyping)
    socket.on('connect_error', handleConnectError)

    return () => {
      clearTimeout(typingTimeoutRef.current)
      socket.off('message:new', handleNewMessage)
      socket.off('conversation:updated', handleConversationUpdated)
      socket.off('offer:updated', handleExchangeUpdate)
      socket.off('exchange:updated', handleExchangeUpdate)
      socket.off('typing:update', handleTyping)
      socket.off('connect_error', handleConnectError)
      disconnectSocket()
      socketRef.current = null
    }
  }, [accessToken, qc])

  useEffect(() => {
    return () => {
      if (socketRef.current && currentIdRef.current) {
        socketRef.current.emit('typing:stop', { conversationId: currentIdRef.current })
      }
    }
  }, [id])

  const convsQuery = useQuery({
    queryKey: ['conversations'],
    queryFn: async () => (await apiClient.get('/chat/conversations')).data.data || [],
  })

  const messagesQuery = useQuery({
    queryKey: ['messages', id],
    enabled: Boolean(id),
    queryFn: async () => (await apiClient.get(`/chat/conversations/${id}/messages`)).data.data,
  })

  const sendMessage = useMutation({
    mutationFn: (body) => apiClient.post(`/chat/conversations/${id}/messages`, { body }),
    onSuccess: () => {
      setText('')
      clearTimeout(typingTimeoutRef.current)
      if (socketRef.current) {
        socketRef.current.emit('typing:stop', { conversationId: id })
      }
      qc.invalidateQueries({ queryKey: ['messages', id] })
      qc.invalidateQueries({ queryKey: ['conversations'] })
    },
    onError: (err) => toast.error(err.message),
  })

  const handleTextChange = (e) => {
    const value = e.target.value
    setText(value)

    const socket = socketRef.current
    if (!socket || !id) return

    clearTimeout(typingTimeoutRef.current)
    if (value.trim()) {
      socket.emit('typing:start', { conversationId: id })
      typingTimeoutRef.current = setTimeout(() => {
        socket.emit('typing:stop', { conversationId: id })
      }, 1500)
    } else {
      socket.emit('typing:stop', { conversationId: id })
    }
  }

  const respondOffer = useMutation({
    mutationFn: ({ offerId, action }) => apiClient.patch(`/chat/offers/${offerId}`, { action }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['messages', id] })
      toast.success('Offer updated.')
    },
    onError: (err) => toast.error(err.message),
  })

  const completeExchange = useMutation({
    mutationFn: (exchangeId) => apiClient.post(`/chat/exchanges/${exchangeId}/complete`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['messages', id] })
      toast.success('Exchange marked as completed!')
    },
    onError: (err) => toast.error(err.message),
  })

  if (convsQuery.isLoading) return <LoadingState label="Loading conversations..." />
  if (convsQuery.isError) return <ErrorState message={convsQuery.error.message} onRetry={convsQuery.refetch} />

  const conversations = convsQuery.data || []
  const messages = messagesQuery.data?.messages || []
  const exchanges = messagesQuery.data?.exchanges || []

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight">Messages & Exchanges</h1>

      <div className="grid gap-4 md:grid-cols-[260px_1fr]">
        <div className="space-y-2">
          {conversations.length === 0 ? (
            <EmptyState icon={MessageSquare} title="No chats yet" description="Start a chat from any listing." />
          ) : (
            conversations.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => navigate(`/chat/${c.id}`)}
                className={`w-full rounded-lg border p-3 text-left transition ${
                  String(c.id) === String(id) ? 'border-primary bg-primary/5' : 'bg-card hover:bg-muted/50'
                }`}
              >
                <p className="truncate text-sm font-semibold">{c.listing_title}</p>
                <p className="text-xs text-muted-foreground">
                  {c.buyer_id === user?.id ? c.seller_name || 'Seller' : c.buyer_name || 'Buyer'}
                </p>
              </button>
            ))
          )}
        </div>

        <Card className="flex min-h-[420px] flex-col">
          <CardContent className="flex flex-1 flex-col gap-3 p-4">
            {!id ? (
              <div className="flex flex-1 items-center justify-center text-sm text-muted-foreground">
                Select a conversation to view messages.
              </div>
            ) : messagesQuery.isLoading ? (
              <LoadingState label="Loading messages..." />
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-2">
                  <p className="text-sm font-semibold">Conversation</p>
                  <a
                    href={`tel:${DUMMY_CONTACT_PHONE.replace(/\s+/g, '')}`}
                    className="inline-flex h-8 items-center gap-1.5 rounded-md border border-input bg-background px-3 text-xs font-medium hover:bg-accent"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    Call ({DUMMY_CONTACT_PHONE})
                  </a>
                </div>

                {exchanges.length > 0 && exchanges[0].latest_offer_id ? (
                  <div className="flex flex-col gap-3 rounded-lg border bg-muted/40 p-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3 min-w-0">
                        {exchanges[0].offered_listing_image ? (
                          <img
                            src={resolveImageUrl(exchanges[0].offered_listing_image)}
                            alt={exchanges[0].offered_listing_title || 'Offered product'}
                            className="h-12 w-12 shrink-0 rounded-md object-cover border"
                          />
                        ) : null}
                        <div className="min-w-0 text-xs">
                          <p className="font-semibold text-sm truncate">
                            Exchange Offer:{' '}
                            <Link
                              to={`/listings/${exchanges[0].offered_listing_id}`}
                              className="text-primary hover:underline"
                            >
                              {exchanges[0].offered_listing_title ||
                                `Listing #${exchanges[0].offered_listing_id}`}
                            </Link>
                          </p>
                          <p className="text-muted-foreground">
                            {exchanges[0].offered_listing_price
                              ? `Value: ${formatPrice(exchanges[0].offered_listing_price)} · `
                              : ''}
                            Status:{' '}
                            <Badge variant="outline" className="capitalize">
                              {exchanges[0].status === 'completed'
                                ? 'completed'
                                : exchanges[0].offer_status}
                            </Badge>
                            {Number(exchanges[0].cash_difference) > 0
                              ? ` · Cash diff: ₹${exchanges[0].cash_difference}`
                              : ''}
                          </p>
                        </div>
                      </div>

                      {exchanges[0].status === 'completed' ? (
                        <Badge className="gap-1 bg-brand-primary-dark text-on-brand">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Exchange Completed
                        </Badge>
                      ) : exchanges[0].offer_status === 'open' ? (
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            onClick={() =>
                              respondOffer.mutate({
                                offerId: exchanges[0].latest_offer_id,
                                action: 'accepted',
                              })
                            }
                          >
                            Confirm
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() =>
                              respondOffer.mutate({
                                offerId: exchanges[0].latest_offer_id,
                                action: 'rejected',
                              })
                            }
                          >
                            Reject
                          </Button>
                        </div>
                      ) : exchanges[0].status === 'confirmed' ||
                        exchanges[0].offer_status === 'accepted' ? (
                        <Button
                          size="sm"
                          className="gap-1.5 bg-brand-primary-dark hover:bg-brand-primary text-on-brand"
                          disabled={completeExchange.isPending}
                          onClick={() => completeExchange.mutate(exchanges[0].id)}
                        >
                          <CheckCircle2 className="h-4 w-4" />
                          {completeExchange.isPending ? 'Completing...' : 'Exchange Complete'}
                        </Button>
                      ) : null}
                    </div>
                  </div>
                ) : null}

                <div className="flex-1 space-y-2 overflow-y-auto py-2">
                  {messages.map((m) => {
                    const isMine = m.sender_id === user?.id
                    return (
                      <div key={m.id} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
                        <div
                          className={`max-w-[75%] rounded-xl px-3 py-2 text-sm ${
                            isMine ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground'
                          }`}
                        >
                          {m.body}
                        </div>
                      </div>
                    )
                  })}
                </div>

                {Object.values(typingUsers).length > 0 ? (
                  <p className="text-xs italic text-muted-foreground">
                    {Object.values(typingUsers).join(', ')} typing...
                  </p>
                ) : null}

                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    if (text.trim()) sendMessage.mutate(text.trim())
                  }}
                  className="flex gap-2 border-t pt-3"
                >
                  <Input
                    value={text}
                    onChange={handleTextChange}
                    placeholder="Type a message..."
                  />
                  <Button type="submit" size="icon" disabled={sendMessage.isPending}>
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
