// Menjalankan Vite dev server dan API server bersamaan.
import { spawn } from 'node:child_process'
import { join } from 'node:path'

const node = process.execPath
const viteBin = join(process.cwd(), 'node_modules', 'vite', 'bin', 'vite.js')
const tsxCli = join(process.cwd(), 'node_modules', 'tsx', 'dist', 'cli.mjs')

const children = [
  spawn(node, [tsxCli, 'watch', 'server/index.ts'], { stdio: 'inherit' }),
  spawn(node, [viteBin, '--host', '127.0.0.1', '--port', '5173', '--strictPort'], { stdio: 'inherit' }),
]

let closing = false
function shutdown(code = 0) {
  if (closing) return
  closing = true
  for (const child of children) {
    if (!child.killed) child.kill()
  }
  process.exit(code)
}

for (const child of children) {
  child.on('exit', (code) => {
    if (!closing) shutdown(code ?? 0)
  })
}

process.on('SIGINT', () => shutdown(0))
process.on('SIGTERM', () => shutdown(0))
