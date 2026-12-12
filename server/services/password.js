import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto'
import { promisify } from 'node:util'

const derive = promisify(scrypt)
export const passwordHashPattern = /^[a-f\d]{32}:[a-f\d]{128}$/

export async function hashPassword(password) {
  const salt = randomBytes(16).toString('hex')
  const hash = await derive(password, salt, 64)
  return `${salt}:${hash.toString('hex')}`
}

export async function verifyPassword(password, passwordHash) {
  const [salt, hash] = passwordHash.split(':')
  const actual = await derive(password, salt, 64)
  return timingSafeEqual(actual, Buffer.from(hash, 'hex'))
}
