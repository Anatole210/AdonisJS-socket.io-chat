import { io } from 'socket.io-client'

export default defineNuxtPlugin(() => {
  const socket = io('http://localhost:3333')

  socket.on('connect', () => {
    console.log('🟢 Socket connecté :', socket.id)
  })

  socket.on('connect_error', (err) => {
    console.log('🔴 Erreur de connexion :', err.message)
  })

  return {
    provide: { socket },
  }
})