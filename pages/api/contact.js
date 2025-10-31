const rateBuckets = new Map()

function getClientKey(req) {
  const xff = req.headers['x-forwarded-for']
  const ip = Array.isArray(xff) ? xff[0] : (xff || req.socket.remoteAddress || '')
  return ip
}

function allowRequest(key, limit, windowMs) {
  const now = Date.now()
  const bucket = rateBuckets.get(key) || []
  const recent = bucket.filter((t) => now - t < windowMs)
  if (recent.length >= limit) {
    rateBuckets.set(key, recent)
    return false
  }
  recent.push(now)
  rateBuckets.set(key, recent)
  return true
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' })
    return
  }

  const key = getClientKey(req)
  if (!allowRequest(key, 5, 60_000)) {
    res.status(429).json({ error: 'Too many requests' })
    return
  }

  const { name = '', email = '', phone = '', message = '', website = '', startTime = '' } = req.body || {}

  if (typeof website === 'string' && website.trim() !== '') {
    res.status(400).json({ error: 'Invalid submission' })
    return
  }

  const start = Number(startTime)
  if (!Number.isFinite(start) || Date.now() - start < 2000) {
    res.status(400).json({ error: 'Invalid submission' })
    return
  }

  const clean = {
    name: String(name).trim().slice(0, 100),
    email: String(email).trim().toLowerCase().slice(0, 200),
    phone: String(phone).trim().slice(0, 30),
    message: String(message).trim().slice(0, 2000)
  }

  if (!clean.name || !clean.message || !isValidEmail(clean.email)) {
    res.status(400).json({ error: 'Please provide valid details' })
    return
  }

  const payload = {
    timestamp: new Date().toISOString(),
    ...clean
  }

  const url = process.env.GOOGLE_SHEETS_WEBHOOK_URL
  if (url) {
    try {
      const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      if (!r.ok) {
        res.status(502).json({ error: 'Upstream error' })
        return
      }
    } catch (e) {
      res.status(502).json({ error: 'Upstream error' })
      return
    }
  }

  res.status(200).json({ ok: true })
}
