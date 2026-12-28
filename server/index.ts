import express, { type NextFunction, type Request, type Response } from 'express'
import { existsSync } from 'node:fs'
import { join, resolve } from 'node:path'
import type { DbClient } from './db.js'
import { openDatabase } from './db.js'
import {
  authConfigured,
  checkCredentials,
  clearLoginFailures,
  clearSessionCookie,
  getSessionEmail,
  loginBlocked,
  recordLoginFailure,
  requireAdmin,
  setSessionCookie,
} from './auth.js'
import {
  createJob,
  deleteJob,
  getJobById,
  getPublishedJobBySlug,
  listAllJobs,
  listPublishedJobs,
  normalizeJobInput,
  updateJob,
} from './jobs.js'

try {
  process.loadEnvFile('.env')
} catch {
  // .env optional; production env variables can come from the process manager.
}

const port = Number(process.env.PORT || 3001)
const db = await openDatabase()

function wrap(handler: (req: Request, res: Response) => Promise<void>) {
  return (req: Request, res: Response, next: NextFunction) => {
    handler(req, res).catch(next)
  }
}

function parseId(value: string): number | null {
  const id = Number(value)
  return Number.isInteger(id) && id > 0 ? id : null
}

const app = express()
app.disable('x-powered-by')
app.use(express.json({ limit: '128kb' }))

app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

app.get(
  '/api/jobs',
  wrap(async (_req, res) => {
    res.json({ jobs: await listPublishedJobs(db) })
  }),
)

app.get(
  '/api/jobs/:slug',
  wrap(async (req, res) => {
    const job = await getPublishedJobBySlug(db, String(req.params.slug))
    if (!job) {
      res.status(404).json({ error: 'Lowongan tidak ditemukan.' })
      return
    }
    res.json({ job })
  }),
)

app.post('/api/admin/login', (req, res) => {
  if (!authConfigured()) {
    res.status(503).json({ error: 'Akun admin belum dikonfigurasi di environment server.' })
    return
  }
  const ip = req.ip || req.socket.remoteAddress || 'unknown'
  const blockedUntil = loginBlocked(ip)
  if (blockedUntil) {
    res.status(429).json({ error: 'Terlalu banyak percobaan masuk. Coba lagi nanti.' })
    return
  }
  const body = req.body as { email?: unknown; password?: unknown }
  const email = typeof body.email === 'string' ? body.email : ''
  const password = typeof body.password === 'string' ? body.password : ''
  if (!checkCredentials(email, password)) {
    recordLoginFailure(ip)
    res.status(401).json({ error: 'Email atau kata sandi salah.' })
    return
  }
  clearLoginFailures(ip)
  setSessionCookie(res, email)
  res.json({ email: email.trim().toLowerCase() })
})

app.post('/api/admin/logout', (_req, res) => {
  clearSessionCookie(res)
  res.json({ ok: true })
})

app.get('/api/admin/me', (req, res) => {
  res.json({ email: getSessionEmail(req) })
})

app.get(
  '/api/admin/jobs',
  requireAdmin,
  wrap(async (_req, res) => {
    res.json({ jobs: await listAllJobs(db) })
  }),
)

app.post(
  '/api/admin/jobs',
  requireAdmin,
  wrap(async (req, res) => {
    const parsed = normalizeJobInput(req.body)
    if (!parsed.data) {
      res.status(400).json({ error: parsed.error || 'Data lowongan tidak valid.' })
      return
    }
    const job = await createJob(db, parsed.data)
    res.status(201).json({ job })
  }),
)

app.put(
  '/api/admin/jobs/:id',
  requireAdmin,
  wrap(async (req, res) => {
    const id = parseId(String(req.params.id))
    if (!id) {
      res.status(400).json({ error: 'ID lowongan tidak valid.' })
      return
    }
    const existing = await getJobById(db, id)
    if (!existing) {
      res.status(404).json({ error: 'Lowongan tidak ditemukan.' })
      return
    }
    const parsed = normalizeJobInput(req.body)
    if (!parsed.data) {
      res.status(400).json({ error: parsed.error || 'Data lowongan tidak valid.' })
      return
    }
    const job = await updateJob(db, id, parsed.data)
    res.json({ job })
  }),
)

app.delete(
  '/api/admin/jobs/:id',
  requireAdmin,
  wrap(async (req, res) => {
    const id = parseId(String(req.params.id))
    if (!id) {
      res.status(400).json({ error: 'ID lowongan tidak valid.' })
      return
    }
    const deleted = await deleteJob(db, id)
    if (!deleted) {
      res.status(404).json({ error: 'Lowongan tidak ditemukan.' })
      return
    }
    res.json({ ok: true })
  }),
)

app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'Endpoint tidak ditemukan.' })
})

const distDir = resolve(process.cwd(), 'dist')
const indexFile = join(distDir, 'index.html')
if (existsSync(indexFile)) {
  app.use(express.static(distDir, { index: false }))
  app.use((req, res, next) => {
    if (req.method !== 'GET' || req.path.startsWith('/api/')) {
      next()
      return
    }
    res.sendFile(indexFile)
  })
}

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof SyntaxError && 'status' in err && err.status === 400) {
    res.status(400).json({ error: 'Format JSON tidak valid.' })
    return
  }
  console.error(err)
  res.status(500).json({ error: 'Terjadi kesalahan pada server.' })
})

const server = app.listen(port, () => {
  console.log(`TSL API berjalan di http://127.0.0.1:${port}`)
})

function shutdown(client: DbClient): void {
  server.close(() => {
    client.close().finally(() => process.exit(0))
  })
}

process.on('SIGINT', () => shutdown(db))
process.on('SIGTERM', () => shutdown(db))
