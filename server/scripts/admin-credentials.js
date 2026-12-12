import { randomBytes } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { parseEnv } from 'node:util'
import { hashPassword, passwordHashPattern } from '../services/password.js'

const password = randomBytes(24).toString('base64url')
const passwordHash = await hashPassword(password)
const hashAssignment = `ADMIN_PASSWORD_HASH=${passwordHash}`

if (process.argv.includes('--configure')) {
  const envPath = new URL('../.env', import.meta.url)
  const content = await readFile(envPath, 'utf8').catch((error) => {
    if (error.code !== 'ENOENT') throw error
    return readFile(new URL('../.env.example', import.meta.url), 'utf8')
  })

  if (passwordHashPattern.test(parseEnv(content).ADMIN_PASSWORD_HASH ?? '')) {
    console.error('An admin password is already configured in server/.env.')
    process.exitCode = 1
  } else {
    const assignmentPattern = /^[ \t]*(?:export[ \t]+)?ADMIN_PASSWORD_HASH[ \t]*=[^\r\n]*$/gm
    const lineEnding = content.includes('\r\n') ? '\r\n' : '\n'
    const updated = assignmentPattern.test(content)
      ? content.replace(assignmentPattern, hashAssignment)
      : `${content.trimEnd()}${lineEnding}${hashAssignment}${lineEnding}`

    if (parseEnv(updated).ADMIN_PASSWORD_HASH !== passwordHash) {
      throw new Error('Check for an unterminated quote around ADMIN_PASSWORD_HASH in server/.env.')
    }

    await writeFile(envPath, updated, { mode: 0o600 })
    console.log('Admin credentials written to server/.env. Restart the backend to apply them.')
    console.log(`Save this admin password in your password manager.\n${password}`)
  }
} else {
  console.log(`Save this admin password in your password manager.\n${password}\n`)
  console.log(`Copy this setting to your server environment.\n${hashAssignment}`)
}
