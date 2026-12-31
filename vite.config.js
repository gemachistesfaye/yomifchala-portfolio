import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import chatHandler from './api/chat.js'

const localChatApiPlugin = (env) => ({
  name: 'local-chat-api',
  configureServer(server) {
    if (env.GEMINI_API_KEY && !process.env.GEMINI_API_KEY) {
      process.env.GEMINI_API_KEY = env.GEMINI_API_KEY
    }
    if (env.GEMINI_MODEL && !process.env.GEMINI_MODEL) {
      process.env.GEMINI_MODEL = env.GEMINI_MODEL
    }

    server.middlewares.use('/api/chat', (req, res) => {
      let bodyText = ''
      req.on('data', (chunk) => {
        bodyText += chunk
        if (bodyText.length > 20000) {
          res.statusCode = 413
          res.end(JSON.stringify({ error: 'Payload too large' }))
          req.destroy()
        }
      })
      req.on('end', async () => {
        let parsedBody = {}
        if (bodyText) {
          try {
            parsedBody = JSON.parse(bodyText)
          } catch {
            res.statusCode = 400
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: 'Invalid JSON' }))
            return
          }
        }

        const mockReq = { method: req.method, body: parsedBody }
        const mockRes = {
          statusCode: 200,
          setHeader: (name, value) => res.setHeader(name, value),
          status(code) {
            this.statusCode = code
            res.statusCode = code
            return this
          },
          json(data) {
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify(data))
            return this
          },
        }

        await chatHandler(mockReq, mockRes)
      })
    })
  },
})

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), localChatApiPlugin(env)],
  }
})
