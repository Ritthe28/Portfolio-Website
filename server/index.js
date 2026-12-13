import { loadEnvFile } from 'node:process'
import app from './app.js'
import { connectDatabase } from './config/database.js'

try {
  loadEnvFile(new URL('./.env', import.meta.url))
} catch (error) {
  if (error.code !== 'ENOENT') throw error
}

const port = Number(process.env.PORT || 3001)
const host = process.env.HOST || '127.0.0.1'

app.listen(port, host, (error) => {
  if (error) throw error
  console.log(`Portfolio API listening on http://${host}:${port}`)

  if (!process.env.MONGODB_URI) {
    console.info('MongoDB is disabled because MONGODB_URI is missing.')
    return
  }
  connectDatabase().catch((error) => {
    console.error('MongoDB startup connection failed', error.name, error.code ?? '')
  })
})
