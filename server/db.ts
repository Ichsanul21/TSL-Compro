import mysql from 'mysql2/promise'
import { mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

export type SqlValue = string | number | null

export interface DbClient {
  all<T>(sql: string, params?: SqlValue[]): Promise<T[]>
  get<T>(sql: string, params?: SqlValue[]): Promise<T | undefined>
  run(sql: string, params?: SqlValue[]): Promise<{ lastInsertId: number | null; changes: number }>
  exec(sql: string): Promise<void>
  close(): Promise<void>
}

const sqliteSchema = `
CREATE TABLE IF NOT EXISTS jobs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  department TEXT NOT NULL DEFAULT '',
  location TEXT NOT NULL DEFAULT '',
  employment_type TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL,
  responsibilities TEXT NOT NULL DEFAULT '[]',
  requirements TEXT NOT NULL DEFAULT '[]',
  closing_date TEXT NOT NULL DEFAULT '',
  apply_channel TEXT NOT NULL DEFAULT 'whatsapp',
  apply_email TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'draft',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
)
`

const mysqlSchema = `
CREATE TABLE IF NOT EXISTS jobs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(191) NOT NULL UNIQUE,
  title VARCHAR(255) NOT NULL,
  department VARCHAR(255) NOT NULL DEFAULT '',
  location VARCHAR(255) NOT NULL DEFAULT '',
  employment_type VARCHAR(100) NOT NULL DEFAULT '',
  description TEXT NOT NULL,
  responsibilities LONGTEXT NOT NULL,
  requirements LONGTEXT NOT NULL,
  closing_date VARCHAR(10) NOT NULL DEFAULT '',
  apply_channel VARCHAR(20) NOT NULL DEFAULT 'whatsapp',
  apply_email VARCHAR(255) NOT NULL DEFAULT '',
  status VARCHAR(20) NOT NULL DEFAULT 'draft',
  created_at VARCHAR(32) NOT NULL,
  updated_at VARCHAR(32) NOT NULL
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci
`

async function createSqliteClient(): Promise<DbClient> {
  const { DatabaseSync } = await import('node:sqlite')
  const filePath = resolve(process.cwd(), process.env.SQLITE_PATH || 'data/tsl.sqlite')
  mkdirSync(dirname(filePath), { recursive: true })
  const db = new DatabaseSync(filePath, { timeout: 5000 })
  db.exec('PRAGMA journal_mode = WAL')

  return {
    async all<T>(sql: string, params: SqlValue[] = []) {
      return db.prepare(sql).all(...params) as T[]
    },
    async get<T>(sql: string, params: SqlValue[] = []) {
      return db.prepare(sql).get(...params) as T | undefined
    },
    async run(sql: string, params: SqlValue[] = []) {
      const info = db.prepare(sql).run(...params)
      return { lastInsertId: Number(info.lastInsertRowid), changes: Number(info.changes) }
    },
    async exec(sql: string) {
      db.exec(sql)
    },
    async close() {
      db.close()
    },
  }
}

async function createMysqlClient(): Promise<DbClient> {
  const host = process.env.MYSQL_HOST || '127.0.0.1'
  const isLoopback = ['127.0.0.1', 'localhost', '::1'].includes(host)
  const publicKeyEnv = process.env.MYSQL_ALLOW_PUBLIC_KEY_RETRIEVAL
  const allowPublicKeyRetrieval = publicKeyEnv === undefined ? isLoopback : publicKeyEnv === 'true'
  const useSsl = process.env.MYSQL_SSL === 'true'

  const pool = mysql.createPool({
    host,
    port: Number(process.env.MYSQL_PORT || 3306),
    user: process.env.MYSQL_USER || 'root',
    password: process.env.MYSQL_PASSWORD || '',
    database: process.env.MYSQL_DATABASE || 'tsl',
    waitForConnections: true,
    connectionLimit: 10,
    charset: 'utf8mb4',
    ...(allowPublicKeyRetrieval ? { allowPublicKeyRetrieval: true } : {}),
    ...(useSsl
      ? {
          ssl: {
            rejectUnauthorized: process.env.MYSQL_SSL_REJECT_UNAUTHORIZED !== 'false',
          },
        }
      : {}),
  })

  return {
    async all<T>(sql: string, params: SqlValue[] = []) {
      const [rows] = await pool.execute(sql, params)
      return rows as T[]
    },
    async get<T>(sql: string, params: SqlValue[] = []) {
      const [rows] = await pool.execute(sql, params)
      return (rows as T[])[0]
    },
    async run(sql: string, params: SqlValue[] = []) {
      const [result] = await pool.execute(sql, params)
      const header = result as { insertId?: number; affectedRows?: number }
      return { lastInsertId: header.insertId ?? null, changes: header.affectedRows ?? 0 }
    },
    async exec(sql: string) {
      await pool.query(sql)
    },
    async close() {
      await pool.end()
    },
  }
}

export async function openDatabase(): Promise<DbClient> {
  const isProduction = process.env.NODE_ENV === 'production'
  const clientName = (process.env.DB_CLIENT || (isProduction ? 'mysql' : 'sqlite')).toLowerCase()

  if (isProduction && clientName !== 'mysql') {
    throw new Error('Production wajib memakai MySQL. Set DB_CLIENT=mysql dan lengkapi variabel MYSQL_* di .env.')
  }

  if (clientName === 'mysql') {
    const client = await createMysqlClient()
    await client.exec(mysqlSchema)
    return client
  }

  const client = await createSqliteClient()
  await client.exec(sqliteSchema)
  return client
}
