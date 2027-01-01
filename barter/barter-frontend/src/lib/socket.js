import { io } from 'socket.io-client'

import { API_ORIGIN } from '@/lib/constants'

let socket = null

export function connectSocket(token) {
  if (!token) return null

  if (socket?.connected && socket.auth?.token === token) {
    return socket
  }

  if (socket) {
    socket.removeAllListeners()
    socket.disconnect()
    socket = null
  }

  socket = io(API_ORIGIN, {
    auth: { token },
    withCredentials: true,
    transports: ['websocket', 'polling'],
    reconnection: true,
  })

  return socket
}

export function getSocket() {
  return socket
}

export function disconnectSocket() {
  if (!socket) return
  socket.removeAllListeners()
  socket.disconnect()
  socket = null
}
