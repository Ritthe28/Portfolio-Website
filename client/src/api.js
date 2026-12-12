export async function api(path, { method = 'GET', body, signal } = {}) {
  const headers = {}
  let payload = body
  if (method !== 'GET') headers['X-Portfolio-Admin'] = '1'
  if (body && !(body instanceof FormData)) {
    headers['Content-Type'] = 'application/json'
    payload = JSON.stringify(body)
  }

  const response = await fetch(`/api${path}`, { method, headers, body: payload, signal, credentials: 'same-origin' })
  if (response.status === 204) return null
  const data = await response.json().catch(() => null)
  if (!response.ok || !data) {
    const error = new Error(data?.message || (response.status === 413 ? 'Attachments must be 4 MB or smaller.' : 'The portfolio service is unavailable. Try again.'))
    error.status = response.status
    throw error
  }
  return data
}
