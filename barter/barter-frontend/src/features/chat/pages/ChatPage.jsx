import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { MessageSquare, Send } from 'lucide-react'
import { apiClient } from '@/api/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { EmptyState, ErrorState, LoadingState } from '@/components/common/StateViews'
import { useAuthStore } from '@/store/auth-store'

export function ChatPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const qc = useQueryClient()
  const user = useAuthStore((s) => s.user)
  const [text, setText] = useState('')

  const convsQuery = useQuery({
    queryKey: ['conversations'],
    queryFn: async () => (await apiClient.get('/chat/conversations')).data.data || [],
  })

  const messagesQuery = useQuery({
    queryKey: ['messages', id],
    enabled: Boolean(id),
    refetchInterval: 5000,
    queryFn: async () => (await apiClient.get(`/chat/conversations/${id}/messages`)).data.data,
  })

  const sendMessage = useMutation({
    mutationFn: (body) => apiClient.post(`/chat/conversations/${id}/messages`, { body }),
    onSuccess: () => {
      setText('')
      qc.invalidateQueries({ queryKey: ['messages', id] })
      qc.invalidateQueries({ queryKey: ['conversations'] })
    },
    onError: (err) => toast.error(err.message),
  })

  const respondOffer = useMutation({
    mutationFn: ({ offerId, action }) => apiClient.patch(`/chat/offers/${offerId}`, { action }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['messages', id] })
      toast.success('Offer updated.')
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
                {exchanges.length > 0 && exchanges[0].latest_offer_id ? (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border bg-muted/40 p-3">
                    <div className="text-xs">
                      <span className="font-semibold">Exchange Offer</span> · Status:{' '}
                      <Badge variant="outline">{exchanges[0].offer_status}</Badge>
                      {Number(exchanges[0].cash_difference) > 0
                        ? ` · Cash diff: ₹${exchanges[0].cash_difference}`
                        : ''}
                    </div>
                    {exchanges[0].offer_status === 'open' ? (
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={() => respondOffer.mutate({ offerId: exchanges[0].latest_offer_id, action: 'accepted' })}
                        >
                          Confirm
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => respondOffer.mutate({ offerId: exchanges[0].latest_offer_id, action: 'rejected' })}
                        >
                          Reject
                        </Button>
                      </div>
                    ) : null}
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

                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    if (text.trim()) sendMessage.mutate(text.trim())
                  }}
                  className="flex gap-2 border-t pt-3"
                >
                  <Input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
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
