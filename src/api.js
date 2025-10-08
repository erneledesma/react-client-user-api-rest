const DEFAULT_BASE = '/api' // proxied to http://localhost:3000 in dev (see vite.config.js)
const BASE_URL = import.meta.env.VITE_API_URL || DEFAULT_BASE

async function handle(res) {
  if (!res.ok) {
    const msg = await res.text().catch(() => 'Error del servidor')
    throw new Error(msg || res.statusText)
  }
  // 204 No Content
  if (res.status === 204) return null
  return res.json()
}

export async function getUsers() {
  const res = await fetch(`${BASE_URL}/users`)
  return handle(res)
}

export async function createUser(payload) {
  const res = await fetch(`${BASE_URL}/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
  return handle(res)
}

export async function deleteUser(id) {
  const res = await fetch(`${BASE_URL}/users/${id}`, { method: 'DELETE' })
  return handle(res)
}
