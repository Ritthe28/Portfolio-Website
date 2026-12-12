import app from '../server/app.js'

export const config = { api: { bodyParser: false } }

export default function handler(req, res) {
  const url = new URL(req.url, 'http://localhost')
  if (url.pathname === '/api/portfolio' && url.searchParams.has('endpoint')) {
    req.url = `/api/${url.searchParams.get('endpoint')}`
  }
  return app(req, res)
}
