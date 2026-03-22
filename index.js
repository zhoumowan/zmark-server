import { Server } from '@hocuspocus/server'

// 配置并启动 Hocuspocus 服务器
const server = Server.configure({
  port: 1234,
  async onAuthenticate(data) {
    // 这里可以后续加入鉴权逻辑，目前默认允许所有连接
    console.log(`User connected with connection info...`)
    return true
  },
  async onConnect(data) {
    console.log(`New connection established: ${data.documentName}`)
  },
  async onDisconnect(data) {
    console.log(`Connection closed: ${data.documentName}`)
  }
})

server.listen()
console.log('✅ Hocuspocus WebSocket Server is running on ws://localhost:1234')
