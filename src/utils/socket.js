import { io } from 'socket.io-client'

const SOCKET_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

let socket = null

export const connectSocket = () => {
  const token = localStorage.getItem('accessToken')

  socket = io(SOCKET_URL, {
    auth: { token },
  })

  socket.on('connect', () => {
    console.log('Socket connected:', socket.id)
  })

  socket.on('connect_error', (err) => {
    console.error('Socket connection error:', err.message)
  })

  return socket
}

export const connectTrackingSocket = (trackingToken) => {
  socket = io(SOCKET_URL, {
    auth: { trackingToken },
  })

  socket.on('connect', () => {
    console.log('Tracking socket connected:', socket.id)
  })

  socket.on('connect_error', (err) => {
    console.error('Tracking socket connection error:', err.message)
  })

  return socket
}

export const getSocket = () => socket

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect()
    socket = null
  }
}