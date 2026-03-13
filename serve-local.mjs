// Simple static file server for the built output
// Usage: node serve-local.mjs
import { createServer } from 'http'
import { readFileSync, existsSync } from 'fs'
import { join, extname } from 'path'
import { fileURLToPath } from 'url'
import { dirname } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const PORT = 3000
const ROOT = join(__dirname, 'out')

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js':   'application/javascript',
  '.css':  'text/css',
  '.json': 'application/json',
  '.png':  'image/png',
  '.svg':  'image/svg+xml',
  '.ico':  'image/x-icon',
  '.webmanifest': 'application/manifest+json',
}

createServer((req, res) => {
  let url = req.url.split('?')[0]
  if (url === '/') url = '/index.html'
  if (!url.includes('.')) url = url.replace(/\/?$/, '/index.html')

  const filePath = join(ROOT, url)
  if (existsSync(filePath)) {
    const ext = extname(filePath)
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'text/plain' })
    res.end(readFileSync(filePath))
  } else {
    // SPA fallback
    const index = join(ROOT, 'index.html')
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
    res.end(readFileSync(index))
  }
}).listen(PORT, () => {
  console.log(`\n✅ Lebanon Crisis Guide running at:\n   http://localhost:${PORT}\n`)
})
