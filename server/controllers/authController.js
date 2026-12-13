import { createHash, randomBytes } from 'node:crypto'
import { connectDatabase } from '../config/database.js'
import { HttpError } from '../http.js'
import { AdminSession } from '../models/AdminSession.js'
import { LoginAttempt } from '../models/LoginAttempt.js'
import { passwordHashPattern, verifyPassword } from '../services/password.js'

const cookieName = 'portfolio_admin'
const sessionDuration = 8 * 60 * 60 * 1000
const attemptWindow = 15 * 60 * 1000

function cookieOptions() {
  return { httpOnly: true, sameSite: 'strict', secure: process.env.VERCEL === '1' || process.env.NODE_ENV === 'production', path: '/api/admin' }
}

export function requireAdminConfig(_req, _res, next) {
  if (!process.env.MONGODB_URI) {
    throw new HttpError(503, 'Admin access requires MONGODB_URI on the backend.')
  }
  if (!passwordHashPattern.test(process.env.ADMIN_PASSWORD_HASH ?? '')) {
    throw new HttpError(503, 'Admin access requires a valid ADMIN_PASSWORD_HASH on the backend.')
  }
  next()
}

function sessionId(token) {
  return createHash('sha256').update(`${process.env.ADMIN_PASSWORD_HASH}:${token}`).digest('hex')
}

function readSessionId(req) {
  const token = req.get('cookie')?.match(/(?:^|;\s*)portfolio_admin=([\w-]{43})(?:;|$)/)?.[1]
  return token ? sessionId(token) : null
}

export async function requireAdmin(req, _res, next) {
  const id = readSessionId(req)
  if (!id) throw new HttpError(401, 'Sign in to manage your portfolio.')

  await connectDatabase()
  const session = await AdminSession.exists({ _id: id, expiresAt: { $gt: new Date() } })
  if (!session) throw new HttpError(401, 'Your session has ended. Sign in again.')
  req.adminSessionId = id
  next()
}

export async function login(req, res) {
  const password = req.body?.password
  if (typeof password !== 'string' || !password || password.length > 256) {
    throw new HttpError(400, 'Enter your admin password.')
  }

  await connectDatabase()
  const windowEnd = (Math.floor(Date.now() / attemptWindow) + 1) * attemptWindow
  const client = (process.env.VERCEL === '1' && req.get('x-vercel-forwarded-for')) || req.socket.remoteAddress || 'local'
  const attemptId = createHash('sha256').update(`${client}:${windowEnd}`).digest('hex')
  const attempt = await LoginAttempt.findOneAndUpdate(
    { _id: attemptId },
    { $inc: { count: 1 }, $setOnInsert: { expiresAt: new Date(windowEnd) } },
    { upsert: true, returnDocument: 'after' },
  )
  if (attempt.count > 8) {
    res.set('Retry-After', String(Math.ceil((windowEnd - Date.now()) / 1000)))
    throw new HttpError(429, 'Too many sign-in attempts. Try again in a few minutes.')
  }

  if (!await verifyPassword(password, process.env.ADMIN_PASSWORD_HASH)) {
    throw new HttpError(401, 'Incorrect admin password.')
  }

  const token = randomBytes(32).toString('base64url')
  const previousId = readSessionId(req)
  if (previousId) await AdminSession.deleteOne({ _id: previousId })
  await AdminSession.create({ _id: sessionId(token), expiresAt: new Date(Date.now() + sessionDuration) })
  res.cookie(cookieName, token, { ...cookieOptions(), maxAge: sessionDuration }).json({ authenticated: true })
}

export function getSession(_req, res) {
  res.json({ authenticated: true })
}

export async function logout(req, res) {
  await AdminSession.deleteOne({ _id: req.adminSessionId })
  res.clearCookie(cookieName, cookieOptions()).status(204).end()
}
