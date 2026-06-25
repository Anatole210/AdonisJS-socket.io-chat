import app from '@adonisjs/core/services/app'
import Ws from '#services/ws'

app.ready(() => {
  console.log('🟡 app ready')
  Ws.boot()
  console.log('🟡 Ws booted, io =', Ws.io)
  const io = Ws.io

  let connectedUsers = 0

  io?.on('connection', (socket) => {
    console.log('🟢 Nouvelle connexion :', socket.id)
    connectedUsers++
    io.emit('users_count', connectedUsers)
    socket.emit('users_count', connectedUsers)

    socket.on('disconnect', () => {
      console.log('🔴 Déconnexion :', socket.id)
      connectedUsers--
      io.emit('users_count', connectedUsers)
    })
  })
})