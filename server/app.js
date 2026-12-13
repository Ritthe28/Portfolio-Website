import express from 'express'
import { HttpError } from './http.js'
import { portfolioRoutes } from './routes/portfolio.js'

const app = express()
app.disable('x-powered-by')
app.use((_req, res, next) => {
  res.set({ 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' })
  next()
})
app.use(express.json({ limit: '16kb' }))
app.get('/', (_req, res) => res.send('Deployment is working fine'))
app.get('/temp', (_req, res) => res.send('Deployment is working fine'))
app.use('/api', portfolioRoutes)
app.use((_req, res) => res.status(404).json({ message: 'API endpoint not found.' }))
app.use((error, _req, res, next) => {
  if (res.headersSent) return next(error)
  if (error instanceof HttpError) return res.status(error.status).json({ message: error.message })
  if (error.code === 'LIMIT_FILE_SIZE' || error.status === 413) {
    return res.status(413).json({ message: 'Attachments must be 4 MB or smaller.' })
  }
  if (error.name === 'MulterError' || error.status === 400) {
    return res.status(400).json({ message: 'The request could not be read. Check the form and try again.' })
  }
  if (['VersionError', 'DocumentNotFoundError'].includes(error.name)) {
    return res.status(409).json({ message: 'This entry changed. Reload the dashboard and reapply your edits.' })
  }
  console.error('Portfolio API request failed', error.name, error.code ?? '')
  if (error.code === 'EBADNAME') {
    return res.status(503).json({ message: 'The backend could not look up the MongoDB host. Check the cluster hostname in MONGODB_URI.' })
  }
  res.status(500).json({ message: 'The portfolio service could not complete this request. Try again.' })
})

export default app
