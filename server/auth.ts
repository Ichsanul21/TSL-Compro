import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto'
import type { NextFunction, Request, Response } from 'express'

const COOKIE_NAME = 'tsl_admin_session'
const SESSION_TTL_MS = 8 * 60 * 60 * 1000
const LOGIN_WINDOW_MS = 15 * 60 * 1000
const MAX_LOGIN_ATTEMPTS = 5

const fallbackSecret = randomBytes(32).toString('hex')
const attempts = new Map<string, { count: number; resetAt: number }>()

function secret(): string {
  return process.env.SESSION_SECRET || fallbackSecret
}

function sign(value: string): string {
  return createHmac('sha256', secret()).update(value).digest('base64url')
}

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a)
  const right = Buffer.from(b)
  return left.length === right.length && timingSafeEqual(left, right)
}

export function authConfigured(): boolean {
  return Boolean(process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD)
}

export function createSessionToken(email: string): string {
  const payload = Buffer.from(
    JSON.stringify({ sub: email.toLowerCase(), exp: Date.now() + SESSION_TTL_MS }),
  ).toString('base64url')
  return `${payload}.${sign(payload)}`
}

export function verifySessionToken(token: string | undefined): { email: string } | null {
  if (!token) return null
  const [payload, signature] = token.split('.')
  if (!payload || !signature || !safeEqual(signature, sign(payload))) return null
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      sub?: string
      exp?: number
    }
    if (typeof parsed.sub !== 'string' || typeof parsed.exp !== 'number' || parsed.exp < Date.now()) {
      return null
    }
    return { email: parsed.sub }
  } catch {
    return null
  }
}

function parseCookies(header: string | undefined): Record<string, string> {
  if (!header) return {}
  const result: Record<string, string> = {}
  for (const part of header.split(';')) {
    const index = part.indexOf('=')
    if (index === -1) continue
    const key = part.slice(0, index).trim()
    const value = part.slice(index + 1).trim()
    if (key) result[key] = decodeURIComponent(value)
  }
  return result
}

export function getSessionEmail(req: Request): string | null {
  const token = parseCookies(req.headers.cookie)[COOKIE_NAME]
  return verifySessionToken(token)?.email ?? null
}

export function setSessionCookie(res: Response, email: string): void {
  res.cookie(COOKIE_NAME, createSessionToken(email), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: SESSION_TTL_MS,
    path: '/',
  })
}

export function clearSessionCookie(res: Response): void {
  res.clearCookie(COOKIE_NAME, { path: '/' })
}

export function loginBlocked(ip: string): number | null {
  const record = attempts.get(ip)
  if (!record) return null
  if (record.resetAt <= Date.now()) {
    attempts.delete(ip)
    return null
  }
  return record.count >= MAX_LOGIN_ATTEMPTS ? record.resetAt : null
}

export function recordLoginFailure(ip: string): void {
  const now = Date.now()
  const record = attempts.get(ip)
  if (!record || record.resetAt <= now) {
    attempts.set(ip, { count: 1, resetAt: now + LOGIN_WINDOW_MS })
    return
  }
  record.count += 1
}

export function clearLoginFailures(ip: string): void {
  attempts.delete(ip)
}

export function checkCredentials(email: string, password: string): boolean {
  if (!authConfigured()) return false
  const expectedEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase()
  const expectedPassword = process.env.ADMIN_PASSWORD || ''
  return safeEqual(email.trim().toLowerCase(), expectedEmail) && safeEqual(password, expectedPassword)
}

export function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const email = getSessionEmail(req)
  if (!email) {
    res.status(401).json({ error: 'Sesi admin tidak valid. Silakan masuk kembali.' })
    return
  }
  res.locals.adminEmail = email
  next()
}
